@isTest
public class Test_OpenMultipleAssociationPopup {
    
    Static testmethod void myTest(){
        Account testAccount = new Account(name='Test ac	count 1');
        insert testAccount;
        Contact con1 = new Contact(LastName = 'Test Con', Accountid=testAccount.id);
        insert con1;
        Task t2 =new task();
        t2.subject = 'New_Task_with_Multiple_Associations';
        t2.Priority = 'Normal';
        //t2.whatId = testAccount.Id;
        t2.whoId = con1.Id;
        t2.Related_Associations__c = testAccount.Id;
        insert t2;
        test.startTest();
        requestMock fakeResponse = new requestMock();       
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        OpenMultipleAssociationPopup.getRecordType('NewTask','Task');
        test.stopTest();      
    }
}