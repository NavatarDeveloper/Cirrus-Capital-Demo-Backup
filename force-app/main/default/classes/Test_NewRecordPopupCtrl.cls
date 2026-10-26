@isTest
public class Test_NewRecordPopupCtrl{
    @isTest
    public static void method1() {
        String actionName ='NewTask';
        test.startTest();
             requestMock fakeResponse = new requestMock();
             Test.setMock(HttpCalloutMock.class, fakeResponse);
             NewRecordPopupCtrl.getDefaultValues(actionName);
         test.stopTest();
     }
     @isTest
     public static void method2() {
     
        Account acc = new Account (Name = 'TestAcc');
        insert acc;
        System.assertEquals(acc.Name, 'TestAcc');
        Account acc1 = new Account (Name = 'TestAcc');
        insert acc1;
        System.assertEquals(acc1.Name, 'TestAcc');
        Contact con = new Contact(LastName = 'Test Con', Accountid=acc1.id);
        insert con;
        System.assertEquals(con.LastName, 'Test Con');
        
        Contact con1 = new Contact(LastName = 'Test Con', Accountid=acc.id);
        insert con1;
        System.assertEquals(con1.LastName, 'Test Con');
        Task t =new task();
        t.subject = 'Call';
        t.Priority = 'Normal';
        //t.whatId = acc.Id;
        t.whoId = con.Id;
        t.Related_Associations__c = acc.Id;
        insert t;
        test.startTest();
             NewRecordPopupCtrl.getDefaultValuesforCft(t.id);
         test.stopTest();
     }
     @isTest
     public static void method3() {
         Task t =new task();
         t.subject = 'Call';
         t.Priority = 'Normal';
         insert t;
         test.startTest();
             NewRecordPopupCtrl.getObjectName(t.id);
         test.stopTest();
     }
     @isTest
     public static void method4() {
         string sObjectName ='Account';
         test.startTest();
             NewRecordPopupCtrl.getRecordTypeList(sObjectName);
         test.stopTest();
     }
     @isTest
     public static void method5() {
         Task t =new task();
         t.subject = 'Call1';
         t.Priority = 'Normal';
         insert t;
         test.startTest();
             NewRecordPopupCtrl.getObjectName(t.id);
         test.stopTest();
     }
     @isTest
     public static void method6() {
         Task t =new task();
         t.subject = 'Call6';
         t.Priority = 'Normal';
         insert t;
         test.startTest();
             NewRecordPopupCtrl.checkEditAccess(t.id);
         test.stopTest();
     }
}