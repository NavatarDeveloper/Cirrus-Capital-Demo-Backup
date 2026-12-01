@IsTest
private class JpmcHomeMeetingsServiceTest {

    private static final String SUBJECT = 'Citadel - Q3 Quarterly Review';

    @TestSetup
    static void setup() {
        Account firm = new Account(Name = 'Test Firm', AUM_mn__c = 100); // AUM (mn) is required on Account
        Account fund = new Account(Name = 'Test Fund', AUM_mn__c = 100);
        Database.insert(new List<Account>{ firm, fund }, true, AccessLevel.SYSTEM_MODE);

        Contact primary = new Contact(FirstName = 'Primary', LastName = 'Contact', AccountId = firm.Id);
        Contact guest = new Contact(FirstName = 'Guest', LastName = 'Contact', AccountId = firm.Id);
        Database.insert(new List<Contact>{ primary, guest }, true, AccessLevel.SYSTEM_MODE);

        Datetime start = Datetime.now().addDays(2);
        Event meeting = new Event(
            Subject = SUBJECT,
            StartDateTime = start,
            EndDateTime = start.addHours(1),
            Location = 'Microsoft Teams Meeting',
            WhoId = primary.Id,
            WhatId = firm.Id,
            Related_Associations__c = fund.Id + ', not-an-id'
        );
        Database.insert(meeting, true, AccessLevel.SYSTEM_MODE);

        EventRelation invitee = new EventRelation(EventId = meeting.Id, RelationId = guest.Id, IsInvitee = true, Status = 'Accepted');
        Database.insert(invitee, true, AccessLevel.SYSTEM_MODE);
    }

    // A standard profile present in every org; tests only need a user without admin rights.
    private static User standardUser(String alias) {
        Profile standardProfile = [SELECT Id FROM Profile WHERE Name = 'Standard User' WITH USER_MODE LIMIT 1];
        User person = new User(
            Alias = alias,
            Email = alias + '@example.com',
            Username = alias + '.' + System.currentTimeMillis() + '@jpmc-test.example.com',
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

    // ---------- Happy path ----------

    @IsTest
    static void returnsOwnedMeetingWithAttendeesAndTags() {
        Test.startTest();
        List<JpmcHomeMeetingsController.Meeting> meetings = JpmcHomeMeetingsController.getUpcomingMeetings();
        Test.stopTest();

        Assert.areEqual(1, meetings.size(), 'the owner sees the one upcoming meeting');
        JpmcHomeMeetingsController.Meeting row = meetings[0];
        Assert.areEqual(SUBJECT, row.subject, 'subject is passed through');
        Assert.areEqual('Microsoft Teams Meeting', row.location, 'location is passed through');
        Assert.areEqual('Primary Contact', row.name, 'Name is the WhoId contact');
        Assert.areEqual('Test Firm', row.nameFirm, 'Name shows the contact firm');
        Assert.areEqual('Test Firm', row.relatedToName, 'Related To is the WhatId record');
        Assert.isNotNull(row.createdDate, 'Created Date is available for Manage fields');
        Assert.isNotNull(row.lastModifiedDate, 'Last Modified Date is available for Manage fields');

        Assert.areEqual(2, row.attendees.size(), 'one contact invitee plus the organizer');
        Assert.areEqual('Guest Contact', row.attendees[0].name, 'contact invitee comes first');
        Assert.areEqual('Test Firm', row.attendees[0].firm, 'invitee shows the contact firm');
        Assert.areEqual('Accepted', row.attendees[0].response, 'invitee response is the relation status');
        Assert.areEqual(JpmcHomeMeetingsService.ORGANIZER_RESPONSE, row.attendees[1].response, 'organizer is last');
        Assert.areEqual(UserInfo.getUserId(), row.attendees[1].recordId, 'organizer is the owner');

        Assert.areEqual(3, row.tags.size(), 'Related To, Name and the one valid tagged record');
        Assert.areEqual('Test Firm', row.tags[0].name, 'Related To tag first');
        Assert.areEqual('Account', row.tags[0].objectName, 'tag carries its object name');
        Assert.areEqual('Primary Contact', row.tags[1].name, 'Name tag second');
        Assert.areEqual('Contact', row.tags[1].objectName, 'Name tag is a Contact');
        Assert.areEqual('Test Fund', row.tags[2].name, 'tagged record from Related_Associations__c');
    }

    @IsTest
    static void returnsMeetingForInvitedUser() {
        User invited = standardUser('jpinv');
        Event meeting = [SELECT Id FROM Event WHERE Subject = :SUBJECT WITH USER_MODE LIMIT 1];
        Database.insert(new EventRelation(EventId = meeting.Id, RelationId = invited.Id, IsInvitee = true), true, AccessLevel.SYSTEM_MODE);

        List<JpmcHomeMeetingsController.Meeting> meetings;
        System.runAs(invited) {
            Test.startTest();
            meetings = JpmcHomeMeetingsController.getUpcomingMeetings();
            Test.stopTest();
        }

        Assert.areEqual(1, meetings.size(), 'an invited user sees the meeting once (not its child copy)');
        Assert.areEqual(meeting.Id, meetings[0].recordId, 'the parent meeting is returned');
    }

    // ---------- Permissions ----------

    @IsTest
    static void returnsNothingForUserNotOwnerOrInvitee() {
        User outsider = standardUser('jpout');

        List<JpmcHomeMeetingsController.Meeting> meetings;
        System.runAs(outsider) {
            Test.startTest();
            meetings = JpmcHomeMeetingsController.getUpcomingMeetings();
            Test.stopTest();
        }

        Assert.areEqual(0, meetings.size(), 'a user who neither owns nor is invited sees nothing');
    }

    // ---------- Window ----------

    @IsTest
    static void skipsMeetingsOutsideTheSevenDayWindow() {
        Datetime later = Datetime.now().addDays(10);
        Database.insert(new Event(Subject = 'Later', StartDateTime = later, EndDateTime = later.addHours(1)), true, AccessLevel.SYSTEM_MODE);
        Datetime earlier = Datetime.now().addDays(-3);
        Database.insert(new Event(Subject = 'Earlier', StartDateTime = earlier, EndDateTime = earlier.addHours(1)), true, AccessLevel.SYSTEM_MODE);

        Test.startTest();
        List<JpmcHomeMeetingsController.Meeting> meetings = JpmcHomeMeetingsController.getUpcomingMeetings();
        Test.stopTest();

        Assert.areEqual(1, meetings.size(), 'only the meeting inside today..next 7 days is listed');
        Assert.areEqual(SUBJECT, meetings[0].subject, 'the in-window meeting is listed');
    }

    @IsTest
    static void returnsEmptyListWhenNoMeetings() {
        Database.delete([SELECT Id FROM Event WITH USER_MODE], true, AccessLevel.SYSTEM_MODE);

        Test.startTest();
        List<JpmcHomeMeetingsController.Meeting> meetings = JpmcHomeMeetingsController.getUpcomingMeetings();
        Test.stopTest();

        Assert.isNotNull(meetings, 'never null');
        Assert.areEqual(0, meetings.size(), 'empty when there are no meetings');
    }

    // ---------- Bulk ----------

    @IsTest
    static void capsTheListAtFiftyMeetings() {
        List<Event> events = new List<Event>();
        Datetime start = Datetime.now().addDays(1);
        for (Integer i = 0; i < 251; i++) {
            events.add(new Event(Subject = 'Bulk ' + i, StartDateTime = start, EndDateTime = start.addHours(1)));
        }
        Database.insert(events, true, AccessLevel.SYSTEM_MODE);

        Test.startTest();
        List<JpmcHomeMeetingsController.Meeting> meetings = JpmcHomeMeetingsController.getUpcomingMeetings();
        Integer queriesUsed = Limits.getQueries();
        Test.stopTest();

        Assert.areEqual(50, meetings.size(), 'the grid shows at most 50 meetings');
        Assert.isTrue(queriesUsed <= 7, 'query count does not grow with the number of meetings: ' + queriesUsed);
    }

    // ---------- SDG Setup icon ----------

    @IsTest
    static void returnsSdgRecordIdForUpcomingMeetingsTag() {
        navpeII__SDG__c sdg = new navpeII__SDG__c(
            Name = 'Upcoming Meetings',
            navpeII__SDG_Tag__c = JpmcHomeMeetingsController.UPCOMING_MEETINGS_SDG_TAG,
            navpeII__sObjectName__c = 'Event',
            navpeII__Enable_Inline_Edit__c = false // inline edit is not allowed for Event SDGs
        );
        Database.insert(sdg, true, AccessLevel.SYSTEM_MODE);

        Test.startTest();
        Id sdgId = JpmcHomeMeetingsController.getSdgRecordId();
        Test.stopTest();

        Assert.areEqual(sdg.Id, sdgId, 'the Setup icon opens the Upcoming Meetings SDG record');
    }

    @IsTest
    static void returnsNullSdgRecordIdWhenMissing() {
        Test.startTest();
        Id sdgId = JpmcHomeMeetingsController.getSdgRecordId();
        Test.stopTest();

        Assert.isNull(sdgId, 'no SDG record means no Setup icon');
    }

    // ---------- parseIds ----------

    @IsTest
    static void parseIdsReturnsEmptyListWhenNull() {
        Assert.areEqual(0, JpmcHomeMeetingsService.parseIds(null).size(), 'null gives an empty list');
    }

    @IsTest
    static void parseIdsReturnsEmptyListWhenBlank() {
        Assert.areEqual(0, JpmcHomeMeetingsService.parseIds('  ').size(), 'blank gives an empty list');
    }

    @IsTest
    static void parseIdsSkipsInvalidValues() {
        Account firm = [SELECT Id FROM Account WHERE Name = 'Test Firm' WITH USER_MODE LIMIT 1];
        List<Id> ids = JpmcHomeMeetingsService.parseIds('abc, ' + firm.Id + ' ,');
        Assert.areEqual(1, ids.size(), 'only the valid Id is kept');
        Assert.areEqual(firm.Id, ids[0], 'the valid Id is returned');
    }
}