/************************************************************************************
** Module Name : ActivityAssociationLightning
** Description : This class is used for retrieving page layout based on record type.
** Class: MultipleAssociationEventPopupCtrl
** Organization : Navatar Group
** Revision History:-
** Version Date(YYYY-MM-DD)          Author
** 1.0     2018-04-04             Rohit Bisht
************************************************************************************/
public without sharing class MultipleAssociationEventPopupCtrl {
    @AuraEnabled public boolean isStnTask{get;set;}
    @AuraEnabled public sObject taskInfo{get;set;}
    @AuraEnabled public String recTypeId{get;set;}
    @AuraEnabled public String recTypename{get;set;}
    
    /*****************************************************************************************************
* @Name         :   getTaskInfo
* @Description  :   Method to get whether the task is standard/multi tagged/new.
* @Parameter    :   recId - Id of task record.
*****************************************************************************************************/
    @AuraEnabled
    public static MultipleAssociationEventPopupCtrl getTaskInfo(String recId)
    {
        try{
            MultipleAssociationEventPopupCtrl obj = new MultipleAssociationEventPopupCtrl();
            obj.isStnTask = true;
            string sobjectName;
            string strQuery ='';
            if(recId != ''){
                sobjectName = Id.valueOf(recId).getSObjectType().getDescribe().getName();
                strQuery = 'select id, Subject,whoid, Related_Associations__c FROM ' +sobjectName+' WHERE id =: recId';
                if(Schema.getGlobalDescribe().get(sobjectName).getDescribe().fields.getMap().keySet().contains('RecordTypeId') ||
                   Schema.getGlobalDescribe().get(sobjectName).getDescribe().fields.getMap().keySet().contains('recordtypeid')){
                       strQuery = 'select id, Subject, recordtypeid,whoId, recordtype.name, Related_Associations__c FROM '+sobjectName+'  WHERE id =: recId';
                   }
                List<Sobject> relatedAsso = database.query(String.escapeSingleQuotes(strQuery));
                if(relatedAsso!=null && relatedAsso.size()>0 ){
                    if(relatedAsso[0].get('Related_Associations__c') != null){
                        obj.isStnTask = false;
                    }
                    if(Schema.getGlobalDescribe().get(sobjectName).getDescribe().fields.getMap().keySet().contains('RecordTypeId') ||
                       Schema.getGlobalDescribe().get(sobjectName).getDescribe().fields.getMap().keySet().contains('recordtypeid')){
                           String tempRecordTypeId = String.valueOf(relatedAsso[0].get('recordtypeid'));
                           if(tempRecordTypeId == null){
                               obj.recTypeId = '012000000000000AAA';
                               obj.recTypename = 'Master';
                           }else{
                               obj.recTypeId = String.valueOf(relatedAsso[0].get('recordtypeid'));
                               obj.recTypename = String.valueOf(relatedAsso[0].getsobject('recordtype').get('name'));
                           }
                       }
                    else{
                        obj.recTypeId = '012000000000000AAA';
                        obj.recTypename = 'Master';
                    }
                    obj.taskInfo = relatedAsso[0];
                }
                else{
                    sObject relatedAssoDummy = Schema.getGlobalDescribe().get(sobjectName).newSObject();
                    obj.isStnTask = false;
                    obj.taskInfo = relatedAssoDummy;
                }
            }
            else{
                sObject relatedAsso = Schema.getGlobalDescribe().get('Event').newSObject();
                obj.isStnTask = false;
                obj.taskInfo = relatedAsso;
            }
            return obj;
        }catch(Exception ex){
            throw new AuraHandledException(ex.getMessage() +'Stack'+ex.getStackTraceString());
        }
    }
    
    /*****************************************************************************************************
* @Name         :   getPageLayout
* @Description  :   Method to prepare page layout for task record.
* @Parameter    :   recordTypeId - record type Id of task record.
*					recordId - Id of task record.
*****************************************************************************************************/
    @AuraEnabled
    public static finalWrapper getPageLayout(String recordTypeId , String recordId, boolean isRecordTypeChanged,string saveType)
    {
        // specific to Follow-Up Event from Task Side by Shashank
        String sobjectName = saveType =='insert'?'Task':'Event';// recordId!=''?Id.valueOf(recordId).getSObjectType().getDescribe().getName():'';
        boolean isDescriptionFieldReadOrEditAccess = false;
        boolean isDescriptionFieldRequiredAccess = false;
        String commentFieldLabelName;
        String layoutResponse;
        Sobject taskObj = Schema.getGlobalDescribe().get(sobjectName).newSObject();
        boolean isShareEnable = false;
        boolean isAttendeePresent=false;
        boolean isReminderSetupEnable = false;
        String temprecordTypeName ='';
        list<string> lstDate = new list<String>();
        List<string> Attendees = new List<String>();
        list<string> lstDateTime = new list<String>();
        Map<String, String> depenVSctrlMap = new Map<String, String>();
        Map<String, list<String>> fieldVsPicklistValueMap = new Map<String, list<String>>();
        Map<String,List<String>> cntrlVsdepenPicklistValue = new Map<String, list<String>>();
        list<String> listOfFields = new list<String>();
        try{
            
            if(recordId == '' || isRecordTypeChanged == true){
                Schema.DescribeSObjectResult sobjectResult = Schema.getGlobalDescribe().get('Event').getDescribe();
                List<Schema.RecordTypeInfo> recordTypeInfo = sobjectResult.getRecordTypeInfos();
                if(recordTypeInfo!=null){
                    for(Schema.RecordTypeInfo info : recordTypeInfo){
                        if(recordTypeId!='' && info.getRecordTypeId() == recordTypeId){
                            temprecordTypeName = info.getName();
                        }
                    }
                }
                
            }
            
            string endpointurl ='/services/data/v49.0/sobjects/Event/describe/layouts/'+recordTypeId;
            layoutResponse = CommonUtility.getDescribeResponse(endpointurl);
            CommonUtility.pageLayoutWrapper layout = (CommonUtility.pageLayoutWrapper)System.JSON.deserialize(layoutResponse ,  CommonUtility.pageLayoutWrapper.class);
            CommonUtility.cls_editLayoutSections[] editLayoutSection = layout.editLayoutSections;
            List<string> lFields = getLayoutFields('Event','Event Layout');
            isAttendeePresent = lFields.contains('Attendees');
            for(Integer i=0; i< editLayoutSection.size(); i++){
                for(CommonUtility.cls_layoutRows layRows : editLayoutSection[i].layoutRows){
                    for(CommonUtility.cls_layoutItems layItems : layRows.layoutItems){
                        integer j =0;
                        while(j<layItems.layoutComponents.size()){
                            CommonUtility.cls_tasklayoutComponents layComp =  layItems.layoutComponents[j];
                            if(layComp.value =='IsRecurrence2'){
                                layItems.layoutComponents.remove(j);
                            }else{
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
                                j++;
                            }
                        }
                    }
                    
                }
            }	
            
            for(String depentFieldName : depenVSctrlMap.keySet()){
                List<String> dependentFieldValues = fieldVsPicklistValueMap.get(depentFieldName);
                List<String> cntrlngFieldValues = fieldVsPicklistValueMap.get(depenVSctrlMap.get(depentFieldName));
                Map<String,List<String>> tempMap = new Map<String, list<String>>();
                tempMap = DependentPicklistHelper.getDependentOptionsImpl('Event',depenVSctrlMap.get(depentFieldName),depentFieldName,dependentFieldValues,cntrlngFieldValues);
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
            Map <Id,String> finalList = new Map<Id,String>();
            List <Id> allConIds = new List<Id>();
            if(recordId != ''){
                String fieldNames = String.join(listOfFields, ',');
                // specific to Follow-Up Event from Task Side by Shashank
                if(saveType =='insert') fieldNames = 'OwnerId,WhoId,Subject,WhatId,Description';
                if(!fieldNames.contains('Related_Associations__c')){
                    fieldNames+= ', Related_Associations__c';
                }
                String strQuery ='Select id, '+fieldNames+', Who.Name, What.Name from '+sobjectName+ ' where id=\''+recordId+'\'';
                List<Sobject> Events = Database.query(strQuery);
                if(Events!=null && Events.size()>0){
                    taskObj =  Events[0];
                    
                    Set<String> accessibleContactSet = new Set<String>();
                    if(strQuery.containsIgnoreCase('Description') && taskObj.get('Description') != null)
                    {
                        string Description = (String)taskObj.get('Description');
                        if(Description.split('--------------------------------------------------------------------------------').size() > 1){
                            Description = Description.split('--------------------------------------------------------------------------------')[1];
                        }
                        else{
                            if( String.isNotBlank(Description) && Description.endsWith('---------------------------------------') )
                            {
                                Description ='';
                            }
                        }
                        taskObj.put('Description', Description.trim());
                    }
                    if(taskObj.get('Whoid') != null){
                        conIdVSNameMap.put((Id)taskObj.get('Whoid'),(String)taskObj.getSobject('Who').get('Name'));
                        finalList.put((Id)taskObj.get('Whoid'),(String)taskObj.get('Whoid')+'¤'+taskObj.getSobject('Who').get('Name'));
                        allConIds.add((Id)taskObj.get('Whoid'));
                        if(Schema.getGlobalDescribe().containsKey('TaskRelation'))
                        {
                            string relationField = 'EventRelation-EventId';
                            string eventFields = ',IsParent,isinvitee ';
                            String query;
                            if(isShareEnable == false){
                                query = 'Select id, relation.Name, relationId From '+relationField.split('-')[0] +' Where '+relationField.split('-')[1] +' = : recordId AND isWhat = False';
                            }else{
                                query = 'Select id, relation.Name, relationId '+ eventFields+' From '+relationField.split('-')[0]+' Where '+relationField.split('-')[1]+' = : recordId AND isWhat = False';
                            }
                            List<sObject> lstTaskRelationData = Database.query(query);
                            List<String> tempList = new List<String>();
                            for(sobject str : lstTaskRelationData)
                            {
                                if(taskObj.get('Whoid') != string.valueof(str.get('relationId')))
                                {
                                    if(isShareEnable == false){
                                        allConIds.add(string.valueof(str.get('relationId')));
                                        finalList.put((Id)str.get('relationId'),string.valueof(str.get('relationId'))+'¤'+String.valueOf(str.getsobject('relation').get('Name')));
                                        conIdVSNameMap.put(string.valueof(str.get('relationId')),String.valueOf(str.getsobject('relation').get('Name')));
                                    }else if(str.get('IsParent') == true){
                                        allConIds.add(string.valueof(str.get('relationId')));
                                        finalList.put((Id)str.get('relationId'),string.valueof(str.get('relationId'))+'¤'+String.valueOf(str.getsobject('relation').get('Name')));
                                        conIdVSNameMap.put(string.valueof(str.get('relationId')),String.valueOf(str.getsobject('relation').get('Name')));
                                    }
                                }
                                if(isShareEnable && str.get('IsInvitee') == true){
                                    Attendees.add((String)str.get('relationId'));
                                }
                            }
                            
                            for(UserRecordAccess ura : [SELECT 	RecordId, HasReadAccess
                                                        FROM	Userrecordaccess
                                                        WHERE 	recordId =: conIdVSNameMap.keySet()
                                                        AND		userId = :UserInfo.getUserId()]){
                                                            if(ura.HasReadAccess){
                                                                accessibleContactSet.add(ura.recordId);
                                                            }
                                                        }
                        }
                        for(id RelId : finalList.keySet()){
                            if(!accessibleContactSet.contains(RelId)){
                                finalList.remove(RelId);
                            }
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
            fw.RelConIdsNames = finalList.values();
            fw.Attendees = Attendees;
            fw.avlblids = allConIds;
            fw.isDescriptionFieldReadOrEditAccess = isDescriptionFieldReadOrEditAccess;
            fw.isDescriptionFieldRequiredAccess = isDescriptionFieldRequiredAccess;
            fw.commentFieldLabelName = commentFieldLabelName;
            fw.currentDate = System.Today();
            fw.currentDateTime = newDateTime;
            fw.listdate=lstDate;
            fw.listdatetime=lstDateTime;
            fw.isAttendeePresent =isAttendeePresent;
            fw.sobjectName = 'Event';
            return fw;
        }
        catch(Exception ex){
            system.debug(ex.getMessage()+ex.getStackTraceString());
            throw new AuraHandledException(ex.getMessage()+ex.getStackTraceString());
        }
        
    }
    
    /*****************************************************************************************************
* @Name         :   saveActivity
* @Description  :   Method to save activity.
* @Parameter    :   taskObj - task object to be insert/updated.
*					relConIds - list of related contact Ids to be deleted.
*****************************************************************************************************/
    @AuraEnabled
    public static Event saveActivity (Event taskObj, List<String> relConIds,String sobjectName, String saveType) {
        Savepoint svPoint = Database.setSavepoint();
        try{            
            
            if(Schema.getGlobalDescribe().get(sobjectName).getDescribe().isUpdateable() && 
               Schema.getGlobalDescribe().get(sobjectName).getDescribe().isCreateable()){
                   if (saveType.equalsIgnoreCase('upsert')) {
                       upsert taskObj;
                   }else if (saveType.equalsIgnoreCase('insert')) {
                       taskObj.id = null;
                       if (Schema.sObjectType.Event.isCreateable())  // Added by Anirudh to remove FLS Create security issue in AA v3.1 security report
                       	   insert taskObj;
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
*					lstRelationId - list of related contact Ids to be inserted.
*****************************************************************************************************/
    @AuraEnabled
    public static string saveTaskRelations (Event taskObj , list<Id> lstRelationId,List<String> Attendees,string sobjectName) {
        Savepoint svPoint = Database.setSavepoint();
        string relationObjField = sobjectName =='Event'?'EventRelation-EventId':'TaskRelation-TaskId';
        SObjectType sObjType = ((SObject) Type.forName(relationObjField).newInstance()).getSObjectType();     // Issue- to remove CRUD delete security issue from AA v3.1 security report                             
        list<Sobject> deleteTheseRelations = new List<Sobject>();
        try{
            Map<Id,Sobject> evtRelations = new Map<Id,Sobject>();
            boolean sharedActivity= false;
            if (Schema.getGlobalDescribe().containsKey('Taskrelation')){
                sharedActivity =true;
            }
            for(String attendee: Attendees){
                Sobject evt  = Schema.getGlobalDescribe().get(relationObjField.split('-')[0]).newSObject();
                if(attendee != taskObj.get('OwnerId')){
                    evt.put('EventId',taskObj.Id);
                    evt.put('RelationId',(Id)attendee);
                    if(sharedActivity){
                        evt.put('IsInvitee', true);
                        evt.put('isParent', false);
                    }
                    evtRelations.put((Id)attendee,evt);    
                }
            }
            if(sharedActivity){
                for(string conId:lstRelationId )
                {
                    if(evtRelations.containsKey(conId)){
                        Sobject evt = evtRelations.get(conId);
                        evt.put('isParent', true);
                        evtRelations.put(conId,evt);
                    }else{
                        Sobject evt = Schema.getGlobalDescribe().get(relationObjField.split('-')[0]).newSObject();
                        evt.put('EventId',taskObj.Id);
                        evt.put('RelationId',conId);
                        evt.put('IsInvitee', false);
                        evt.put('isParent', true);
                        evtRelations.put(conId,evt);
                    }
                }
            }
            string evtquery;
            if(sharedActivity){
                evtquery = 'SELECT Id,relationId FROM '+relationObjField.split('-')[0]+' WHERE iswhat=false and '+relationObjField.split('-')[1]+' =\''+taskObj.Id +'\'';
            }else{
                evtquery =  'SELECT Id,relationId FROM '+relationObjField.split('-')[0]+' WHERE  '+relationObjField.split('-')[1]+' =\''+taskObj.Id +'\'';
            }
            for(Sobject evt :database.query(evtquery)){
                if(evtRelations.containsKey((Id)evt.get('RelationId'))){
                    evtRelations.get((Id)evt.get('RelationId')).put('Id',evt.Id);
                }else if(evt.get('RelationId') != taskObj.get('WhoId') ){
                    deleteTheseRelations.add(evt);
                }
            }
            system.debug('evtRelations'+evtRelations);
            upsert evtRelations.values();
            if (sObjType.getDescribe().isDeletable())  // Issue- to remove CRUD delete security issue from AA v3.1 security report
            	delete deleteTheseRelations;
            //Bug no: 00028178, Fixed by Jonson. Fake updating the Task to execute the Task trigger for updating Last touch point field on contact at creation.
            
            upsert taskObj;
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
    public static defaultValueWrapper getDefaultValues(string actionName, list<string> lstofApi,String sobjectName){
        defaultValueWrapper defVlueWrap = new defaultValueWrapper();
        Map<String, Schema.SObjectField> fieldMap = new Map<String, Schema.SObjectField>();
        fieldMap = Schema.getGlobalDescribe().get(sobjectName).getDescribe().fields.getMap();
        Sobject defaultValueMap = Schema.getGlobalDescribe().get(sobjectName).newSObject();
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
    private static List<string> getLayoutFields( string objectName,string layout ) {
        string layoutName=String.format('{0}-{1}', new String[]{objectName, layout});
        List<Metadata.Metadata> layouts = Metadata.Operations.retrieve(Metadata.MetadataType.Layout, new List<String> {layoutName});
        //get only layput name
        List<string> fields=new List<string>();
        Metadata.Layout layoutMd = (Metadata.Layout)layouts.get(0);
        for (Metadata.LayoutSection section : layoutMd.layoutSections) {
            for (Metadata.LayoutColumn column : section.layoutColumns) {
                if (column.layoutItems != null) {
                    for (Metadata.LayoutItem item : column.layoutItems) {
                        fields.add(item.field);
                    }
                }
            }
        }
        return fields;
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
        @AuraEnabled public sObject editTaskDetails;
        @AuraEnabled public List <String> RelConIdsNames;
        @AuraEnabled public Boolean isDescriptionFieldReadOrEditAccess;
        @AuraEnabled public Boolean isDescriptionFieldRequiredAccess;
        @AuraEnabled public String commentFieldLabelName;
        @AuraEnabled public List<Id> avlblids;
        @AuraEnabled public List<String> listdate;
        @AuraEnabled public Boolean isAttendeePresent;
        @AuraEnabled public List<String> listdatetime;
        @AuraEnabled public List<String> Attendees;
        @AuraEnabled public String sobjectName;
    }
    
    // Wrappper Class
    public class defaultValueWrapper{
        @AuraEnabled public sObject taskDefaultValues;
        @AuraEnabled public Map<String,Object>  globalActionDefaultValues;
    }
    
    @AuraEnabled
    public static DateTime getReminderDateTime(String updatedReminderDatetime){
        DateTime dateTimeValue;
        dateTimeValue = DateTime.valueOf(updatedReminderDatetime);
        return dateTimeValue;
    }
}