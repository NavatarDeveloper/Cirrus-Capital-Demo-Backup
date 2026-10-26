/*********************************************************************************
** @Module Name : ActivityAssociationLightning
** @Description : Test class for ActivityTabCtrl Controller
** @Organization : Navatar Group
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author                  
** 1.0     	  2018-07-26             Rohit Bisht   
*********************************************************************************/
@isTest
public class Test_ActivityTabCtrl {
    @isTest 
    static void testGetActivityTab() {
        Account testAccount = new Account(name='Test account 1');
        insert testAccount;
        Contact con1 = new Contact(LastName = 'Test Con', Accountid=testAccount.id);
        insert con1;
        Task t2 =new task();
        t2.subject = 'Test1';
        t2.Priority = 'Normal';
        //t2.whatId = testAccount.Id;
        t2.whoId = con1.Id;
        t2.Related_Associations__c = testAccount.Id;
        insert t2;
        Test.startTest();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        system.assert( ActivityTabCtrl.getLightningActions(testAccount.id, 'Account')[0].targetObject == 'Task');
        Test.stopTest();
    }
    
    @isTest 
    static void testGetActivityTab1() {
        Test.startTest();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        try{
            ActivityTabCtrl.getLightningActions('', '');
        }catch(Exception ex){
            system.assert(ex.getMessage() != '');    
        }
        ActivityTabCtrl.getLayoutType();
        Test.stopTest();
    }
    
}