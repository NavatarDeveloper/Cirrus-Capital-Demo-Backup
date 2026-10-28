@IsTest
private class JpmcInteractionNoteServiceTest {

    private static final String SUBJECT = 'Reference Call - Test re: Citadel';
    private static final Date NOTE_DATE = Date.newInstance(2026, 10, 29);
    private static final String RICH = '<h3>REFERENCE CHECK</h3><p><b>Referee:</b> Thomas Hale</p><ul><li>First &amp; best</li><li>Second</li></ul>';

    @TestSetup
    static void setup() {
        Account firm = new Account(Name = 'Citadel Note Test', AUM_mn__c = 100); // AUM (mn) is required on Account
        Database.insert(firm, true, AccessLevel.SYSTEM_MODE);
    }

    // A standard profile present in every org; it has no access to Interaction Note.
    private static User standardUser() {
        Profile standardProfile = [SELECT Id FROM Profile WHERE Name = 'Standard User' WITH USER_MODE LIMIT 1];
        User person = new User(
            Alias = 'jpnote',
            Email = 'jpnote@example.com',
            Username = 'jpnote.' + System.currentTimeMillis() + '@jpmc-test.example.com',
            LastName = 'Tester',
            ProfileId = standardProfile.Id,
            TimeZoneSidKey = 'America/New_York',
            LocaleSidKey = 'en_US',
            EmailEncodingKey = 'UTF-8',
            LanguageLocaleKey = 'en_US'
        );
        Database.insert(person, true, AccessLevel.SYSTEM_MODE);
        return person;
    }

    // ---------- Save ----------

    @IsTest
    static void firstSaveCreatesEventWithPlainCopyAndRichNote() {
        Test.startTest();
        Id eventId = JpmcInteractionNoteController.saveNote(null, SUBJECT, NOTE_DATE, 'Citadel Note Test', RICH);
        Test.stopTest();

        Event saved = [SELECT Subject, ActivityDate, IsAllDayEvent, OwnerId, What.Name, Description FROM Event WHERE Id = :eventId WITH USER_MODE];
        Assert.areEqual(SUBJECT, saved.Subject, 'subject saved');
        Assert.areEqual(NOTE_DATE, saved.ActivityDate, 'date saved');
        Assert.isTrue(saved.IsAllDayEvent, 'created as an all-day interaction');
        Assert.areEqual(UserInfo.getUserId(), saved.OwnerId, 'owned by the user');
        Assert.areEqual('Citadel Note Test', saved.What.Name, 'related to the named firm');
        Assert.areEqual('REFERENCE CHECK\nReferee: Thomas Hale\n- First & best\n- Second', saved.Description, 'plain-text copy in Description');

        Interaction_Note__c note = [SELECT Notes__c FROM Interaction_Note__c WHERE Event_Id__c = :String.valueOf(eventId) WITH USER_MODE];
        Assert.isTrue(note.Notes__c.contains('<b>Referee:</b>'), 'formatting kept in the Interaction Note');
    }

    @IsTest
    static void secondSaveUpdatesTheSameEventAndNote() {
        Id firstId = JpmcInteractionNoteController.saveNote(null, SUBJECT, NOTE_DATE, null, RICH);

        Test.startTest();
        Id secondId = JpmcInteractionNoteController.saveNote(null, SUBJECT, NOTE_DATE, null, '<p>Updated</p>');
        Test.stopTest();

        Assert.areEqual(firstId, secondId, 'the same interaction is updated, no duplicate');
        Assert.areEqual(1, [SELECT COUNT() FROM Event WHERE Subject = :SUBJECT WITH USER_MODE], 'one Event');
        Assert.areEqual(1, [SELECT COUNT() FROM Interaction_Note__c WITH USER_MODE], 'one Interaction Note');
        Assert.areEqual('Updated', [SELECT Description FROM Event WHERE Id = :firstId WITH USER_MODE].Description, 'plain copy updated');
    }

    @IsTest
    static void saveOnExistingMeetingUpdatesIt() {
        Datetime start = Datetime.now().addDays(3);
        Event meeting = new Event(Subject = 'Q3 Review', StartDateTime = start, EndDateTime = start.addHours(1));
        Database.insert(meeting, true, AccessLevel.SYSTEM_MODE);

        Test.startTest();
        Id eventId = JpmcInteractionNoteController.saveNote(meeting.Id, 'Q3 Review', meeting.StartDateTime.date(), null, '<p><b>Agenda:</b> performance</p>');
        Test.stopTest();

        Assert.areEqual(meeting.Id, eventId, 'saved on the meeting itself');
        Assert.areEqual('Agenda: performance', [SELECT Description FROM Event WHERE Id = :meeting.Id WITH USER_MODE].Description, 'plain copy on the meeting');
    }

    // ---------- Load ----------

    @IsTest
    static void loadReturnsSavedFormatting() {
        JpmcInteractionNoteController.saveNote(null, SUBJECT, NOTE_DATE, null, RICH);

        Test.startTest();
        JpmcInteractionNoteController.SavedNote saved = JpmcInteractionNoteController.getNote(null, SUBJECT, NOTE_DATE);
        Test.stopTest();

        Assert.isNotNull(saved.eventId, 'the interaction is found by subject and date');
        Assert.isTrue(saved.richNotes.contains('<h3>REFERENCE CHECK</h3>'), 'formatted notes reloaded');
    }

    @IsTest
    static void loadReturnsPlainNotesWhenNoFormattedNotes() {
        Datetime start = Datetime.now().addDays(3);
        Event meeting = new Event(Subject = 'Old note', StartDateTime = start, EndDateTime = start.addHours(1), Description = 'Plain notes from before');
        Database.insert(meeting, true, AccessLevel.SYSTEM_MODE);

        JpmcInteractionNoteController.SavedNote saved = JpmcInteractionNoteController.getNote(meeting.Id, null, null);

        Assert.isNull(saved.richNotes, 'no formatted notes yet');
        Assert.areEqual('Plain notes from before', saved.plainNotes, 'existing plain-text notes are returned as before');
    }

    @IsTest
    static void loadReturnsEmptyWhenNothingSaved() {
        JpmcInteractionNoteController.SavedNote saved = JpmcInteractionNoteController.getNote(null, 'Nothing', NOTE_DATE);
        Assert.isNull(saved.eventId, 'no interaction');
        Assert.isNull(saved.richNotes, 'no notes');
    }

    // ---------- Permissions ----------

    @IsTest
    static void userWithoutNoteAccessCannotSave() {
        User restricted = standardUser();
        Boolean failed = false;
        System.runAs(restricted) {
            Test.startTest();
            try {
                JpmcInteractionNoteController.saveNote(null, SUBJECT, NOTE_DATE, null, RICH);
            } catch (AuraHandledException e) {
                failed = true;
            }
            Test.stopTest();
        }
        Assert.isTrue(failed, 'save is refused without access to Interaction Note');
        Assert.areEqual(0, [SELECT COUNT() FROM Interaction_Note__c WITH USER_MODE], 'no note created');
    }

    // ---------- Plain text ----------

    @IsTest
    static void toPlainTextHandlesBlank() {
        Assert.areEqual('', JpmcInteractionNoteService.toPlainText(null), 'null gives empty text');
        Assert.areEqual('', JpmcInteractionNoteService.toPlainText('  '), 'blank gives empty text');
    }

    @IsTest
    static void toPlainTextKeepsLinesAndBullets() {
        String text = JpmcInteractionNoteService.toPlainText('<p>A&nbsp;&lt;b&gt;</p><p><br></p><p><br></p><p><br></p><ol><li>One</li></ol>');
        Assert.areEqual('A <b>\n\n- One', text, 'entities decoded, extra blank lines collapsed, list item as "- "');
    }
}
