/*********************************************************************************
** @Module Name : ActivityAssociationLightning
** @Description : Test class for CustomLookUpCtrl Controller
** @Organization : Navatar Group
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author                  
** 1.0     2018-07-30             Rohit Bisht  
*********************************************************************************/
@isTest
public class Test_CustomLookUpCtrl {
    @isTest 
    static void testcustomLookup() {
        Account testAccount = new Account(name='Test account 1');
        insert testAccount;
        Account testAccount2 = new Account(name='Test account 2');
        insert testAccount2;
        String sObjectName = 'Navatar_Setup__c';
       string namespace='';
        for(Schema.SObjectType objTyp : Schema.getGlobalDescribe().Values())
        {
            String nameStr = objTyp.getDescribe().getName();  
            if(nameStr.contains('__c') && nameStr == 'navpeII__Navatar_Setup__c') {
                sObjectName = 'navpeII__Navatar_Setup__c';
				namespace = 'navpeII__';
                break;
            }
        }
        Schema.SObjectType t = Schema.getGlobalDescribe().get(sObjectName);
        SObject navSetup = t.newSObject();
        navSetup.put('RAS__c','001,005');
		navSetup.put(namespace+'Admin_Setting__c',true);
        insert navSetup;
        String relId = testAccount.id+','+testAccount2.id;
        Test.startTest();
        list<sObject> testlst = new list <sObject>();
        testlst.add(testAccount2);
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        system.assert(CustomLookUpCtrl.getObjectDetails('Account').objectName == 'Account');
        system.assert(CustomLookUpCtrl.fetchLookUpValues('test','Account',testlst).size() >= 1);
        system.assert(CustomLookUpCtrl.fetchLookUpValues('','Account',testlst).size() >= 1);
		system.assert(CustomLookUpCtrl.fetchLookUpValues('','Contact',testlst).size() == 0);
        system.assert(CustomLookUpCtrl.fetchLookUpValues('','User',testlst).size() >= 1);
		system.assert(CustomLookUpCtrl.fetchLookUpValues('test','User',testlst).size() >= 0);
        system.assert(CustomLookUpCtrl.getRecordDetails(testAccount.id,'Account').get('Name') == 'Test account 1');
		system.assert(CustomLookUpCtrl.getRecordDetails('','') != null);
        system.assert(CustomLookUpCtrl.getParentRecord(testAccount.id,'Account') != null);
        system.assert(CustomLookUpCtrl.getRelAssoRecords(relId).size() >= 1);
        system.assert(CustomLookUpCtrl.getObjects(false).size() >= 1); // added false parameter in getObjects function by Aditya AAv3.0 
        system.assert(CustomLookUpCtrl.getObjects(true).size() >= 1); // added line to call function with true as parameter by Aditya AAv3.0
        system.assert(CustomLookUpCtrl.checkEditAccess(testAccount.id) == true);
        //CustomLookUpCtrl.getSearchResults('test','user',testlst);
        //system.assert(CustomLookUpCtrl.getSearchResults('test','Account',testlst) != null);
        Test.stopTest();
    }
    
    @isTest 
    static void testcustomLookup1() {
        Account testAccount = new Account(name='Test account 1');
        insert testAccount;
        Test.startTest();
        list<sObject> testlst = new list <sObject>();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        CustomLookUpCtrl.deleteSelectedRecord(testAccount.id);
        List<Account> accList = new List<Account>();
        accList = [SELECT id FROM Account WHERE id =: testAccount.id];
        system.assert(accList.size() == 0); 
        try{
            CustomLookUpCtrl.getParentRecord('12321231','Account');
        }catch(Exception ex){
            system.assert(ex.getMessage() != '');    
        }
        Test.stopTest();
    }
    
    @isTest 
    static void testcustomLookup2() {
        Test.startTest();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        try{
            CustomLookUpCtrl.getRecordDetails('123123','Account'); 
        }catch(Exception ex){
            system.assert(ex.getMessage() != '');    
        }
        Test.stopTest();
    }
    
    @isTest 
    static void testcustomLookup3() {
        Test.startTest();
        list<sObject> testlst = new list <sObject>();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
         try{
            CustomLookUpCtrl.fetchLookUpValues('','',testlst);
        }catch(Exception ex){
            system.assert(ex.getMessage() != '');    
        }
        Test.stopTest();
    }
    
    @isTest 
    static void testcustomLookup4() {
        Test.startTest();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
         try{
            CustomLookUpCtrl.getRelAssoRecords('fgdsfds');
        }catch(Exception ex){
            system.assert(ex.getMessage() != '');    
        }
        Test.stopTest();
    }
    
    @isTest 
    static void testcustomLookup5() {
        Test.startTest();
        list<sObject> testlst = new list <sObject>();
        requestMock fakeResponse = new requestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        try{
             //CustomLookUpCtrl.getSearchResults('test','Account',testlst);
             CustomLookUpCtrl.getSearchResults('test','user',testlst);          
        }catch(Exception ex){
            system.assert(ex.getMessage() != '');    
        }
        
        Test.stopTest();
    }
}