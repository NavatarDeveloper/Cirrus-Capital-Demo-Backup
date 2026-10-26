@isTest
public class Test_HoverDetailPopupCtrl {
     @isTest
     public static void method1() {
         Account acc=new Account();
         acc.Name = 'abc';
         acc.billingcity ='Noida';
         acc.billingstreet ='A42';
         acc.billingstate ='Alabama';
         acc.billingpostalcode = '123123';
         acc.billingcountry = 'United States';
         acc.AnnualRevenue = 1234;
         insert acc;
         test.startTest();
             requestMock fakeResponse = new requestMock();
             Test.setMock(HttpCalloutMock.class, fakeResponse);
             HoverDetailPopupCtrl.json(acc.id);
         test.stopTest();
     }
}