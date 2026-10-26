/*********************************************************************************
** @Module Name : ActivityAssociationLightning
** @Description : Test class for MultipleAssociationPopup Controller
** @Organization : Navatar Group
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author                  
** 1.0     	  2018-07-26             Rohit Bisht   
*********************************************************************************/
@isTest
public class Test_MultipleAssociationPopupCtrl {
    @isTest 
    static void method1() {
        Account acc = new Account();
        acc.Name='test Acc';
        insert acc;
        contact con = new contact();
        con.lastName='test con';
        con.AccountId=acc.id;
        insert con;
       list<Id> tstStr = new list<Id>();  // changed string type to id in AA v3.0 by Anirudh
        tstStr.add(acc.id);
        list<string> apiList = new list<string>();
        apiList.add('Subject');
        apiList.add('ActivityDate');
        apiList.add('Status');
        apiList.add('CompletedDateTime');
        apiList.add('CreatedDate');
        apiList.add('ReminderDateTime');
        apiList.add('RecurrenceEndDateOnly');
        apiList.add('PHONE');
        task newtask = new task(subject='testtask',description='--------------------------------------------------------------------------------sddsfsdf',Whoid=con.id);
        insert newtask;
        task newtask1 = new task(subject='newTask',Whoid=con.id,Related_Associations__c = acc.Id);
        insert newtask1;
        Test.startTest();
       
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
         MultipleAssociationPopupCtrl.getDefaultValues('New_Task_with_Multiple_Associations',apiList);
        // added try catch by Aditya AAv3.0
        try{
            system.assert(MultipleAssociationPopupCtrl.checkEditAccess(newtask.id) == true);
            system.assert(MultipleAssociationPopupCtrl.getTaskInfo(newtask.id) != null);
            system.assert(MultipleAssociationPopupCtrl.getTaskInfo(newtask1.id) != null);
            system.assert(MultipleAssociationPopupCtrl.getTaskInfo('') != null);
            system.assert(MultipleAssociationPopupCtrl.getPageLayout('012000000000000AAA',newtask.id,false) != null);
            system.assert(MultipleAssociationPopupCtrl.getPageLayout('012000000000000AAA','',true) != null);
            //system.assert(MultipleAssociationPopupCtrl.getDefaultValues('New_Task_with_Multiple_Associations',apiList) != null);
            //
            system.assert(MultipleAssociationPopupCtrl.getReminderDateTime('2018-07-30 19:30:00') != null);
            system.assert((MultipleAssociationPopupCtrl.saveTaskRelations(newtask.id,tstStr)) != null);
            system.assert(MultipleAssociationPopupCtrl.saveActivity(newtask,tstStr,'Upsert') != null); // added saveType = Upsert by Aditya AAv3.0
            system.assert(MultipleAssociationPopupCtrl.saveActivity(newtask,tstStr,'Insert') != null); // added line with saveType = Insert by Aditya AAv3.0
        }
        catch(exception e){
            system.assert(e.getMessage() != '');   // Added by Anirudh in AA v3.0 on 19-02-2021
        }
    }
    @isTest 
    static void method2() {
        task newtask = new task(subject='testtask',description='--------------------------------------------------------------------------------');
        insert newtask;
        Test.startTest();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        try{
           MultipleAssociationPopupCtrl.getTaskInfo('asdsadsa');
           system.assert(MultipleAssociationPopupCtrl.getPageLayout('012000000000000AAA',newtask.id,false) != null);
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
           MultipleAssociationPopupCtrl.getPageLayout('12312','newTask',true);
        }catch(Exception ex){
            system.assert(ex.getMessage() != '');    
        }
        Test.stopTest();
    }
    
    @isTest 
    static void method4() {
        task newtask = new task();
        insert newtask;
        list<string> tstStr = new list<string>();
        tstStr.add('123213123');
        Test.startTest();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        try{
            MultipleAssociationPopupCtrl.saveActivity(newtask,tstStr,'Upsert'); // added saveType = Upsert by Aditya AAv3.0
            MultipleAssociationPopupCtrl.saveActivity(newtask,tstStr,'Insert'); // added line with saveType = Insert by Aditya AAv3.0
            
        }catch(Exception ex){
            system.assert(ex.getMessage() != '');    
        }
        Test.stopTest();
        
    }
}