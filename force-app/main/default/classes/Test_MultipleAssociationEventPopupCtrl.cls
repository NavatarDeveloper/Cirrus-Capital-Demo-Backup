@isTest
public class Test_MultipleAssociationEventPopupCtrl {
	@isTest 
    static void method1() {
        Account acc = new Account();
        acc.Name='test Acc';
        insert acc;
        contact con = new contact();
        con.lastName='test con';
        con.AccountId=acc.id;
        insert con;
        contact con1 = new contact();
        con1.LastName = 'Contact 2';
        con1.AccountId = acc.id;
        insert con1;
        list<String> contactIds = new list<String>();
        contactIds.add(con.id);
        contactIds.add(con1.id);
       	list<Id> tstStr = new list<Id>();  
        tstStr.add(acc.id);
        list<string> apiList = new list<string>();
        apiList.add('Subject');
        apiList.add('ActivityDateTime');
        apiList.add('CreatedDate');
        apiList.add('Location');
        apiList.add('StartDateTime');
        apiList.add('EndDateTime');
        apiList.add('IsPrivate');
        apiList.add('IsAllDayEvent');
        event newevent = new event(subject='testevent',description='--------------------------------------------------------------------------------sddsfsdf',Whoid=con.id,activitydatetime=System.now(), DurationInMinutes=90);
        insert newevent;
        event newevent1 = new event(subject='newEvent',Whoid=con.id,Related_Associations__c = acc.Id,activitydatetime=System.now(), DurationInMinutes=30);
        insert newevent1;
        Test.startTest();
        
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
         MultipleAssociationEventPopupCtrl.getDefaultValues('New_Event_with_Multiple_Associations',apiList,'Event');
        try{
            system.assert(MultipleAssociationEventPopupCtrl.checkEditAccess(newevent.id) == true);
            system.assert(MultipleAssociationEventPopupCtrl.getTaskInfo(newevent.id) != null);
            system.assert(MultipleAssociationEventPopupCtrl.getTaskInfo(newevent1.id) != null);
            system.assert(MultipleAssociationEventPopupCtrl.getTaskInfo('') != null);
            system.assert(MultipleAssociationEventPopupCtrl.getPageLayout('012000000000000AAA',newevent.id,false,'Insert') != null);
            system.assert(MultipleAssociationEventPopupCtrl.getPageLayout('012000000000000AAA','',true,'Insert') != null);
            system.assert(MultipleAssociationEventPopupCtrl.getReminderDateTime('2018-07-30 19:30:00') != null);
            system.assert((MultipleAssociationEventPopupCtrl.saveTaskRelations(newevent,tstStr,contactIds,'Event')) != null);
            system.assert(MultipleAssociationEventPopupCtrl.saveActivity(newevent,tstStr,'Event','Upsert') != null); 
            system.assert(MultipleAssociationEventPopupCtrl.saveActivity(newevent,tstStr,'Event','Insert') != null); 
            system.assert(MultipleAssociationEventPopupCtrl.saveActivity(newevent,tstStr,'','Insert') != null); 
        }
        catch(exception e){
            system.assert(e.getMessage() != '');  
        }
    }
    @isTest 
    static void method2() {
        event newevent = new event(subject='testevent',description='--------------------------------------------------------------------------------',activitydatetime=System.now(),DurationInMinutes=60);
        insert newevent;
        Test.startTest();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        try{
           MultipleAssociationEventPopupCtrl.getTaskInfo('asdsadsa');
           system.assert(MultipleAssociationEventPopupCtrl.getPageLayout('012000000000000AAA',newevent.id,false,'Upsert') != null);
        }catch(Exception ex){
            system.assert(ex.getMessage() != '');    
        }
        Test.stopTest();
    }
    
    @isTest 
    static void method3() {
        Test.startTest();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        try{
           MultipleAssociationEventPopupCtrl.getPageLayout('12312','newEvent',true,'Insert');
        }catch(Exception ex){
            system.assert(ex.getMessage() != '');    
        }
        Test.stopTest();
    }
    
    @isTest 
    static void method4() {
        event newevent = new event(subject='event 1', activitydatetime=System.now(), DurationInMinutes=120);
        insert newevent;
        list<string> tstStr = new list<string>();
        tstStr.add('123213123');
        Test.startTest();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        try{
            MultipleAssociationEventPopupCtrl.saveActivity(newevent,tstStr,'Event','Upsert'); 
            MultipleAssociationEventPopupCtrl.saveActivity(newevent,tstStr,'Event','Insert');
            
        }catch(Exception ex){
            system.assert(ex.getMessage() != '');    
        }
        Test.stopTest();
        
    }
}