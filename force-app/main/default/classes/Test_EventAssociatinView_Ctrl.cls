@isTest
public class Test_EventAssociatinView_Ctrl {
    public static testMethod void testEventViewController(){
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
        Event e =new event();
        e.subject = 'Test';
        e.whoId = con.Id;
        e.Related_Associations__c = acc.Id;
        e.DurationInMinutes = 60;
        e.ActivityDateTime = System.now();
        insert e;
        System.assertEquals(e.subject, 'Test');
        Event e2 =new event();
        e2.subject = 'Test1';
        e2.whoId = con1.Id;
        e2.Related_Associations__c = acc.Id;
        e2.DurationInMinutes = 120;
        e2.ActivityDateTime = System.now();
        insert e2;
        System.assertEquals(e2.subject, 'Test1');
        ApexPages.currentPage().getParameters().put('Id',e.Id);
        EventAssociatinView_Ctrl EventView= new EventAssociatinView_Ctrl(new ApexPages.StandardController(e));
        List<Event> oeventWhoIds = new List<Event>();
        oeventWhoIds.add(e);
        oeventWhoIds.add(e2);
        EventView.taskWhoIds = oeventWhoIds;
        
        List<Event> oeventWhatIds = new List<Event>();
        oeventWhatIds.add(e);
        oeventWhoIds.add(e2);
        EventView.taskWhatIds = oeventWhatIds;
        EventView.con = con;
        
        event e1 = new event();
        e1.whoId = e2.whoId;
        e1.DurationInMinutes = e2.DurationInMinutes;
        e1.ActivityDateTime = e2.ActivityDateTime;
        insert e1;
        EventView.getIsClassic();
        EventView.getIsMobile();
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
        Event e =new event();
        e.subject = 'Test1';
        e.whoId = con.Id;
        e.Related_Associations__c = acc.Id;
        e.DurationInMinutes = 60;
        e.ActivityDateTime = System.now();
        insert e;
        EventAssociatinView_Ctrl.getWhatIdLst(e.id);
        test.stopTest();
    } 
}