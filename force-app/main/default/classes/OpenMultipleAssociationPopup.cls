/*********************************************************************************
** Project: ActivityAssociation Version 2.5
** Module Name : OpenMultipleAssociationPopup
** Start:        25-Nov-2019
** Description : Set the Recordtype accordingly
** Revision History:-
**  Date        Author        WO#   Description of Action
25-11-2019 	Jonson			Get the recordtype
*********************************************************************************/

public class OpenMultipleAssociationPopup {
    
    //Method to get activity action info based on Action name.
    @AuraEnabled
    public static qucikActionInfo getRecordType(string actionName,String targtObjNme){
        try{
            qucikActionInfo actionInfo = new qucikActionInfo();
            if(actionName != ''){
				 if(Schema.getGlobalDescribe().get(targtObjNme).getDescribe().isUpdateable()) { // Bug Fixed:00028141 by Anirudh Raturi in AA v3.0 on 13-02-2021
					String selectedRecordId ='012000000000000AAA';
					string Endpoint= '/services/data/v41.0/quickActions/'+actionName+'/describe';
					string responce =  CommonUtility.getDescribeResponse(Endpoint);
					Map<String,Object> responsemap = (Map<String,Object>)JSON.deserializeUntyped(responce);            
					if(responsemap.get('targetRecordTypeId') != null)
						actionInfo.recordType = String.valueOf(responsemap.get('targetRecordTypeId'));
					else
						actionInfo.recordType = '012000000000000AAA';
					actionInfo.targetObject = String.valueOf(responsemap.get('targetSobjectType'));
					actionInfo.label = Schema.getGlobalDescribe().get(actionInfo.targetObject).getDescribe().getLabel();  
				}
				else {
						actionInfo.targetObjectPermsn = false;
					}
            }
            return actionInfo;
           }
        catch(Exception ex){
            System.debug(ex);
            return null;            
        }
        
    }
    @AuraEnabled
    public static string getDefaultValues(string actionName){
        return NewRecordPopupCtrl.getDefaultValues(actionName);
    }
    //Wrapper class to store list of quick actions to be displayed on the page
    public class qucikActionInfo{
        //Store label of the quick action
        @AuraEnabled public String label;
        //Store record type id of the quick action
        @AuraEnabled public String recordType;
        //Store taget object of the quick action
        @AuraEnabled public String targetObject; 
		//Store permission of the  targetObject
        @AuraEnabled public boolean targetObjectPermsn;
    }
    
}