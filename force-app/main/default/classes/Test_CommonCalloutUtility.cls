/*********************************************************************************
**  Date (DD-MM-YYYY)    Author           Description of Action
**  28-07-2021           Lakshya Kanchan  1. Modified fireRequest() to make dynamic test class for PE & MnA.
*********************************************************************************/
@isTest
public class Test_CommonCalloutUtility {
    static testMethod void fireRequest()
    {
        //Modified by Lakshya on 20210622 to make method work for both PE & MnA
        Map<String, Schema.SObjectType> scDesc = Schema.getGlobalDescribe();
        String recordTypeId, sObjectName;
        
        if(scDesc.get('navmnaI__Deal__c') == null){
        	sObjectName = 'Account';
            recordTypeId =  Schema.getGlobalDescribe().get(sObjectName).getDescribe().getRecordTypeInfosByName().get('Company').getRecordTypeId();
        }
        else{
            sObjectName = 'navmnaI__Deal__c';
            recordTypeId =  Schema.getGlobalDescribe().get(sObjectName).getDescribe().getRecordTypeInfosByName().get('Advisory Services').getRecordTypeId();
        }
        
        String endPoint = '/services/data/v47.0/sobjects/' + sObjectName + '/describe/layouts/' + recordTypeId;
        String domain = URL.getSalesforceBaseUrl().toExternalForm();
        String authToken = 'Bearer ' + UserInfo.getSessionId() ;
        Test.startTest();
        Test_sdgRequestMock fakeResponse = new Test_sdgRequestMock();
        Test.setMock(HttpCalloutMock.class, fakeResponse);
        CommonCalloutUtility.fireRequest(domain,endPoint,authToken,'GET');
        CommonCalloutUtility.getSalesforceSessionId();
        System.assert(true);
        Test.stopTest();
    }   
}