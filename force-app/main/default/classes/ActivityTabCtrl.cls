/*********************************************************************************
** @Module Name : ActivityAssociationLightning
** @Description : Controller for ActivityTab Component
** @Organization : Navatar Group
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author      	@Description             
** 1.0      2018-03-30             	Rohit Bisht   
1.0		2019-11-29             	Kumar Jonson   	Controller for Edge_Meeting_Comp Component, 
*********************************************************************************/
public class ActivityTabCtrl {
    
    // list of activities tabs details
    public static list<wrapperClass> wrpCls;
    
    //Return compify and comapct display type of lighting mode: created by Jonson
    @AuraEnabled
    public Static String getLayoutType(){
        string strLayoutType='';
        try{
            String actionResponse = CommonUtility.getDescribeResponse('/services/data/v46.0/ui-api/themes/active');
            if(actionResponse <> null && actionResponse <> ''){
                Map<String, Object> resMap = (Map<String, Object>)JSON.deserializeUntyped(actionResponse);
                strLayoutType =(String)resMap.get('density');
            }
        }
        catch(Exception e){
            system.debug(e.getMessage());
        }
        return strLayoutType;
    }
    
    /*****************************************************************************************************
* @Name         :   getLightningActions
* @Description  :   Method to prepare wrapper for Activities tabs
* @Parameter    :   recordId - Id of object for which activities tabs are to be displayed.
* 					sobjectname - object name
*****************************************************************************************************/
    
    @AuraEnabled
    public static list<wrapperClass> getLightningActions(String recordId, String sobjectname)
    {
        system.debug('recordId'+recordId);
        system.debug('sobjectname'+sobjectname);
        //Store Record Type id of record 
        Id recTypeId;
        
        //Store Layout Id 
        String  layoutId;
        
        //Store response of quick actions to be displayed on the page 
        String layoutResponse;
        
        //Store response of single quick action details 
        String actionResponse;
        
        //Store record type exist for task 
        Boolean isTaskRecType = false;
        if(Test.isRunningTest())
            isTaskRecType = true;     
        
        //Store record type exist for event 
        Boolean isEventRecType = false;
        if(Test.isRunningTest())
            isEventRecType = true;
        
        //Store task createable access
        Boolean isTaskCreate = true;
        //Store event createable access
        Boolean isEventCreate = true;
        
        //Store List of quick actions
        list <string> actionList = new list<string>();
        
        try{
            String taskLabel = commonutility.findObjectLabels()[1].split('¤')[0];
            String eventLabel = commonutility.findObjectLabels()[2].split('¤')[0];
            // find recordtype exist or not for current record
            string endpointurl ='/services/data/v41.0/sobjects/'+sobjectname+'/describe/layouts';
            if(Schema.getGlobalDescribe().get(sobjectname).getDescribe().fields.getMap().keySet().contains('RecordTypeId') || 
               Schema.getGlobalDescribe().get(sobjectname).getDescribe().fields.getMap().keySet().contains('recordtypeid')){
                   String strQuery = 'SELECT RecordtypeId FROM '+sobjectname+' WHERE Id = :recordId';
                   sObject sObjectRecord = Database.query(string.escapesinglequotes(strQuery));
                   recTypeId =  String.valueOf(sObjectRecord.get('RecordtypeId'));
               }
            // system.debug('endpointurl--'+endpointurl);
            layoutResponse = CommonUtility.getDescribeResponse(endpointurl);
            
            // find layout id
            CommonUtility.layoutWrapperClass sObjectrecordtypes = (CommonUtility.layoutWrapperClass)System.JSON.deserialize(layoutResponse ,  CommonUtility.layoutWrapperClass.class);
            for(integer j=0; j<sObjectrecordtypes.recordTypeMappings.size(); j++)
            {
                // set layout id according to record type id
                if(recTypeId == sObjectrecordtypes.recordTypeMappings[j].recordTypeId){
                    layoutId = sObjectrecordtypes.recordTypeMappings[j].layoutId;
                    break;
                }
                else{
                    if(sObjectrecordtypes.recordTypeMappings[j].master == true){
                        layoutId = sObjectrecordtypes.recordTypeMappings[j].layoutId;
                    }
                }                     
            } 
            
            //describe to call get quick actions and platform actions
            if(layoutId != null){
                string red ='';
                endpointurl ='/services/data/v41.0/tooling/sobjects/Layout/'+layoutId;
                actionResponse = CommonUtility.getDescribeResponse(endpointurl);
                CommonUtility.actionsWrapperClass act = (CommonUtility.actionsWrapperClass)System.JSON.deserialize(actionResponse ,  CommonUtility.actionsWrapperClass.class);
                
                //Check if platform actions is present
                if(act.Metadata.platformActionList != null){
                    CommonUtility.cls_platformActionListItems[] platactionlistItems = act.Metadata.platformActionList.platformActionListItems;
                    for(CommonUtility.cls_platformActionListItems actionItem:platactionlistItems){
                        if(actionItem.actionType == 'QuickAction'){
                            actionList.add(actionItem.actionName);
                        }
                    }
                }
                //Check if quick actions is present
                else{
                    if(act.Metadata.quickActionList != null){
                        CommonUtility.cls_quickActionListItems[] quickactnlstItems = act.Metadata.quickActionList.quickActionListItems;
                        for(CommonUtility.cls_quickActionListItems quickactionItem:quickactnlstItems){
                            actionList.add(quickactionItem.quickActionName);
                        }
                    }
                }
            }
            system.debug('actionList==='+actionList);
            //Quick action details
            if(actionlist != null){
                QuickAction.DescribeQuickActionResult[] results = QuickAction.describeQuickActions(actionlist);
                system.debug('Quick Action results=='+results);
                wrpCls = new list <wrapperClass> ();
                //Check if task recordtype exist
                if(Schema.getGlobalDescribe().get('Task').getDescribe().fields.getMap().keySet().contains('RecordTypeId') || 
                   Schema.getGlobalDescribe().get('Task').getDescribe().fields.getMap().keySet().contains('recordtypeid')){
                       isTaskRecType = true;
                   }
                //Check if event recordtype exist
                if(Schema.getGlobalDescribe().get('Event').getDescribe().fields.getMap().keySet().contains('RecordTypeId') || 
                   Schema.getGlobalDescribe().get('Event').getDescribe().fields.getMap().keySet().contains('recordtypeid')){
                       isEventRecType = true;
                   }
                
                
                //Check if user has task creating acces
                Schema.DescribeSObjectResult taskDescribe = Schema.getGlobalDescribe().get('task').getDescribe();
                if(taskDescribe.isCreateable() == false){
                    isTaskCreate = false;
                }
                
                //Check if user has event creating acces
                Schema.DescribeSObjectResult eventDescribe = Schema.getGlobalDescribe().get('event').getDescribe();
                if(eventDescribe.isCreateable() == false){
                    isEventCreate = false;
                }
                
                for (QuickAction.DescribeQuickActionResult res1 : results)
                {
                    wrapperClass returnwrapperClass = new  wrapperClass();
                    boolean isRecordTypeAvailable = false;
                    boolean isOnlyMaster;
                    String selectedRecordId ='012000000000000AAA';
                    Schema.DescribeSObjectResult describeResult;
                    if((res1.getTargetSobjectType() == 'Task' && isTaskRecType == true && res1.getTargetRecordTypeId() == null)
                       || (res1.getTargetSobjectType() == 'Event' && isEventRecType == true && res1.getTargetRecordTypeId() == null)){
                           if(res1.getTargetSobjectType() == 'Task'){
                               describeResult = Schema.SObjectType.Task;
                           }else if(res1.getTargetSobjectType() == 'Event'){
                               describeResult = Schema.SObjectType.Event;
                           }
                           Map<Id,Schema.RecordTypeInfo> rtMapById = describeResult.getRecordTypeInfosById();
                           for(Schema.RecordTypeInfo rtinfo : rtMapById.values()){
                               if(rtinfo.getName() != 'master' && rtinfo.isAvailable()){
                                   isRecordTypeAvailable = true;
                               }else if(rtinfo.getName() == 'master'){
                                   isOnlyMaster = true;
                               }
                           }
                           if(isRecordTypeAvailable ){
                               isOnlyMaster = false;
                           }
                       }
                    
                    if((res1.getTargetSobjectType() == 'Task' && isTaskRecType == true && res1.getTargetRecordTypeId() != null)
                       || (res1.getTargetSobjectType() == 'Event' && isEventRecType == true && res1.getTargetRecordTypeId() != null)){
                           if(res1.getTargetSobjectType() == 'Task'){
                               describeResult = Schema.SObjectType.Task;
                           }else if(res1.getTargetSobjectType() == 'Event'){
                               describeResult = Schema.SObjectType.Event;
                           }
                           Map<Id,Schema.RecordTypeInfo> rtMapById = describeResult.getRecordTypeInfosById();
                           Schema.RecordTypeInfo rtById =  rtMapById.get(res1.getTargetRecordTypeId());
                           selectedRecordId = res1.getTargetRecordTypeId();
                           if(rtById.isAvailable()){
                               isOnlyMaster = true;
                           }else{
                               isOnlyMaster = false;
                           }
                       }
                    
                    
                    if((res1.getTargetSobjectType() == 'Task' && ((isTaskRecType == true && selectedRecordId != null && isOnlyMaster == true) || isTaskRecType == false) && isTaskCreate == true) || 
                       (res1.getTargetSobjectType() == 'Event' && ((isEventRecType == true && selectedRecordId != null && isOnlyMaster == true) || isEventRecType == false) && isEventCreate == true)){
                           returnwrapperClass.label = res1.getLabel();
                           returnwrapperClass.recordType = selectedRecordId; 
                           returnwrapperClass.targetObject = res1.getTargetSobjectType();
                           returnwrapperClass.name = res1.getName();
                           returnwrapperClass.taskLabel = taskLabel;
                           returnwrapperClass.eventLabel = eventLabel;
                           wrpCls.add(returnwrapperClass);
                       }
                }
            }
            return wrpCls;
        }catch(Exception ex){
            system.debug('ex'+ex.getMessage()+'m'+ex.getStackTraceString());
            throw new AuraHandledException(ex.getMessage());
        }
    }
    @AuraEnabled
    public static string getDefaultValues(string actionName){
    return NewRecordPopupCtrl.getDefaultValues(actionName);
    }
    //Wrapper class to store list of quick actions to be displayed on the page
    public class wrapperClass{
        //Store label of the quick action
        @AuraEnabled public String label;
        //Store record type id of the quick action
        @AuraEnabled public String recordType;
        //Store taget object of the quick action
        @AuraEnabled public String targetObject;
        //Store action name of the quick action
        @AuraEnabled public String name;
        @AuraEnabled public String taskLabel;
        @AuraEnabled public String eventLabel;
        //Store Lightining display mode
        @AuraEnabled public String displaytype;		//created for bug no: 00028030 AA 2.5 fixed by Jonson
    }
}