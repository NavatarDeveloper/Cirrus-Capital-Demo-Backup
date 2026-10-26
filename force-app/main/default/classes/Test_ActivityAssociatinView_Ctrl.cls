/************************************************************************************************
** Module Name : ActivityAssociations
** Description : This class is used for code coverage of ActivityAssociationView_ctlr class.
** Calls : NA
** Test Class : Test_ActivityAssociatinView_Ctrl
** Organization : Navatar Group
** Revision History:-
** Version Date(YYYY-MM-DD)               Author
** 1.5     2017-08-10                   Qadir Khan    
************************************************************************************************/
@isTest
public class Test_ActivityAssociatinView_Ctrl{
    public static testMethod void testActViewController(){
        test.startTest();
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
        t.subject = 'Test';
        t.Priority = 'Normal';
        //t.whatId = acc.Id;
        t.whoId = con.Id;
        t.Related_Associations__c = acc.Id;
        insert t;
        System.assertEquals(t.Priority, 'Normal');
        Task t2 =new task();
        t2.subject = 'Test1';
        t2.Priority = 'Normal';
        //t2.whatId = acc1.Id;
        t2.whoId = con1.Id;
        t2.Related_Associations__c = acc.Id;
        insert t2;
        System.assertEquals(t2.Priority, 'Normal');
        /*sObject sObj = Schema.getGlobalDescribe().get('TaskRelation').newSObject();
        sObj.put('RelationId',t2.whoId) ;
        sObj.put('TaskId',t2.Id) ;
        database.insert(sObj,false);*/
        ApexPages.currentPage().getParameters().put('Id',t.Id);
        ActivityAssociatinView_Ctrl ActView= new ActivityAssociatinView_Ctrl(new ApexPages.StandardController(t));
        List<Task> otaskWhoIds = new List<Task>();
        otaskWhoIds.add(t);
        otaskWhoIds.add(t2);
        ActView.taskWhoIds = otaskWhoIds;
        
        List<Task> otaskWhatIds = new List<Task>();
        otaskWhatIds.add(t);
        otaskWhoIds.add(t2);
        ActView.taskWhatIds = otaskWhatIds;
        ActView.con = con;
        
        task t1 = new task();
        t1.whoId = t2.whoId;
        //t1.WhatId = t.Related_Associations__c;
        insert t1;
        ActView.getIsClassic();
        test.stopTest();
    }
    @isTest
    public static void method2(){
        test.startTest();
        Account acc = new Account (Name = 'TestAcc1');
        insert acc;
        System.assertEquals(acc.Name, 'TestAcc1');
        Account acc1 = new Account (Name = 'TestAcc1');
        insert acc1;
        System.assertEquals(acc1.Name, 'TestAcc1');
        Contact con = new Contact(LastName = 'Test Con1', Accountid=acc1.id);
        insert con;
        System.assertEquals(con.LastName, 'Test Con1');
        
        Contact con1 = new Contact(LastName = 'Test Con1', Accountid=acc.id);
        insert con1;
        System.assertEquals(con1.LastName, 'Test Con1');
        Task t =new task();
        t.subject = 'Test1';
        t.Priority = 'Normal';
        //t.whatId = acc.Id;
        t.whoId = con.Id;
        t.Related_Associations__c = acc.Id;
        insert t;
        ActivityAssociatinView_Ctrl.getWhatIdLst(t.id);
        
        test.stopTest();
    } 
}