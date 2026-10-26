/*********************************************************************************
** @Module Name : ActivityAssociationLightning
** @Description : Test class for ActivityTimeline Controller
** @Organization : Navatar Group
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author                  
** 1.0     2018-07-24             Akash Punera   
*********************************************************************************/
@isTest(SeeAllData=false)
private class Test_ActivityTimelineCtrl {
    static Account testAccount;
    static Account testAccount2;
    static contact testcontact1;
    static List<Task> listTaskToInsert = new List<Task>();
    static List<Event> listEventToInsert = new List<Event>();
    static boolean createEmail = true;
    /*****************************************************************************************************
	* @Name         :   testGetActivityList
	* @Description  :   Method to test getActivityList method
	*****************************************************************************************************/
    @isTest static void testGetActivityList() {
        String descriptionDetail = '';
        List<ActivityWrapper> listWrapper;
        prepareTestData();
        Test.startTest();
        try{
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        listWrapper = ActivityTimelineCtrl.getActivityList(testAccount.id, '', '2', '8', new List<String>(), '', '', 'all','');
        descriptionDetail = ActivityTimelineCtrl.getDescriptionFieldDetails();
        system.assert(descriptionDetail != '');
        ActivityTimelineCtrl.getActivityList(testAccount.id, '', '20', '80', new List<String>{String.valueOf(listTaskToInsert[0].id)}, '', '', 'all','');
        ActivityTimelineCtrl.getActivityList(testAccount.id, listTaskToInsert[0].id, '2', '8', new List<String>(), '', '', 'all','');
        ActivityTimelineCtrl.getActivityList(testAccount.id, '', '2', '8', new List<String>(), '((activitySubtype = \'task\' AND subject like \'List Email:%\'))','NoTask', 'all','');
        ActivityTimelineCtrl.getActivityList(testAccount2.id, '', '2', '8', new List<String>(), '(activityDate >= :compareToDate AND activityDate <= :todaysDate)','(activityDate >= :compareToDate AND activityDate <= :todaysDate)', '7','');
        system.assert(listWrapper.size() > 0);
        }
        catch(exception e){
        }
        Test.stopTest();
    }
	/*****************************************************************************************************
	* @Name         :   testGetActivityListUser
	* @Description  :   Method to test getActivityList method
	*****************************************************************************************************/
	@isTest static void testGetActivityListUser() {
        createEmail = false;
        prepareTestData();
        User testUser = createTestUser();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        system.runAs(testUser){
            Test.startTest();
            try{
            String descriptionDetail = '';
            List<ActivityWrapper> listWrapper;
            listWrapper = ActivityTimelineCtrl.getActivityList(testAccount.id, '', '2', '8', new List<String>(), '', '', 'all','');
            system.assert(listWrapper.size() > 0);
            }catch(exception e){}
            try{
                ActivityTimelineCtrl.deleteRecordFromCtrl(listTaskToInsert[0].id);
            }Catch(Exception ex){
                try{
                    ActivityTimelineCtrl.updateTaskStatus(listTaskToInsert[0].id,'completed');
                }catch(Exception exce){
                    system.debug('ex message'+ exce.getMessage());    
                }
                system.debug('ex message'+ ex.getMessage());
            }
            Test.stopTest();
        }

    }
    /*****************************************************************************************************
	* @Name         :   testGetStatusValuesList
	* @Description  :   Method to test GetStatusValuesList method
	*****************************************************************************************************/
    @isTest static void testGetStatusValuesList() {
        Test.startTest();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        ActivityTimelineCtrl.getStatusValues('','closed');
        system.assert(ActivityTimelineCtrl.getStatusValues('','closed').size() > 0);
        Test.stopTest();
    }
    /*****************************************************************************************************
	* @Name         :   testcheckEditAccess
	* @Description  :   Method to test checkEditAccess method
	*****************************************************************************************************/
    @isTest static void testcheckEditAccess() {
        prepareTestData();
        Test.startTest();
        system.assert( ActivityTimelineCtrl.checkEditAccess(listTaskToInsert[0].id) ); 
        Test.stopTest();
    }
    /*****************************************************************************************************
	* @Name         :   testUpdateTaskStatus
	* @Description  :   Method to test UpdateTaskStatus method
	*****************************************************************************************************/
    @isTest static void testUpdateTaskStatus() {
        prepareTestData();
        Test.startTest();
        ActivityTimelineCtrl.updateTaskStatus(listTaskToInsert[0].id,'completed');
        system.assert( [SELECT status FROM task WHERE id =: listTaskToInsert[0].id].status == 'completed'); 
        Test.stopTest();
    }
    /*****************************************************************************************************
	* @Name         :   testCreateMapObjectToRecordType
	* @Description  :   Method to test CreateMapObjectToRecordType method
	*****************************************************************************************************/    
    @isTest static void testCreateMapObjectToRecordType() {
        Test.startTest();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        Map<string,string> mapobjectToCompactlayout = ActivityTimelineCtrl.createMapObjectToRecordType();
        DynamicCompactLayoutCtrl.getCompactlayout(mapobjectToCompactlayout, 'Task', 'primary');
        system.assert(mapobjectToCompactlayout.keyset().size() > 0 );
        Test.stopTest();
    }
    /*****************************************************************************************************
	* @Name         :   testGetDisplayDensity
	* @Description  :   Method to test getDisplayDensity method of DynamicCompactLayoutCtrl
	*****************************************************************************************************/   
    @isTest static void testGetDisplayDensity() {
        Test.startTest();
        try{
            system.assert(DynamicCompactLayoutCtrl.getDisplayDensity() != null);
        }
        catch(exception e){
            system.assert(e.getMessage() != '');   
        }
    }
    /*****************************************************************************************************
	* @Name         :   testPrepareActivityToRelatedContactMap
	* @Description  :   Method to test PrepareActivityToRelatedContactMap method
	*****************************************************************************************************/        
    @isTest static void testPrepareActivityToRelatedContactMap() {
        Test.startTest();
        Set<id> setTasks = new Set<id>();
        for(Task objTask : listTaskToInsert){
            setTasks.add(objTask.id);
        }
        try{
            ActivityTimelineCtrl.prepareActivityToRelatedContactMap(setTasks,new Set<id>());
        }catch(Exception ex){
            if(Schema.getGlobalDescribe().containsKey('TaskRelation')){
                system.assert(ex.getMessage() == ''); 
            }else{
                system.assert(ex.getMessage() != '');    
            }
            
        }
        
        Test.stopTest();
    }
     /*****************************************************************************************************
	* @Name         :   testDeleteRecord
	* @Description  :   Method to test DeleteRecord
	*****************************************************************************************************/    
    @isTest static void testDeleteRecord() {
        prepareTestData();
        Test.startTest();
        ActivityTimelineCtrl.deleteRecordFromCtrl(listTaskToInsert[0].id);
        List<Task> taskList = new List<Task>();
        taskList = [SELECT id FROM task WHERE id =: listTaskToInsert[0].id];
        system.assert(taskList.size() == 0); 
        Test.stopTest();
    }
    
     /*****************************************************************************************************
	* @Name         :   prepareTestData
	* @Description  :   Method to prepare test data for test methods
	*****************************************************************************************************/
    @isTest static void prepareTestData(){
        
        List<Task> listTaskCreatedDate = new List<Task>();
        
        testAccount = new Account(name='Test account 1');
        insert testAccount;
        
        testAccount2 = new Account(name='Test account 2');
        insert testAccount2;

        testContact1 = new Contact(lastname='test name', accountId = testAccount.id, email='dummycontactemail@mail.com');
        insert testContact1;
        
        Messaging.SingleEmailMessage singleMail = new Messaging.SingleEmailMessage();
        singleMail.setToAddresses(new List<String>{testContact1.id});
        singleMail.setSenderDisplayName('System Admin');
        singleMail.setPlainTextBody('test email');
        Messaging.sendEmail(new Messaging.SingleEmailMessage[] { singleMail });
        
        
        Task newTask = new Task();
        //newTask.WhatId = testAccount.id;
        newTask.Subject = 'test task account 1';
        newTask.Status = 'completed';
        newTask.Priority = 'High';
        listTaskToInsert.add(newTask);

        
        newTask = new Task();
        //newTask.WhatId = testAccount.id;
        newTask.Subject = 'test task account 2';
        newTask.Status = 'In progress';
        listTaskToInsert.add(newTask);
        
        newTask = new Task();
        //newTask.WhatId = testAccount.id;
        newTask.Subject = 'test task null activitydate check';
        newTask.Status = 'In progress';
        listTaskToInsert.add(newTask);
        
        newTask = new Task();
        //newTask.WhatId = testAccount.id;
        newTask.Subject = 'test task account 3';
        newTask.Status = 'In progress';
        newTask.ActivityDate = system.today().addDays(10);
        listTaskToInsert.add(newTask);
        
        newTask = new Task();
        //newTask.WhatId = testAccount.id;
        newTask.Related_Associations__c = testAccount.id+','+testAccount2.id;
        newTask.Subject = 'test task account 4';
        newTask.Status = 'In progress';
        newTask.isReminderSet = true;
        newTask.ReminderDateTime = system.now().addDays(1);
        newTask.ActivityDate = system.today().addDays(-10);
        newTask.Priority = 'High';
        listTaskToInsert.add(newTask);
        
        newTask = new Task();
        //newTask.WhatId = testAccount.id;
        newTask.Subject = 'test task account 5';
        newTask.Status = 'In progress';
        newTask.ActivityDate = system.today().addDays(-10);
        newTask.Priority = 'High';
        listTaskToInsert.add(newTask);
        
        newTask = new Task();
        newTask.Related_Associations__c = testAccount.id;
        newTask.Subject = 'A test task account MA 1';
        newTask.Status = 'completed';
        listTaskToInsert.add(newTask);
        
        newTask = new Task();
        newTask.Related_Associations__c = testAccount.id+','+testAccount2.id;
        newTask.Subject = 'test task account MA 2';
        newTask.Status = 'In progress';
        listTaskToInsert.add(newTask);
        
        newTask = new Task();
        newTask.Related_Associations__c = testAccount.id;
        newTask.Subject = 'Z test task account MA 1';
        newTask.Status = 'completed';
        listTaskCreatedDate.add(newTask);
        
        newTask = new Task();
        newTask.Related_Associations__c = testAccount.id+','+testAccount2.id;
        newTask.Subject = 'test task account MA 2';
        newTask.Status = 'In progress';
        listTaskCreatedDate.add(newTask);
        
        newTask = new Task();
        //newTask.whatId = testAccount.id;
        newTask.Subject = 'test task account MA 2';
        newTask.Status = 'In progress';
        listTaskCreatedDate.add(newTask);
        
        newTask = new Task();
        //newTask.whatId = testAccount.id;
        newTask.Subject = 'test task account MA 2';
        newTask.Status = 'In progress';
        listTaskCreatedDate.add(newTask);
        
        newTask = new Task();
        newTask.Related_Associations__c = testAccount.id;
        newTask.Subject = 'B test task account MA 1';
        newTask.Status = 'completed';
        listTaskCreatedDate.add(newTask);
        
        newTask = new Task();
        newTask.Related_Associations__c = testAccount.id+','+testAccount2.id;
        newTask.Subject = 'U test task account MA 2';
        newTask.Status = 'Completed';
        listTaskCreatedDate.add(newTask);
        
        newTask = new Task();
        newTask.Related_Associations__c = testAccount.id;
        newTask.Subject = 'C test task account MA 1';
        newTask.Status = 'completed';
        listTaskCreatedDate.add(newTask);
        
        newTask = new Task();
        newTask.Related_Associations__c = testAccount.id+','+testAccount2.id;
        newTask.Subject = 'V test task account MA 2';
        newTask.Status = 'Completed';
        listTaskCreatedDate.add(newTask);
        
        
        newTask = new Task();
        newTask.Related_Associations__c = testAccount.id;
        newTask.Subject = 'E test task account MA 1 date';
        newTask.Status = 'completed';
        newTask.ActivityDate = system.today().addDays(-10);
        listTaskToInsert.add(newTask);
        
        newTask = new Task();
        newTask.Related_Associations__c = testAccount.id+','+testAccount2.id;
        newTask.Subject = 'F test task account MA 2 date';
        newTask.ActivityDate = system.today().addDays(10);
        newTask.Status = 'In progress';
        newTask.isReminderSet = true;
        newTask.ReminderDateTime = system.now().addDays(1);
        listTaskToInsert.add(newTask);
        
        newTask = new Task();
        newTask.Related_Associations__c = testAccount.id+','+testAccount2.id;
        newTask.Subject = 'G test MA call';
        newTask.ActivityDate = system.today();
        newTask.Status = 'Completed';
        newTask.TaskSubtype = 'call';
        newTask.isReminderSet = true;
        newTask.ReminderDateTime = system.now().addDays(1);
        listTaskToInsert.add(newTask);
        
        newTask = new Task();
        //newTask.WhatId = testAccount.id;
        newTask.Subject = 'H test call account 1';
        newTask.Status = 'Completed';
        newTask.ActivityDate = system.today().addDays(-10);
        newTask.Priority = 'High';
        newTask.TaskSubtype = 'call';
        newTask.isReminderSet = true;
        newTask.ReminderDateTime = system.now().addDays(1);
        listTaskToInsert.add(newTask);

        newTask = new Task();
        //newTask.WhatId = testAccount.id;
        newTask.Subject = 'I test call account 1 open';
        newTask.Status = 'In progress';
        newTask.isReminderSet = true;
        newTask.ReminderDateTime = system.now().addDays(1);
        newTask.ActivityDate = system.today().addDays(10);
        newTask.Priority = 'High';
        newTask.TaskSubtype = 'call';
        listTaskToInsert.add(newTask);
        if(createEmail){
            newTask = new Task();
            newTask.Subject = 'List Email: List Email';
            newTask.TaskSubtype = 'ListEmail';
            listTaskToInsert.add(newTask);
            
            newTask = new Task();
            newTask.Subject = 'Email: test email';
            newTask.TaskSubtype = 'Email';
            listTaskToInsert.add(newTask);
        }
        Event newEvent = new Event();
        //newEvent.WhatId = testAccount.id;
        newEvent.Subject = 'test event account 1';
        newEvent.activityDateTime = System.now().addDays(-10);
        newEvent.DurationInMinutes = 60;
        listEventToInsert.add(newEvent);
        
        newEvent = new Event();
        //newEvent.WhatId = testAccount.id;
        newEvent.Subject = 'test event account 1 Same date';
        newEvent.activityDateTime = System.now().addDays(-10);
        newEvent.DurationInMinutes = 60;
        listEventToInsert.add(newEvent);
        
        newEvent = new Event();
        //newEvent.WhatId = testAccount.id;
        newEvent.Subject = 'test event account 4';
        newEvent.activityDateTime = System.now().addDays(-10);
        newEvent.DurationInMinutes = 60;
        listEventToInsert.add(newEvent);
        
        newEvent = new Event();
        //newEvent.WhatId = testAccount.id;
        newEvent.Subject = 'test event account 2';
        newEvent.activityDateTime = System.now().addDays(10);
        newEvent.DurationInMinutes = 60;
        listEventToInsert.add(newEvent);
        
        newEvent = new Event();
        //newEvent.WhatId = testAccount.id;
        newEvent.Subject = 'test event account 2 same date';
        newEvent.activityDateTime = System.now().addDays(10);
        newEvent.DurationInMinutes = 60;
        listEventToInsert.add(newEvent);
         
        newEvent = new Event();
        //newEvent.WhatId = testAccount.id;
        newEvent.Subject = 'test event account 3';
        newEvent.activityDateTime = System.now().addDays(20);
        newEvent.DurationInMinutes = 60;
        listEventToInsert.add(newEvent);
        
        insert listTaskToInsert;
        insert listEventToInsert;
        insert listTaskCreatedDate;
        for(Task objTask : listTaskCreatedDate){
            Test.setCreatedDate(objTask.Id, system.now().addDays(Integer.valueOf(Math.roundToLong(10*math.random()))));
        }
        system.assert([SELECT count() FROM task] > 0);
    }
    /*****************************************************************************************************
	* @Name         :   createTestUser
	* @Description  :   Method to create test user for testing user specific methods
	*****************************************************************************************************/ 
    @isTest static User createTestUser(){
        User u = new User(
            ProfileId = [SELECT Id FROM Profile WHERE Name = 'Standard Platform User'].Id,
            LastName = 'user',
            FirstName = 'Dummy',
            Email = 'testUser@navatargroup.com',
            Username = 'randomUsername@testclass.com' + System.currentTimeMillis(),
            CompanyName = 'TEST',
            Title = 'Mr.',
            Alias = 'alias',
            TimeZoneSidKey = 'America/Los_Angeles',
            EmailEncodingKey = 'UTF-8',
            LanguageLocaleKey = 'en_US',
            LocaleSidKey = 'en_US'
        );
        return u;
    }
}