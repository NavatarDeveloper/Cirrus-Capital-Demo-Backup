@isTest
Public Class Test_SearchActivitiesAACtrl  {

    static testmethod void SearchActivitiesAA_TestMethod1(){
        
        List<Profile> adminProfile = [SELECT Id FROM Profile WHERE Name ='System Administrator'];        
        User adminUser = new User(Alias = 'standt11',Country='United Kingdom',Email='activitysearch1@gmail.com',EmailEncodingKey='UTF-8', LastName='Testing', LanguageLocaleKey='en_US',LocaleSidKey='en_US',ProfileId = adminProfile[0].Id,TimeZoneSidKey='America/Los_Angeles', UserName='testactivitysearch01@gmail.com');
        insert adminUser;
        System.assertEquals('Testing',adminUser.LastName);
        
        
        System.runAs(adminUser){
            Account objacc = new Account();
            objacc.Name = 'TestAccount';
            insert objacc ;
            System.assertEquals('TestAccount',objacc.Name);
            
            Account objacc1 = new Account();
            objacc1.Name = 'TestAccount123';
            insert objacc1 ;
            System.assertEquals('TestAccount123',objacc1.Name);
            
            Contact objcon1 = new Contact();
            objcon1.LastName = 'testcontact1';
            objcon1.Email = 'dealroom1.3+testcon11@gmail.com';
            objcon1.AccountId = objacc.id ;
            insert objcon1 ;
            System.assertEquals('testcontact1',objcon1.LastName);   
            
            Account objacc2 = new Account();
            objacc2.Name = 'TestAccount12345';
            insert objacc2 ;
            System.assertEquals('TestAccount12345',objacc2.Name);
            
            Contact objcon = new Contact();
            objcon.LastName = 'testcontact';
            objcon.Email = 'dealroom1.3+testcon1@gmail.com';
            objcon.AccountId = objacc.id ;
            insert objcon ;
            System.assertEquals('testcontact',objcon.LastName);
            
            Task objtask = new Task();
            objtask.ActivityDate = Date.Today();
            objtask.Subject = 'Task1';
            objtask.Status = 'Completed';
            objtask.Priority = 'Normal';
           // objtask.WhatId = objacc.id ; // commented by Aditya due to validation
            objtask.Description = 'Test task Description';
            insert objtask;
            System.assertEquals('Completed',objtask.Status);
            
            Task objtask2 = new Task();
            objtask2.ActivityDate = Date.Today();
            objtask2.Subject = 'Task2';
            objtask2.Status = 'Completed';
            objtask2.Priority = 'Normal';
            objtask2.WhoId= objcon.id ;
            insert objtask2;
            System.assertEquals('Completed',objtask2.Status);
            
            Task objtask3 = new Task();
            objtask3.ActivityDate = Date.Today();
            objtask3.Subject = 'Task26';
            objtask3.Status = 'Started';
            objtask3.Priority = 'Normal';
            //objtask3.WhatId = objacc.id ; // commented by Aditya due to validation of Related To field
            insert objtask3;
            System.assertEquals('Started',objtask3.Status);
            
            Sobject ActivityRecObj = RAOrInstitutionRecordgeneratorMethod();
            
            if(ActivityRecObj != null){
                if(ActivityRecObj.get('Related_Associations__c') != null){
                    String ss = objacc2.id+','+ objacc1.id+','+objacc.id ;
                    ActivityRecObj.put('Related_Associations__c',ss);
                    ActivityRecObj.put('ActivityDate',Date.Today());
                    ActivityRecObj.put('Subject','testdoc');
                    ActivityRecObj.put('Status','Completed');
                    ActivityRecObj.put('Priority','Priority');
                }
                else if(ActivityRecObj.get('Institution__c') != null){
                    ActivityRecObj.put('Institution__c',objacc1.id);
                }
                insert ActivityRecObj ;
                System.assertEquals('Completed',ActivityRecObj.get('Status'));
            }
            
            
            Event objevent = new Event();
            objevent.Subject = 'Event1';
            objevent.StartDateTime =  Date.Today() -1;
            objevent.EndDateTime =  Date.Today() - 1 ; 
          //  objevent.WhatId = objacc.id ; // commented by Aditya due to validation of Related To field
            objevent.Description = 'Test Event Description';
            insert objevent;
            System.assertEquals('Event1',objevent.Subject);
            
            EventRelation er = new EventRelation(EventId = objevent.id,  RelationId = objcon1.id);
            insert er;
            
            EventRelation er1 = new EventRelation(EventId = objevent.id,  RelationId = objcon.id);
            insert er1;
            
            Attachment attach = new Attachment();
            attach.Name='Unit Test Attachment';
            Blob bodyBlob = Blob.valueOf('Unit Test Attachment');
            attach.body= bodyBlob;
            attach.parentId=objacc.id;
            insert attach;
            
            List<Attachment> attachments=[select id, name from Attachment where parent.id=:objacc.id];
            System.assertEquals(1, attachments.size());
            List<Attachment>attlist = new List<Attachment>();
            for(Integer i = 0 ; i < 1 ; i++){
                Attachment attach1 = new Attachment();
                attach1.Name='testdoc';
                Blob bodyBlob1 = Blob.valueOf('Unit Test Attachment');
                attach1.body = bodyBlob1;
                attach1.parentId = objtask.id;
                attlist.add(attach1);
                
            }
            insert attlist ;
            List<Attachment> attachments1=[select id, name from Attachment where parentId=: objtask.id Limit 1];
            System.assertEquals(1, attachments1.size());
            
            test.startTest(); 
            ApexPages.currentPage().getParameters().put('recId',objacc.id);
            SearchActivitiesAACtrl objcntrl1 = new SearchActivitiesAACtrl();
            Test.setMock(HttpCalloutMock.class, new requestMock());
            objcntrl1.locale_info = 'en-us';
            objcntrl1.objurlparam = 'acc';
            objcntrl1.sobjectName = 'Account';
            
            List<String> searchAPInames = new List<String>();
            searchAPInames.add('Subject');
            searchAPInames.add('Status');
            
            List<String>numberindex = new List<String>();
            List<String> MultipicklistIndex = new List<String>();
            //MultipicklistIndex.add('0');
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,id,IsTask',objacc.id,objcntrl1.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames,'','','','','',numberindex,MultipicklistIndex,true,true,'task',false,false,'',false,'','',false,true,'Task'); // added empty string for eventfilterwhrClause and selectedType as Task by Aditya AAv3.0 
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,id,IsTask',objacc.id,objcntrl1.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames,'','','','','',numberindex,MultipicklistIndex,true,true,'task',false,false,'',false,'','',false,true,'Event'); // added line with selectedType as Event by Aditya AAv3.0 

            SearchActivitiesAACtrl.getRecordsID(objcntrl1.sobjectName,objacc.id);
            String Searchtext1 = 'testdoc';
            String whereClauseForActivity = 'where (Subject Like '+'\'%'+Searchtext1+''+'%\''+')';
            String WhereClauseForAttachment = '( Name Like '+'\'%'+Searchtext1+''+'%\''+')' ;
            
            SearchActivitiesAACtrl objcntrl10 = new SearchActivitiesAACtrl();
            objcntrl10.sobjectName = 'Account';
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',objacc.id,objcntrl10.sobjectName,'ActivityDate DESC NULLS LAST',whereClauseForActivity,WhereClauseForAttachment,Searchtext1,searchAPInames,'ActivityDate = LAST_N_DAYS:6','','','','',numberindex,MultipicklistIndex,true,true,'task',false,true,'Related_Associations__c',false,'',' Limit 2000 ',false,true,'Task'); // added empty string for eventfilterwhrClause and selectedType as Task by Aditya AAv3.0 
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',objacc.id,objcntrl10.sobjectName,'ActivityDate DESC NULLS LAST',whereClauseForActivity,WhereClauseForAttachment,Searchtext1,searchAPInames,'ActivityDate = LAST_N_DAYS:6','','','','',numberindex,MultipicklistIndex,true,true,'task',false,true,'Related_Associations__c',false,'',' Limit 2000 ',false,true,'Task');	// added line with selectedType as Event by Aditya AAv3.0 
            objcntrl10.ObjPrefixArray = '500¤¤¤501¤¤¤701¤¤¤800¤¤¤801¤¤¤a00¤¤¤a03¤¤¤001¤¤¤app¤¤¤02i¤¤¤_ui¤¤¤ui¤¤¤003¤¤¤sfc¤¤¤06E¤¤¤01Z¤¤¤015¤¤¤0GK¤¤¤ideas¤¤¤DataDotComSearch¤¤¤00Q¤¤¤0JZ¤¤¤006¤¤¤01s¤¤¤01t¤¤¤udd¤¤¤0M6¤¤¤0HP¤¤¤home¤¤¤00O¤¤¤0XB¤¤¤00T¤¤¤00U¤¤¤02s¤¤¤';
            objcntrl10.ObjIconcolorSrcArray = 'Test_Sharing__c¤#7f93f9¤https://activityassociationlex-dev-ed.my.salesforce.com/img/icon/t4v35/custom/custom43_60.png¤¤¤Test__c¤#9fdb66¤https://activityassociationlex-dev-ed.my.salesforce.com/img/icon/t4v35/custom/custom5_60.png¤¤¤Account¤#7F8DE1¤https://activityassociationlex-dev-ed.my.salesforce.com/img/icon/t4v35/standard/account_60.png¤¤¤User¤#65CAE4¤https://activityassociationlex-dev-ed.my.salesforce.com/img/icon/t4v35/standard/user_60.png¤¤¤Contact¤#A094ED¤https://activityassociationlex-dev-ed.my.salesforce.com/img/icon/t4v35/standard/contact_60.png¤¤¤';
            objcntrl10.CurrentActivityRecId = objevent.id;
            
            
            SearchActivitiesAACtrl  objcntrl18 = new SearchActivitiesAACtrl();
            objcntrl18.sobjectName = 'Account';
            List<String> MultipicklistIndex1 = new List<String>();
            MultipicklistIndex1.add('Status');
            String OAfilterwhrClause = 'ownerId != \'\'';
            String AHfilterwhrClause = 'ownerId != \'\'';
            String taskfilterwhrClause = 'ownerId != \'\'';
            List<String>numberindex1 = new List<String>();
            numberindex1.add('CallDurationInSeconds');
            //numberindex1.add('1');
            //Start  Changes by Anirudh to improve code coverage in AA v3.0 on 20-02-2021
 			SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',objacc.id,objcntrl18.sobjectName,'ActivityDate DESC','','','adviser',searchAPInames,'ActivityDate = Today',OAfilterwhrClause,'','','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'Institution__c','',true,false,'Task'); 
 			SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',objacc.id,objcntrl18.sobjectName,'ActivityDate DESC','','','adviser',searchAPInames,'ActivityDate = Today','',AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'Institution__c','',true,false,'Task'); 
 			SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',objacc.id,objcntrl18.sobjectName,'ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'ActivityDate = Today',OAfilterwhrClause,'','','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'Institution__c','',true,false,'Task'); 
 			SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',objacc.id,objcntrl18.sobjectName,'ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'ActivityDate = Today',OAfilterwhrClause,AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'Institution__c','',true,false,'Task');  
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',objacc.id,objcntrl18.sobjectName,'ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'ActivityDate = Today','',AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'Institution__c','',true,false,'Task');
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',objcon.id,'Contact','ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'ActivityDate = Today','',AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'Institution__c','',true,false,'Task');
            objcntrl18.getmultipleAttendees();
          //  System.assertEquals(SearchActivitiesAACtrl.isArchiveActivity('select Subject,Who.Name,What.Name,Status,ActivityType,Description from task'), false);
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',objcon.id,'Contact','ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'','',AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,true,'Related_Associations__c',true,'Institution__c','',true,false,'none');
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',objcon.id,'contact','ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'','',AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,true,'',true,'Institution__c','',true,false,'none');			
            // End Changes by Anirudh
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',objacc.id,objcntrl18.sobjectName,'ActivityDate DESC','','','adviser',searchAPInames,'ActivityDate = Today',OAfilterwhrClause,AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'Institution__c','',true,false,'Task');	// added empty string for eventfilterwhrClause and selectedType as Task by Aditya AAv3.0 
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',objacc.id,objcntrl18.sobjectName,'ActivityDate DESC','','','adviser',searchAPInames,'ActivityDate = Today',OAfilterwhrClause,AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'Institution__c','',true,false,'Event');	// added line with selectedType as Event by Aditya AAv3.0 
            objcntrl18.activityRecId = objevent.id;   
            objcntrl18.getComment();
            objcntrl18.RAidsArray = objacc1.id;
            objcntrl18.RAnameArray = objacc1.Name ;
            objcntrl18.ObjPrefixArray = '';
            objcntrl18.ObjIconcolorSrcArray = '';
            objcntrl18.getmultipleAssociations();
            
            SearchActivitiesAACtrl  objcntrl11 = new SearchActivitiesAACtrl();
            objcntrl11.activityRecId = objtask.id;
            objcntrl11.getComment();
            objcntrl11.RAidsArray = objacc1.id;
            objcntrl11.RAnameArray = objacc1.Name ;
            objcntrl11.ObjPrefixArray = '500¤¤¤501¤¤¤701¤¤¤800¤¤¤801¤¤¤a00¤¤¤a03¤¤¤001¤¤¤app¤¤¤02i¤¤¤_ui¤¤¤ui¤¤¤003¤¤¤sfc¤¤¤06E¤¤¤01Z¤¤¤015¤¤¤0GK¤¤¤ideas¤¤¤DataDotComSearch¤¤¤00Q¤¤¤0JZ¤¤¤006¤¤¤01s¤¤¤01t¤¤¤udd¤¤¤0M6¤¤¤0HP¤¤¤home¤¤¤00O¤¤¤0XB¤¤¤00T¤¤¤00U¤¤¤02s¤¤¤';
            objcntrl11.ObjIconcolorSrcArray = 'Test_Sharing__c¤#7f93f9¤https://activityassociationlex-dev-ed.my.salesforce.com/img/icon/t4v35/custom/custom43_60.png¤¤¤Test__c¤#9fdb66¤https://activityassociationlex-dev-ed.my.salesforce.com/img/icon/t4v35/custom/custom5_60.png¤¤¤Account¤#7F8DE1¤https://activityassociationlex-dev-ed.my.salesforce.com/img/icon/t4v35/standard/account_60.png¤¤¤User¤#65CAE4¤https://activityassociationlex-dev-ed.my.salesforce.com/img/icon/t4v35/standard/user_60.png¤¤¤Contact¤#A094ED¤https://activityassociationlex-dev-ed.my.salesforce.com/img/icon/t4v35/standard/contact_60.png¤¤¤';
            objcntrl11.getmultipleAssociations();
            objcntrl11.issharedenable = true;
            objcntrl11.CurrentActivityRecId = objtask.id;
            objcntrl11.getRelatedContacts();
            
            test.stopTest();             
        }       
    }
    
    static testmethod void SearchActivitiesAA_TestMethod2(){
        List<Profile> adminProfile = [SELECT Id FROM Profile WHERE Name ='System Administrator'];        
        User adminUser = new User(Alias = 'standt11',Country='United Kingdom',Email='activitysearch1@gmail.com',EmailEncodingKey='UTF-8', LastName='Testing', LanguageLocaleKey='en_US',LocaleSidKey='en_US',ProfileId = adminProfile[0].Id,TimeZoneSidKey='America/Los_Angeles', UserName='testactivitysearch01@gmail.com');
        insert adminUser;
        System.assertEquals('Testing',adminUser.LastName);
        System.runAs(adminUser){
            Account objacc = new Account();
            objacc.Name = 'TestAccount';
            insert objacc ;
            System.assertEquals('TestAccount',objacc.Name);
            
            Contact con = new Contact();
            con.LastName = 'Test Contact';
            con.AccountId = objacc.id;
            con.Email = 'test123@gmail.com';
            insert con ;
            System.assertEquals('Test Contact',con.LastName);
            
            Task objtask = new Task();
            objtask.ActivityDate = Date.Today();
            objtask.Subject = 'Task1';
            objtask.Status = 'Completed';
            objtask.Priority = 'Normal';
            objtask.WhoId = con.id;
            objtask.Description = 'Test task Description';
            insert objtask;
            System.assertEquals('Completed',objtask.Status);
            
            Task objtask2 = new Task();
            objtask2.ActivityDate = Date.Today();
            objtask2.Subject = 'Task234';
            objtask2.Status = 'Not Started';
            objtask2.Priority = 'Normal';
            
            objtask2.WhoId = con.id;
            objtask2.Description = 'Test task Description';
            insert objtask2;
            System.assertEquals('Not Started',objtask2.Status);
            
            Task objtskrec = new Task();
            objtskrec.RecurrenceStartDateOnly = Date.today();
            objtskrec.IsRecurrence = true;
            objtskrec.RecurrenceEndDateOnly = Date.Today()+ 1 ;
            //objtskrec.WhatId = objacc.id;	// commented by Aditya due to validation 
            objtskrec.Subject = 'Recurring Task';
            objtskrec.RecurrenceInterval = 1;
            objtskrec.RecurrenceType = 'RecursDaily';
            
            insert objtskrec ;
            System.assertEquals('Recurring Task',objtskrec.Subject); 
            
            Task objtask1 ;
            List<Task>tskrecordList = new List<Task>();
            for(Integer i = 0 ; i < 1 ; i++){
                objtask1 = new Task();
                objtask1.ActivityDate = Date.Today();
                objtask1.Subject = 'Taskbulk';
                objtask1.Status = 'Completed';
                objtask1.Priority = 'Normal';
                //objtask1.WhatId = objacc.id ; // commented by Aditya due to validation of Related To field
                objtask1.WhoId = con.id;
                objtask1.Description = 'TestDescription';
                tskrecordList.add(objtask1);
            }
            if(tskrecordList.size() > 0){
                insert tskrecordList ;
                //List<Task> tskrec = [select id ,Subject from Task where Subject = :"Taskbulk" limit 1] ;
            }
            
            Event objevent1 = new Event();
            objevent1.Subject = 'Taskbulk';
            objevent1.StartDateTime =  Date.Today() -1;
            objevent1.EndDateTime =  Date.Today() - 1 ; 
            //objevent1.WhatId = objacc.id ;	// commented by Aditya due to validation of Related To field
            objevent1.WhoId = con.id ;
            objevent1.Description = 'Test Event Description';
            insert objevent1;
            System.assertEquals('Taskbulk',objevent1.Subject);
			
            Contact objcon = new Contact();
            objcon.LastName = 'testcontact';
            objcon.Email = 'dealroom1.3+testcon1@gmail.com';
            objcon.AccountId = objacc.id ;
            insert objcon ;
			
            EventRelation er = new EventRelation(EventId = objevent1.id,  RelationId = objcon.id);
            insert er;
            
            Attachment attach12 = new Attachment();
            attach12.Name='testdoc';
            Blob bodyBlob12 = Blob.valueOf('Unit Test Attachment');
            attach12.body = bodyBlob12;
            attach12.parentId = objtask.id;
            insert attach12 ;
            List<Attachment> attachments12=[select id, name from Attachment where parentId=: objtask.id];
            System.assertEquals(1, attachments12.size());
            
            
            List<Sobject>tskobjelist = new List<Sobject>();
            Sobject ActivityRecObj1 ;
            for(Integer i = 0 ; i < 1 ; i++){
                ActivityRecObj1 = RAOrInstitutionRecordgeneratorMethod(); 
                if(ActivityRecObj1 != null){
                    if(ActivityRecObj1.get('Related_Associations__c') != null){
                        String ss1 = objacc.id ;
                        ActivityRecObj1.put('Related_Associations__c',ss1);
                        ActivityRecObj1.put('ActivityDate',Date.Today());
                        ActivityRecObj1.put('Subject','Taskbulk');
                        ActivityRecObj1.put('Status','Completed');
                        ActivityRecObj1.put('Priority','Priority');
                        ActivityRecObj1.put('Description','Related Associations: TestAccount-------------------------------------------------------------------------------- Testing Comment');
                        tskobjelist.add(ActivityRecObj1);
                    }
                    else if(ActivityRecObj1.get('Institution__c') != null){
                        ActivityRecObj1.put('Institution__c',objacc.id);
                    }
                    
                }
            }
            if(tskobjelist.size() > 0){
                insert tskobjelist ; 
            }
            
            //System.assertEquals('Completed',ActivityRecObj1.get('Status'));
            
            
            test.startTest();
            List<String> searchAPInames1 = new List<String>();
            List<String>numberindex1 = new List<String>();
            List<String> MultipicklistIndex1 = new List<String>();
            ApexPages.currentPage().getParameters().put('recId',objacc.id);
            SearchActivitiesAACtrl objcntrl1 = new SearchActivitiesAACtrl();
             Id [] fixedSearchResults= new Id[4];
            fixedSearchResults[0] = objevent1.id;
            fixedSearchResults[1] = objtask1.id;
            fixedSearchResults[2] = ActivityRecObj1.id;
            fixedSearchResults[3] = objtask2.id;
            Test.setFixedSearchResults(fixedSearchResults);

            objcntrl1.activityRecId = ActivityRecObj1.id; 
            String Searchtext = 'Taskbulk';
            String whereClauseForActivity1 =  'where (Subject Like '+'\'%'+Searchtext+''+'%\''+')';
            String WhereClauseForAttachment1 = '( Name Like '+'\'%'+Searchtext+''+'%\''+')';
            searchAPInames1.add('Subject');
            searchAPInames1.add('Status');
            MultipicklistIndex1.add('MultiPickDemo__c');
            SearchActivitiesAACtrl objcntrl22 = new SearchActivitiesAACtrl();
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',objacc.id,objcntrl1.sobjectName,'ActivityDate DESC NULLS LAST',whereClauseForActivity1,WhereClauseForAttachment1,Searchtext,searchAPInames1,'','','','','',numberindex1,MultipicklistIndex1,true,true,'task',false,true,'Related_Associations__c',false,'','',false,true,'Task');	// added empty string for eventfilterwhrClause and selectedType as Task by Aditya AAv3.0 
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',objacc.id,objcntrl1.sobjectName,'ActivityDate DESC NULLS LAST',whereClauseForActivity1,WhereClauseForAttachment1,Searchtext,searchAPInames1,'','','','','',numberindex1,MultipicklistIndex1,true,true,'task',false,true,'Related_Associations__c',false,'','',false,true,'Event');	// added line with selectedType as Event by Aditya AAv3.0 
            
            SearchActivitiesAACtrl objcntrl33 = new SearchActivitiesAACtrl();
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',objacc.id,objcntrl1.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames1,'','ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',false,true,'Related_Associations__c',false,'','',false,true,'Task'); // added empty string for eventfilterwhrClause and selectedType as Task by Aditya AAv3.0
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',objacc.id,objcntrl1.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames1,'','ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','','ownerId != \'\' and (Subject != null)',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',false,true,'Related_Associations__c',false,'','',false,true,'Event'); // added eventfilterwhrClause with selectedType as Event by Aditya AAv3.0
            
            SearchActivitiesAACtrl objcntrl34 = new SearchActivitiesAACtrl();
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',objacc.id,objcntrl1.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames1,'ActivityDate = LAST_N_DAYS:6','ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',false,true,'Related_Associations__c',false,'','',false,true,'Task'); // added empty string for eventfilterwhrClause and selectedType as Task by Aditya AAv3.0
            SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',objacc.id,objcntrl1.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames1,'ActivityDate = LAST_N_DAYS:6','ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','','ownerId != \'\' and (Subject != null)',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',false,true,'Related_Associations__c',false,'','',false,true,'Event'); // added eventfilterwhrClause with selectedType as Event by Aditya AAv3.0
            
            ApexPages.currentPage().getParameters().put('recId',con.id);
            test.stopTest();                     
        }                               
    }
    
    public static sObject RAOrInstitutionRecordgeneratorMethod() {
        sObject sObj;
       // Map<String, Schema.SObjectField> TaskObjectfield   Schema.getGlobalDescribe().get('Task').getDescribe().fields.getMap(); 
		Set<String> sTaskObjFields= Schema.getGlobalDescribe().get('Task').getDescribe().fields.getMap().keyset();
        
        if(sTaskObjFields.contains('Related_Associations__c') || sTaskObjFields.contains('related_associations__c') ){
				sObj = Schema.getGlobalDescribe().get('Task').newSObject();
                sObj.put('Related_Associations__c','Task26');
            }
        if(sTaskObjFields.contains('institution__c') || sTaskObjFields.contains('Institution__c') ){
            sObj = Schema.getGlobalDescribe().get('Task').newSObject();
            sObj.put('ActivityDate',Date.Today());
            sObj.put('Subject','Task26');
            sObj.put('Status','Completed');
            sObj.put('Priority','Priority');
            sObj.put('Institution__c','Task2644');
        }
        return sObj ;            
    }
    // Method added by Anirudh so that queries will not hit api limit on 25-02-2021 in AA v3.0
    /*static testmethod void SearchActivitiesAA_TestMethod3(){
        List<Profile> adminProfile = [SELECT Id FROM Profile WHERE Name ='System Administrator'];        
        User adminUser = new User(Alias = 'standt11',Country='United Kingdom',Email='activitysearch1@gmail.com',EmailEncodingKey='UTF-8', LastName='Testing', LanguageLocaleKey='en_US',LocaleSidKey='en_US',ProfileId = adminProfile[0].Id,TimeZoneSidKey='America/Los_Angeles', UserName='testactivitysearch01@gmail.com');
        insert adminUser;
        System.assertEquals('Testing',adminUser.LastName);
        System.runAs(adminUser) {
            test.startTest();
                List<String> searchAPInames = new List<String>{'Subject','Status'};
                String OAfilterwhrClause = 'ownerId != \'\'';
                String AHfilterwhrClause = 'ownerId != \'\'';
                String taskfilterwhrClause = 'ownerId != \'\'';
                List<String>numberindex1 = new List<String>{'CallDurationInSeconds'};
                List<String> MultipicklistIndex1 = new List<String>{'Status'}; 
                Account acct = DummyData_SearchActivitiesAACtrl.createAccount();
                SearchActivitiesAACtrl objcntrl18 = DummyData_SearchActivitiesAACtrl.obj();
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',acct.id,objcntrl18.sobjectName,'ActivityDate DESC','','','adviser',searchAPInames,'ActivityDate = Today',OAfilterwhrClause,'','','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'','',true,false,'Task'); 
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',acct.id,objcntrl18.sobjectName,'ActivityDate DESC','','','adviser',searchAPInames,'ActivityDate = Today','',AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'','',true,false,'Task'); 
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',acct.id,objcntrl18.sobjectName,'ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'ActivityDate = Today',OAfilterwhrClause,'','','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'','',true,false,'Task'); 
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',acct.id,objcntrl18.sobjectName,'ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'ActivityDate = Today',OAfilterwhrClause,AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'','',true,false,'Task');  
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',acct.id,objcntrl18.sobjectName,'ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'ActivityDate = Today','',AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'','',true,false,'Task');
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',acct.id,'Contact','ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'ActivityDate = Today','',AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,false,'',true,'','',true,false,'Task');
                objcntrl18.getmultipleAttendees();
                SearchActivitiesAACtrl.isArchiveActivity('select Subject,Who.Name,What.Name,Status,IsArchived,Description from task');
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',acct.id,'Contact','ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'','',AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,true,'Related_Associations__c',true,'Institution__c','',true,false,'none');
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Description',acct.id,'contact','ActivityDate DESC',taskfilterwhrClause,'','adviser',searchAPInames,'','',AHfilterwhrClause,'','',numberindex1,MultipicklistIndex1,true,false,'task',true,true,'',true,'Institution__c','',true,false,'none');			
            test.stopTest();
        }
    }

   // Method added by Anirudh so that queries will not hit api limit on 25-02-2021  in AA v3.0  
    static testmethod void SearchActivitiesAA_TestMethod4(){
        List<Profile> adminProfile = [SELECT Id FROM Profile WHERE Name ='System Administrator'];        
        User adminUser = new User(Alias = 'standt11',Country='United Kingdom',Email='activitysearch1@gmail.com',EmailEncodingKey='UTF-8', LastName='Testing', LanguageLocaleKey='en_US',LocaleSidKey='en_US',ProfileId = adminProfile[0].Id,TimeZoneSidKey='America/Los_Angeles', UserName='testactivitysearch01@gmail.com');
        insert adminUser;
        System.assertEquals('Testing',adminUser.LastName);
        System.runAs(adminUser) {
            test.startTest();
                List<String> searchAPInames1 = new List<String>();
                List<String>numberindex1 = new List<String>();
                List<String> MultipicklistIndex1 = new List<String>();
                Account acct = DummyData_SearchActivitiesAACtrl.createAccount();
                SearchActivitiesAACtrl objcntrl1 = DummyData_SearchActivitiesAACtrl.obj2();
                SearchActivitiesAACtrl objcntrl2 = new SearchActivitiesAACtrl(); 
                Contact objcntrl3 = DummyData_SearchActivitiesAACtrl.createContact(); 
                SearchActivitiesAACtrl objcntrl18 = DummyData_SearchActivitiesAACtrl.obj();

                String Searchtext1 = 'testdoc';
                String whereClauseForActivity = 'where (Subject Like '+'\'%'+Searchtext1+''+'%\''+')';         
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',acct.id,objcntrl1.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames1,'','','','','',numberindex1,MultipicklistIndex1,true,true,'task',false,true,'Related_Associations__c',false,'','',false,true,'Task'); 
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',acct.id,objcntrl1.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames1,'','','','','',numberindex1,MultipicklistIndex1,true,true,'task',false,true,'Related_Associations__c',false,'','',false,true,'Event');
                searchAPInames1.add('Subject');
                searchAPInames1.add('Status');
                MultipicklistIndex1.add('MultiPickDemo__c');
                objcntrl2.getComment();
                SearchActivitiesAACtrl objcntrl35 = new SearchActivitiesAACtrl();
                Contact con = DummyData_SearchActivitiesAACtrl.createContact();

                System.assert((SearchActivitiesAACtrl.getRecordsID('Account1',acct.id)) == null);


                SearchActivitiesAACtrl errConst = new SearchActivitiesAACtrl();
                errConst.sobjectName = 'Account123';
                errConst.activityRecId = '45746746';
                errConst.getComment();
                errConst.RAttendeesArray = 'A1,A2,A3';
                errConst.ObjPrefixArray = 'A1A2A4¤¤¤A4A5A7';
                errConst.ObjIconcolorSrcArray = 'A8A9A10¤¤¤A11A12A13';
                errConst.getmultipleAttendees();

                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',con.id,objcntrl35.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames1,'ActivityDate = LAST_N_DAYS:6','ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',true,true,'Related_Associations__c',false,'','',true,true,'Task'); // added empty string for eventfilterwhrClause and selectedType as Task by Aditya AAv3.0
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',con.id,objcntrl35.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames1,'ActivityDate = LAST_N_DAYS:6','ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','','ownerId != \'\' and (Subject != null)',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',false,true,'Related_Associations__c',false,'','',false,true,'Event'); // added eventfilterwhrClause with selectedType as Event by Aditya AAv3.0
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',con.id,objcntrl35.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames1,'ActivityDate = LAST_N_DAYS:6','ownerId != \'\' and (Subject != null)','','ownerId != \'\' and (Subject != null)','',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',true,true,'Related_Associations__c',false,'','',true,true,'Task');
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',con.id,objcntrl35.sobjectName,'ActivityDate DESC NULLS LAST','','','',searchAPInames1,'ActivityDate = LAST_N_DAYS:6','', 'ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',true,true,'Related_Associations__c',false,'','',true,true,'Task');
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',con.id,objcntrl35.sobjectName,'ActivityDate DESC NULLS LAST',whereClauseForActivity,'','',searchAPInames1,'ActivityDate = LAST_N_DAYS:6','', '','ownerId != \'\' and (Subject != null)','',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',true,true,'Related_Associations__c',false,'','',true,true,'Task');

                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',con.id,objcntrl35.sobjectName,'ActivityDate DESC NULLS LAST',whereClauseForActivity,'','',searchAPInames1,'ActivityDate = LAST_N_DAYS:6','', 'ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',true,true,'Related_Associations__c',false,'','',true,true,'Task');
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',con.id,objcntrl35.sobjectName,'ActivityDate DESC NULLS LAST',whereClauseForActivity,'','',searchAPInames1,'ActivityDate = LAST_N_DAYS:6','ownerId != \'\' and (Subject != null)', '','ownerId != \'\' and (Subject != null)','',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',true,true,'Related_Associations__c',false,'','',true,true,'Task');
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',con.id,objcntrl35.sobjectName,'ActivityDate DESC NULLS LAST',whereClauseForActivity,'','',searchAPInames1,'ActivityDate = LAST_N_DAYS:6','ownerId != \'\' and (Subject != null)', 'ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','',numberindex1,MultipicklistIndex1,true,true,'ownerId != \'\' and (Subject != null)',true,true,'Related_Associations__c',false,'','',true,true,'Task');
                
                
                SearchActivitiesAACtrl.getOpenActivityRecords('select ActivityDate,Subject,Who.Name,What.Name,Status,Owner.Name,ActivityType,Related_Associations__c,IsTask,Description,id',con.id,objcntrl35.sobjectName,'ActivityDate DESC NULLS LAST',whereClauseForActivity,'','',searchAPInames1,'ActivityDate = LAST_N_DAYS:6','ownerId != \'\' and (Subject != null)', 'ownerId != \'\' and (Subject != null)','ownerId != \'\' and (Subject != null)','',numberindex1,MultipicklistIndex1,true,true,'Task',true,true,'Related_Associations__c',true,'Related_Associations__c','',true,true,'Task');

            test.stopTest();
        }
    }*/
}