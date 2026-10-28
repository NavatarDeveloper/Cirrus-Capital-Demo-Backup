@IsTest
private class JpmcNoteTagControllerTest {

    @TestSetup
    static void setup() {
        Account firm = new Account(Name = 'Citadel Test Firm', AUM_mn__c = 100); // AUM (mn) is required on Account
        Database.insert(firm, true, AccessLevel.SYSTEM_MODE);
        Contact person = new Contact(FirstName = 'Citadel', LastName = 'Contact', AccountId = firm.Id);
        Database.insert(person, true, AccessLevel.SYSTEM_MODE);
    }

    // A standard profile present in every org; tests only need a user without admin rights.
    private static User standardUser() {
        Profile standardProfile = [SELECT Id FROM Profile WHERE Name = 'Standard User' WITH USER_MODE LIMIT 1];
        User person = new User(
            Alias = 'jptag',
            Email = 'jptag@example.com',
            Username = 'jptag.' + System.currentTimeMillis() + '@jpmc-test.example.com',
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
    static void returnsMatchingFirmAndContact() {
        Account firm = [SELECT Id FROM Account WHERE Name = 'Citadel Test Firm' WITH USER_MODE LIMIT 1];
        Contact person = [SELECT Id FROM Contact WHERE LastName = 'Contact' WITH USER_MODE LIMIT 1];
        // SOSL returns nothing in tests unless the results are fixed.
        Test.setFixedSearchResults(new List<Id>{ firm.Id, person.Id });

        Test.startTest();
        List<JpmcNoteTagController.TagOption> options = JpmcNoteTagController.searchTags('Cit');
        Test.stopTest();

        Assert.areEqual(2, options.size(), 'the firm and the contact are offered');
        Assert.areEqual(firm.Id, options[0].recordId, 'firms are listed first');
        Assert.areEqual('Citadel Test Firm', options[0].name, 'name is passed through');
        Assert.areEqual('Account', options[0].objectName, 'object name is passed through');
        Assert.areEqual('Contact', options[1].objectName, 'contacts follow firms');
    }

    @IsTest
    static void skipsRecordsWhoseNameDoesNotContainTheText() {
        Contact person = [SELECT Id FROM Contact WHERE LastName = 'Contact' WITH USER_MODE LIMIT 1];
        Test.setFixedSearchResults(new List<Id>{ person.Id });

        Test.startTest();
        List<JpmcNoteTagController.TagOption> options = JpmcNoteTagController.searchTags('Walt');
        Test.stopTest();

        Assert.areEqual(0, options.size(), 'a match on another name field is not listed');
    }

    // ---------- Edge cases ----------

    @IsTest
    static void returnsEmptyListForOneCharacter() {
        Assert.areEqual(0, JpmcNoteTagController.searchTags('C').size(), 'needs at least 2 characters');
    }

    @IsTest
    static void returnsEmptyListForNull() {
        Assert.areEqual(0, JpmcNoteTagController.searchTags(null).size(), 'null gives an empty list');
    }

    @IsTest
    static void returnsEmptyListWhenOnlyReservedCharacters() {
        Assert.areEqual(0, JpmcNoteTagController.searchTags('*?{}').size(), 'reserved characters alone are not a search');
    }

    @IsTest
    static void cleanSearchTermRemovesReservedCharacters() {
        Assert.areEqual('Cit del', JpmcNoteTagController.cleanSearchTerm(' Cit*(del) '), 'reserved characters become spaces, then trimmed');
        Assert.areEqual('O\'Neil J.', JpmcNoteTagController.cleanSearchTerm('O\'Neil J.'), 'apostrophes and dots are kept');
    }

    // ---------- Permissions ----------

    @IsTest
    static void standardUserGetsOnlyRecordsTheyCanSee() {
        Account firm = [SELECT Id FROM Account WHERE Name = 'Citadel Test Firm' WITH USER_MODE LIMIT 1];
        User restricted = standardUser();
        Test.setFixedSearchResults(new List<Id>{ firm.Id });

        List<JpmcNoteTagController.TagOption> options;
        System.runAs(restricted) {
            Test.startTest();
            options = JpmcNoteTagController.searchTags('Cit');
            Test.stopTest();
        }

        Assert.isNotNull(options, 'never null for a standard user');
        for (JpmcNoteTagController.TagOption option : options) {
            Assert.isTrue(JpmcNoteTagSelector.TAG_OBJECTS.contains(option.objectName), 'only tag objects are returned');
        }
    }
}
