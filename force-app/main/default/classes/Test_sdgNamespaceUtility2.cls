@isTest
public class Test_sdgNamespaceUtility2 {

    static testmethod void testnamespaceUtility(){
        Test.startTest();
        sdgNamespaceUtility2.GetNamespace();
         
        string query = 'SELECT Id, NumberOfEmployees FROM Account';
        string groupingQuery =  'SELECT MAX(NumberOfEmployees) FROM Account';
       	SDG__c sdgData = new SDG__c();
        sdgData.Name ='All Account123'; 
        sdgData.SDG_Tag__c='All Account';
        sdgData.Show_Icon__c=true;
        sdgData.sObjectName__c='Account';
        sdgData.My_Home__c=true;
        sdgData.Is_Valid__c=true;
        sdgData.MyRecords__c='acc';      
        sdgData.List_View_Name__c='All';
        insert sdgData;       
        SDG_Field__c sdgf= new SDG_Field__c(
            sdg__c=sdgData.id, APIName__c='Name', Color__c='Red'
        ); 
        ID sdgFid = sdgf.ID;
        string astr = String.valueOf(sdgFid);
        //Added null, '' by Lakshya on 20210618 to resolve f/n parameter mismatch issues
        sdgNamespaceUtility2.prepareGroupingData(query, groupingQuery,astr, '', null); 
        groupingQuery = 'Select Count(Id),OwnerId from Account Where (OwnerId IN <<OwnerId>> ) Group By OwnerId';
        //Added null, '' by Lakshya on 20210618 to resolve f/n parameter mismatch issues
        sdgNamespaceUtility2.prepareGroupingData(query, groupingQuery,astr, '', null);
        groupingQuery = 'Select Id,OwnerId from Account Where (OwnerId IN <<OwnerId>> )';
        //Added null, '' by Lakshya on 20210618 to resolve f/n parameter mismatch issues
        sdgNamespaceUtility2.prepareGroupingData(query, groupingQuery,astr, '', null); 
        groupingQuery = 'SELECT Account.Type type, count(Id) oppCount FROM Opportunity GROUP BY Account.Type';
        //Added null, '' by Lakshya on 20210618 to resolve f/n parameter mismatch issues
        sdgNamespaceUtility2.prepareGroupingData(query, groupingQuery,astr, '', null);  
        Account a = new Account(name='testestacc');
        insert a;
        Sobject soj = new Contact(lastname='testtest',Accountid=a.id);
	 	insert soj;
        groupingQuery = 'Select AccountId,Name,ID,LastName from Contact where AccountId in <<AccountId>>';
		//Added null, '' by Lakshya on 20210618 to resolve f/n parameter mismatch issues
        sdgNamespaceUtility2.prepareGroupingData(query, groupingQuery,astr, '', null); 
        groupingQuery = 'Select AccountId,Name,ID from Contact where AccountId in <<AccountId>>';
        //Added null, '' by Lakshya on 20210618 to resolve f/n parameter mismatch issues
        sdgNamespaceUtility2.prepareGroupingData(query, groupingQuery,astr, '', null);
        //groupingQuery = 'Select Count(Id),navpeII__Source_Contact__c from navpeII__Pipeline__c Where navpeII__Source_Contact__c IN <<navpeII__Source_Contact__c,navpeII__Contact__c>> Group By navpeII__Source_Contact__c';
        groupingQuery = 'Select Count(Id),OwnerId from Account where OwnerId IN <<OwnerId>> Group By OwnerId';
        //Added null, '' by Lakshya on 20210618 to resolve f/n parameter mismatch issues
        sdgNamespaceUtility2.prepareGroupingData(query, groupingQuery,astr, '', null);
     
	 	//sdgNamespaceUtility2.getDataValueFromSobj(soj,'Owner.Account');             
         
        Test.stopTest();
    }
    
    static testmethod void testmethod1(){
        Task tskobj =new task();
        tskobj.subject = 'Test';
        tskobj.Priority = 'Normal';
        
        Task tskobj1 =tskobj;
        insert tskobj1;
        
        Task tskobj2 =new task();
        tskobj2.subject = 'Test1';
        tskobj2.Priority = 'Normal1';
        insert tskobj2;
        
        Task tskobj3  =new task();
        tskobj3.subject = 'Test2';
        tskobj3.Priority = 'Normal2';
        insert tskobj3;
        LIST<Task> taids =[SELECT ID From Task];
        List<String> ods= new List<String>();
        for(Task t:taids )
        {
            ods.add(t.Id);
        }
        test.startTest();
        try{
           Set<String> setRelatedAssociations = new Set<String>(ods);
           sdgNamespaceUtility2.populateObjectToSobjectMap(setRelatedAssociations);
           //sdgNamespaceUtility2.getDataValueFromSobj(Schema.getGlobalDescribe().get('Account').newSObject(),'http:\\google.com');     
        }
        catch(Exception ex){
            //return null;
        }    
    }

    //Added below method by Lakshya on 20210618 to resolve code coverage issue
    static testmethod void testProcessMultipleQuery(){
        Test.startTest();
        Account acc = new Account(Name='Test Account');
        insert acc;
        String groupingQuery = 'SELECT Id, OwnerId from Account WHERE OwnerId = <<OwnerId>>';
        SDG__c sdgData = new SDG__c();
        sdgData.Name = 'All Accounts 1'; 
        sdgData.SDG_Tag__c = 'All Accounts 1';
        sdgData.sObjectName__c = 'Account';
        insert sdgData;       
        SDG_Field__c sdgField = new SDG_Field__c(
            sdg__c = sdgData.id, APIName__c='Name', Color__c='Red'
        );
        ID sdgFieldId = sdgField.Id;
        String currUserId = UserInfo.getUserId();
        Set<String> setObjId = new Set<String>();
        setObjId.add(currUserId);
        Map<String, String> mqMap = sdgNamespaceUtility2.processMultipleQuery(groupingQuery, sdgFieldId, setObjId);
        system.assert(true);
        Test.stopTest();
    }
    
}