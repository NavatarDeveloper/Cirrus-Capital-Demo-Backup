/************************************************************************************
** Module Name : ActivityAssociationLightning
** Description : This class is used for retrieving page layout based on record type.
** Class: MultipleAssociationPopupCtrl
** Organization : Navatar Group
** Revision History:-
** Version Date(YYYY-MM-DD)          Author                  
** 1.0     2018-04-04             Rohit Bisht   
************************************************************************************/
public without sharing class MultipleAssociationPopupCtrl {
    @AuraEnabled public boolean isStnTask{get;set;}
    @AuraEnabled public Task taskInfo{get;set;}
    @AuraEnabled public String recTypeId{get;set;}
    @AuraEnabled public String recTypename{get;set;}
    
    /*****************************************************************************************************
* @Name         :   getTaskInfo
* @Description  :   Method to get whether the task is standard/multi tagged/new.
* @Parameter    :   recId - Id of task record.
*****************************************************************************************************/
    @AuraEnabled
    public static MultipleAssociationPopupCtrl getTaskInfo(String recId)
    {
        try{
            MultipleAssociationPopupCtrl obj = new MultipleAssociationPopupCtrl();
            obj.isStnTask = true;
            string strQuery ='';
            if(recId != ''){
                strQuery = 'select id, Subject, Related_Associations__c FROM Task WHERE id =: recId';
                if(Schema.getGlobalDescribe().get('task').getDescribe().fields.getMap().keySet().contains('RecordTypeId') || 
                   Schema.getGlobalDescribe().get('task').getDescribe().fields.getMap().keySet().contains('recordtypeid')){
                       strQuery = 'select id, Subject, recordtypeid, recordtype.name, Related_Associations__c FROM Task WHERE id =: recId';
                   }
                Task relatedAsso = database.query(String.escapeSingleQuotes(strQuery));
                if(relatedAsso.Related_Associations__c != null){
                    obj.isStnTask = false;
                }
                if(Schema.getGlobalDescribe().get('task').getDescribe().fields.getMap().keySet().contains('RecordTypeId') || 
                   Schema.getGlobalDescribe().get('task').getDescribe().fields.getMap().keySet().contains('recordtypeid')){
                       String tempRecordTypeId = String.valueOf(relatedAsso.get('recordtypeid'));
                       if(tempRecordTypeId == null){
                           obj.recTypeId = '012000000000000AAA';
                           obj.recTypename = 'Master';
                       }else{
                           obj.recTypeId = String.valueOf(relatedAsso.get('recordtypeid'));
                           obj.recTypename = String.valueOf(relatedAsso.getsobject('recordtype').get('name'));
                       }
                   }
                else{
                    obj.recTypeId = '012000000000000AAA';
                    obj.recTypename = 'Master';
                }
                obj.taskInfo = relatedAsso;
            }
            else{
                Task relatedAsso = new Task();
                obj.isStnTask = false;
                obj.taskInfo = relatedAsso;
            }   
            return obj;
        }catch(Exception ex){
            throw new AuraHandledException(ex.getMessage());
        }
    }
    
    /*****************************************************************************************************
* @Name         :   getPageLayout
* @Description  :   Method to prepare page layout for task record.
* @Parameter    :   recordTypeId - record type Id of task record.
*                   recordId - Id of task record.
*****************************************************************************************************/
    @AuraEnabled
    public static finalWrapper getPageLayout(String recordTypeId , String recordId, boolean isRecordTypeChanged)
    {  
        boolean isDescriptionFieldReadOrEditAccess = false;
        boolean isDescriptionFieldRequiredAccess = false;
        String commentFieldLabelName;
        String layoutResponse;
        Task taskObj = new Task();
        boolean isShareEnable = false;
        boolean isReminderSetupEnable = false;
        String temprecordTypeName ='';
        list<string> lstDate = new list<String>();
        list<string> lstDateTime = new list<String>();
        Map<String, String> depenVSctrlMap = new Map<String, String>();
        Map<String, list<String>> fieldVsPicklistValueMap = new Map<String, list<String>>();
        Map<String,List<String>> cntrlVsdepenPicklistValue = new Map<String, list<String>>();
        list<String> listOfFields = new list<String>();
        try{
            if(recordId == '' || isRecordTypeChanged == true){
                Schema.DescribeSObjectResult sobjectResult = Schema.getGlobalDescribe().get('task').getDescribe();
                List<Schema.RecordTypeInfo> recordTypeInfo = sobjectResult.getRecordTypeInfos();
                for(Schema.RecordTypeInfo info : recordTypeInfo){
                    if(info.getRecordTypeId() == recordTypeId){
                        temprecordTypeName = info.getName();
                    }
                }
            }
            
            string endpointurl ='/services/data/v41.0/sobjects/Task/describe/layouts/'+recordTypeId;
            layoutResponse = CommonUtility.getDescribeResponse(endpointurl);
            CommonUtility.pageLayoutWrapper layout = (CommonUtility.pageLayoutWrapper)System.JSON.deserialize(layoutResponse ,  CommonUtility.pageLayoutWrapper.class);
            CommonUtility.cls_editLayoutSections[] editLayoutSection = layout.editLayoutSections;
            for(Integer i=0; i< editLayoutSection.size(); i++){
                for(CommonUtility.cls_layoutRows layRows : editLayoutSection[i].layoutRows){
                    for(CommonUtility.cls_layoutItems layItems : layRows.layoutItems){
                        for(CommonUtility.cls_tasklayoutComponents layComp : layItems.layoutComponents){
                            if(layComp.value != null){
                                listOfFields.add(layComp.value);
                            }
                            if(layComp.value == 'Description'){
                                isDescriptionFieldReadOrEditAccess = layItems.editableForNew;
                                isDescriptionFieldRequiredAccess = layItems.required;
                                commentFieldLabelName = layItems.label; 
                            }
                            
                            if(layComp.details != null && layComp.details.dependentPicklist != false){
                                depenVSctrlMap.put(layComp.value, layComp.details.controllerName);
                            }
                            if(layComp.value != null && layComp.details.type == 'date'){
                                lstDate.add(layComp.value);
                            }
                            if(layComp.value != null && layComp.details.type == 'datetime'){
                                lstDateTime.add(layComp.value);
                            }
                            if(layComp.details != null && (layComp.details.type == 'picklist' || layComp.details.type == 'multipicklist' || layComp.details.type == 'combobox')){
                                for(CommonUtility.cls_picklistValues pickValues: layComp.details.picklistValues){
                                    if(fieldVsPicklistValueMap.containsKey(layComp.value)){
                                        List<String> tempList = fieldVsPicklistValueMap.get(layComp.value);
                                        tempList.add(pickValues.value);
                                        fieldVsPicklistValueMap.put(layComp.value, tempList);
                                    }
                                    else{
                                        fieldVsPicklistValueMap.put(layComp.value, new list<String>{pickValues.value});
                                    }
                                }
                                
                            }
                        }
                    }
                    
                }
            }
            
            for(String depentFieldName : depenVSctrlMap.keySet()){
                List<String> dependentFieldValues = fieldVsPicklistValueMap.get(depentFieldName);
                List<String> cntrlngFieldValues = fieldVsPicklistValueMap.get(depenVSctrlMap.get(depentFieldName));
                Map<String,List<String>> tempMap = new Map<String, list<String>>();
                tempMap = DependentPicklistHelper.getDependentOptionsImpl('Task',depenVSctrlMap.get(depentFieldName),depentFieldName,dependentFieldValues,cntrlngFieldValues);
                cntrlVsdepenPicklistValue.putAll(tempMap);
            }
            // To check for login user TaskRelation is enable or not 
            if (Schema.getGlobalDescribe().containsKey('TaskRelation'))
            {
                isShareEnable = true;
            }
            
            // To check for login user reminder setup is enable or not 
            if(Schema.getGlobalDescribe().get('User').getDescribe().fields.getMap().keySet().contains('userpreferencesactivityreminderspopup')){   
                isReminderSetupEnable = true;
                listOfFields.add('ReminderDateTime');
            }
            Map <String,String> conIdVSNameMap = new Map<String,String>();
            List <String> finalList = new List<String>();
            List <Id> allConIds = new List<Id>();
            if(recordId != ''){
                String fieldNames = String.join(listOfFields, ',');
                if(!fieldNames.contains('Related_Associations__c')){
                    fieldNames+= ', Related_Associations__c';
                }
                String strQuery ='Select id, '+fieldNames+', Who.Name, What.Name from task where id=\''+recordId+'\''; 
                taskObj = Database.query(strQuery);
                Set<String> accessibleContactSet = new Set<String>();
                if(strQuery.containsIgnoreCase('description') && taskObj.description != null)
                {
                    if(taskObj.description.split('--------------------------------------------------------------------------------').size() > 1){
                        taskObj.description = taskObj.description.split('--------------------------------------------------------------------------------')[1];
                    }
                    else{
                        if( String.isNotBlank(taskObj.description) && taskObj.description.endsWith('---------------------------------------') )
                        {
                            taskObj.description = '';
                        }
                    }
                    taskObj.description = taskObj.description.trim();
                }
                if(taskObj.Whoid != null){
                    conIdVSNameMap.put(taskObj.Whoid,taskObj.Who.name);  
                    finalList.add(taskObj.Whoid+'¤'+taskObj.Who.name);
                    allConIds.add(taskObj.Whoid);
                    if(Schema.getGlobalDescribe().containsKey('TaskRelation'))
                    {
                        List<sObject> lstTaskRelationData = Database.query('Select id, relation.Name, relationId From TaskRelation Where TaskId = : recordId AND isWhat = False');
                        List<String> tempList = new List<String>();
                        for(sobject str : lstTaskRelationData)
                        {
                            if(taskObj.whoId != string.valueof(str.get('relationId')))
                            {
                                allConIds.add(string.valueof(str.get('relationId')));
                                finalList.add(string.valueof(str.get('relationId'))+'¤'+String.valueOf(str.getsobject('relation').get('Name')));
                                conIdVSNameMap.put(string.valueof(str.get('relationId')),String.valueOf(str.getsobject('relation').get('Name')));
                            }
                        }
                        
                        for(UserRecordAccess ura : [SELECT  RecordId, HasReadAccess 
                                                    FROM    Userrecordaccess
                                                    WHERE   recordId =: conIdVSNameMap.keySet()
                                                    AND     userId = :UserInfo.getUserId()]){
                                                        if(ura.HasReadAccess){
                                                            accessibleContactSet.add(ura.recordId);
                                                        }
                                                    }
                    }
                    for(integer i=(finalList.size()-1);i>=0;i--){
                        if(!accessibleContactSet.contains(finalList[i].split('¤')[0])){
                            finalList.remove(i);
                        }
                    }
                }
            }
            
            datetime myDateTime = datetime.now();
            string mydtstring = mydatetime.format();
            Datetime dt = DateTime.parse(mydtstring);
            integer minutesleft = dt.minute();
            integer minutesadded;
            minutesadded = 60 - minutesleft;
            DateTime newDateTime = dt.addMinutes(minutesadded);
            
            finalWrapper fw = new finalWrapper();
            fw.fieldAPIList = listOfFields;
            fw.editLayoutSections = editLayoutSection;
            fw.depenVScntrl = depenVSctrlMap;
            fw.allPicklistValues = fieldVsPicklistValueMap;
            fw.allDependentPicklistValues = cntrlVsdepenPicklistValue;
            fw.recordTypeName = temprecordTypeName;
            fw.isShareEnabled = isShareEnable;
            fw.isReminderSetupEnable = isReminderSetupEnable;
            fw.editTaskDetails = taskObj;
            fw.RelConIdsNames = finalList;
            fw.avlblids = allConIds;
            fw.isDescriptionFieldReadOrEditAccess = isDescriptionFieldReadOrEditAccess;
            fw.isDescriptionFieldRequiredAccess = isDescriptionFieldRequiredAccess;
            fw.commentFieldLabelName = commentFieldLabelName;
            fw.currentDate = System.Today();
            fw.currentDateTime = newDateTime;
            fw.listdate=lstDate;
            fw.listdatetime=lstDateTime;
            return fw;
        }
        catch(Exception ex){
            throw new AuraHandledException(ex.getMessage()+ex.getStackTraceString());
        }
        
    } 
    
    /*****************************************************************************************************
* @Name         :   saveActivity
* @Description  :   Method to save activity.
* @Parameter    :   taskObj - task object to be insert/updated.
*                   relConIds - list of related contact Ids to be deleted.
*****************************************************************************************************/
    @AuraEnabled
    public static task saveActivity (task taskObj, List<String> relConIds, String saveType) {
        Savepoint svPoint = Database.setSavepoint();
        Boolean isShareActivity =false;
        try{
            if (Schema.getGlobalDescribe().containsKey('TaskRelation'))
            {
                isShareActivity = true;
            }
            
            if(Schema.sObjectType.task.isUpdateable() && Schema.sObjectType.task.isCreateable()){
                if (saveType.equalsIgnoreCase('upsert')) {
                    upsert taskObj;
                }else if (saveType.equalsIgnoreCase('insert')) {
                    taskObj.id = null;
                    insert taskObj;
                }
                //Bug no: 00028178, Fixed by Jonson. Fake updating the Task to execute the Task trigger for updating Last touch point field on contact at removing the Related Contacts.
                if(!saveType.equalsIgnoreCase('insert') && String.valueof(taskObj.Id) != '' && relConIds.size() > 0 && isShareActivity== true){
                    String taskId = taskObj.Id;
                    //Bug No:  00028221, Fixed by Jonson, handle the deletion if we remove all the contacts form the Popup. Use the ternary operator for taskobj.whoid.
                    delete Database.query('SELECT Id FROM TaskRelation WHERE RelationId IN:relConIds AND '+(taskObj.whoid != null ? 'RelationId !=\''+ taskObj.whoid+'\' AND' :'')+' TaskId =\''+taskObj.Id +'\'');
                }
            }else{
                throw new DMLException();
            }
            return taskObj;
        }
        catch(DMLException ex){
            Database.rollback(svPoint); 
            if(ex.getDmlFieldNames(0).size() > 0){
                throw new AuraHandledException(ex.getdmlMessage(0)+'¤'+ex.getDmlFieldNames(0));
            }else{
                throw new AuraHandledException(ex.getdmlMessage(0));
            }
        }
    }
    
    /*****************************************************************************************************
* @Name         :   saveTaskRelations
* @Description  :   Method to save task relations.
* @Parameter    :   taskId - task id.
*                   lstRelationId - list of related contact Ids to be inserted.
*****************************************************************************************************/
    @AuraEnabled
    public static string saveTaskRelations (String taskId , list<Id> lstRelationId) {
        Savepoint svPoint = Database.setSavepoint();
        try{
            list<sObject> taskRelations = new list<sObject>();
            for(Integer i=1; i<lstRelationId.size(); i++)
            {
                sObject sObj = Schema.getGlobalDescribe().get('TaskRelation').newSObject() ;
                sObj.put('RelationId', lstRelationId[i]); 
                sObj.put('TaskId', taskId);
                taskRelations.add(sObj);
            }
            insert taskRelations;
            //Bug no: 00028178, Fixed by Jonson. Fake updating the Task to execute the Task trigger for updating Last touch point field on contact at creation.
            Task tk = new Task(id=taskId);
            upsert tk;
            return 'success';
        }
        catch(DMLException ex){
            Database.rollback(svPoint); 
            throw new AuraHandledException(ex.getdmlMessage(0));
        }
    }
    
    /*****************************************************************************************************
* @Name         :   getDefaultValues
* @Description  :   Method to get deafult values for the global action.
* @Parameter    :   actionName - Global action name.
*****************************************************************************************************/
    @AuraEnabled
    public static defaultValueWrapper getDefaultValues(string actionName, list<string> lstofApi){
        defaultValueWrapper defVlueWrap = new defaultValueWrapper();
        Map<String, Schema.SObjectField> fieldMap = new Map<String, Schema.SObjectField>();
        fieldMap = Schema.getGlobalDescribe().get('Task').getDescribe().fields.getMap();
        Task defaultValueMap = new Task();
        for(Schema.SObjectField sField : fieldMap.Values()) 
        {
            Schema.DescribeFieldResult dField = sField.getDescribe();                  
            Date mydate;
            DateTime dateTimeValue;
            String dateTimeInString = '';
            String dateInString = '';
            
            if( lstofApi.contains(dField.getname()) )
            {
                String strType = String.valueof(dField.getType());
                try
                {   
                    if(dfield.getName() != 'IsReminderSet'){
                        if( String.IsBlank(dfield.getDefaultValueFormula()) && !String.IsBlank(String.valueOf(dfield.getDefaultValue())) &&  
                           (strType == 'STRING' || strType == 'URL' || strType == 'EMAIL' || strType == 'PICKLIST' || strType == 'TEXTAREA' || strType == 'COMBOBOX') )
                        {
                            defaultValueMap.put(dfield.getName(), String.valueOf(dfield.getDefaultValue()).removeStart('"').removeStart('\'').removeEnd('"').removeEnd('\'') );
                        }
                        if(!String.IsBlank(dfield.getDefaultValueFormula()) && (strType == 'STRING' || strType == 'URL' || strType == 'EMAIL' || strType == 'PICKLIST' || strType == 'TEXTAREA' || strType == 'COMBOBOX') )
                        {
                            defaultValueMap.put(dfield.getName(), dfield.getDefaultValueFormula().removeStart('"').removeStart('\'').removeEnd('"').removeEnd('\'') );
                        } 
                        else if(!String.IsBlank(dfield.getDefaultValueFormula()) && (strType == 'INTEGER') )
                        {  
                            defaultValueMap.put(dfield.getName(), Integer.valueof(dfield.getDefaultValueFormula() ));
                        }
                        else if(!String.IsBlank(dfield.getDefaultValueFormula()) && (strType == 'DOUBLE') )
                        {  
                            defaultValueMap.put(dfield.getName(), DOUBLE.valueof(dfield.getDefaultValueFormula() ));
                        }
                        else if(!String.IsBlank(String.valueOf(dfield.getDefaultValue())) && (strType == 'BOOLEAN') )
                        {  
                            defaultValueMap.put(dfield.getName(), Boolean.valueof(dfield.getDefaultValue()));
                        }
                        else if(!String.IsBlank(dfield.getDefaultValueFormula()) && (strType == 'CURRENCY' || strType == 'PERCENT') )
                        {                      
                            defaultValueMap.put(dfield.getName(), Decimal.valueOf(dfield.getDefaultValueFormula() ));
                        }   
                        if(!String.IsBlank(dfield.getDefaultValueFormula()) && strType == 'PHONE')
                        {
                            defaultValueMap.put(dfield.getName(), String.valueOf(dfield.getDefaultValueFormula().remove('"').remove('\'')) );
                        }                 
                        else if(!String.IsBlank(dfield.getDefaultValueFormula()) && strType == 'DATE')
                        {                                           
                            dateInString = dfield.getDefaultValueFormula();                          
                            dateInString = dateInString.toLowerCase();
                            String tempDateVal = dateInString.replace('today()', '').replace('now()', '').replaceAll( '\\s+', '');
                            if(dateInString.startsWith('(')){
                                dateInString = dateInString.substring(1,dateInString.length()-1);
                                tempDateVal = tempDateVal.substring(1,tempDateVal.length()-1);
                            }
                            mydate = Date.Valueof(dateInString.replace('today()', ''+System.Today()+'').replace('now()', ''+System.now()+''));
                            if(tempDateVal != null && tempDateVal !=''){
                                mydate= mydate.addDays(integer.valueof(tempDateVal));
                            }
                            defaultValueMap.put(dfield.getName(), mydate);
                        }
                        else if(!String.IsBlank(dfield.getDefaultValueFormula()) && strType == 'DATETIME')
                        {    
                            dateInString = dfield.getDefaultValueFormula();                            
                            dateInString = dateInString.toLowerCase();
                            string tempDateVal = dateInString.replace('today()', '').replace('now()', '').replaceAll( '\\s+', '');
                            dateInString = dateInString.replace('today()', ''+System.Today()+'').replace('now()', ''+System.now()+'');
                            if(dateInString.startsWith('(')){
                                dateInString = dateInString.substring(1,dateInString.length()-1);
                                tempDateVal = tempDateVal.substring(1,tempDateVal.length()-1);
                            }
                            dateTimeValue = DateTime.valueOfGMT(dateInString.replace('today()', ''+System.Today()+'').replace('now()', ''+System.now()+''));
                            if(tempDateVal != null && tempDateVal !=''){
                                dateTimeValue = dateTimeValue.addDays(integer.valueof(tempDateVal));
                            }
                            string mydtstring = dateTimeValue.format(); 
                            Datetime dt = DateTime.parse(mydtstring);
                            defaultValueMap.put(dfield.getName(), dt);
                        } 
                    }
                    
                }
                catch(Exception ex){
                    throw new AuraHandledException(ex.getMessage());
                }
            }
        }
        string Endpoint= '/services/data/v41.0/quickActions/'+actionName+'/defaultValues';
        string responce =  CommonUtility.getDescribeResponse(Endpoint);
        Map<String,Object> responsemap = (Map<String,Object>)JSON.deserializeUntyped(responce);
        defVlueWrap.taskDefaultValues = defaultValueMap;
        defVlueWrap.globalActionDefaultValues = responsemap;
        return defVlueWrap;
    }
    
    /*****************************************************************************************************
* @Name         :   checkEditAccess
* @Description  :   Method to check if user has edit access on selected record
* @Param        :   recordId: id of record to check access
*****************************************************************************************************/ 
    @AuraEnabled
    public static boolean checkEditAccess(Id recordId){
        boolean hasEditAccess = [SELECT HasEditAccess, HasDeleteAccess, recordId 
                                 FROM    UserRecordAccess 
                                 WHERE   userID = :userInfo.getUserId() 
                                 AND     recordId = :recordId].HasEditAccess;
        return hasEditAccess;
    }
    
    // Wrappper Class
    public class finalWrapper{
        @AuraEnabled public List<CommonUtility.cls_editLayoutSections> editLayoutSections;
        @AuraEnabled public Map<String, String> depenVScntrl;
        @AuraEnabled public List<String> fieldAPIList ;
        @AuraEnabled public Map<String, list<String>> allPicklistValues;
        @AuraEnabled public Map<String, list<String>> allDependentPicklistValues;    
        @AuraEnabled public String recordTypeName;
        @AuraEnabled public boolean isShareEnabled;
        @AuraEnabled public boolean isReminderSetupEnable;
        @AuraEnabled public date currentDate;  
        @AuraEnabled public DateTime currentDateTime; 
        @AuraEnabled public Task editTaskDetails;  
        @AuraEnabled public List <String> RelConIdsNames;
        @AuraEnabled public Boolean isDescriptionFieldReadOrEditAccess;
        @AuraEnabled public Boolean isDescriptionFieldRequiredAccess;
        @AuraEnabled public String commentFieldLabelName;
        @AuraEnabled public List<Id> avlblids;
        @AuraEnabled public List<String> listdate;
        @AuraEnabled public List<String> listdatetime;
    }
    
    // Wrappper Class
    public class defaultValueWrapper{
        @AuraEnabled public Task taskDefaultValues;
        @AuraEnabled public Map<String,Object>  globalActionDefaultValues;    
    }
    
    @AuraEnabled
    public static DateTime getReminderDateTime(String updatedReminderDatetime){
        DateTime dateTimeValue;
        dateTimeValue = DateTime.valueOf(updatedReminderDatetime);
        return dateTimeValue;
    }
    
}