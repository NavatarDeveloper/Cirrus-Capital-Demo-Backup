/*********************************************************************************
** @Module Name : ActivityAssociationLightning
** @Description : Controller for ActivityTimeline Component
** @Organization : Navatar Group
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author
** 1.0     2018-03-30             Akash Punera
*********************************************************************************/
public Without Sharing class ActivityTimelineCtrl{

    //Set of task id to be removed from task query this will also be used to set recordtype for task
    static Set<id> setTaskIdToSkip = new Set<id>();

    //Set of task id queried from task object for related association fields
    static Set<id> setQueriedTasks = new Set<id>();

    //Set of event id to get record type from event query
    static Set<id> setEventIdForRt = new Set<id>();

    //Map object name to associated record type set
    static Map<String,Set<id>> mapObjectToRecordTypeId = new Map<String,Set<id>>();

    //Check if record type exist for task object
    static Boolean taskHasRecordType = Schema.getGlobalDescribe().get('task').getDescribe().fields.getMap().keySet().contains('recordtypeid');

    //Check if record type exist for event object
    static Boolean eventHasRecordType = Schema.getGlobalDescribe().get('event').getDescribe().fields.getMap().keySet().contains('recordtypeid');

    //Check account and contact access
    static Boolean hasAccountAccess = Schema.sObjectType.Account.isAccessible();
    static Boolean hasContactAccess = Schema.sObjectType.Contact.isAccessible();

    //Check field level access on task and event
    static Boolean hasTaskContactAccess = Schema.sObjectType.Task.fields.WhoId.isAccessible();
    static Boolean hasTaskAccountAccess = Schema.sObjectType.Task.fields.WhatId.isAccessible();
    static Boolean hasEventContactAccess = Schema.sObjectType.Event.fields.WhoId.isAccessible();
    static Boolean hasEventAccountAccess = Schema.sObjectType.Event.fields.WhatId.isAccessible();
    static Boolean hasTaskDueDateAccess = Schema.sObjectType.Task.fields.ActivityDate.isAccessible();


    //Query Fields for emailMessage object with @ as identifier to check start of field name
    static String emailQueryFields = ' id,CreatedById,CreatedBy.name,CreatedDate,HasAttachment,LastModifiedById,LastModifiedBy.name,LastModifiedDate,TextBody,ToAddress,RelatedTo.name ';

    //START Changes for adding list email to layout

    //Query Fields for ListEmail object with @ as identifier to check start of field name
    static String listEmailQueryFields = ' id,CreatedById,CreatedBy.name,CreatedDate,HasAttachment,LastModifiedById,LastModifiedBy.name,LastModifiedDate,TextBody ';

    //Set to store listEmail fields from ListEmail compact layout
    static Set<String> listEmailFieldsFromLayout = new Set<String>();

    //END Changes for adding list email to layout

    //Set to store email fields from Email compact layout
    static Set<String> emailFieldsFromLayout = new Set<String>();

    //Set of email record ids to query and add to wrapper
    static Set<Id> emailRecordIdToQuery = new Set<Id>();

    //Object id for curent open record
    static Id currentRecordId;

    //Get schema information to be passed to method returning object name
    Static Map<String, Schema.SObjectType> gd = Schema.getGlobalDescribe();

    //Check if shared activity is enabled
    static Boolean isShareActivityEnabled = gd.containsKey('TaskRelation');

    //Check if EmailMessage is present
    static Boolean isEnhancedEmailEnabled = gd.containsKey('EmailMessage');

    //Map Task id to set of related contacts
    static Map<String,Set<string>> mapActivityIdToSetContacts = new Map<String,Set<string>>();

    //Map object id to object name map to store related association name for id
    static Map<Id,sobject> mapObjectIdToSobj = new Map<Id,sObject>();

    //Variable to store prefix ids to avoid describe calls for same object
    Static Map<String,string> mapPrefixToObjectName = new Map<String,String>();

    //Variable to store object name to related ids from related associations field
    Static Map<String,set<Id>> mapObjectNameToSetId = new Map<String,set<Id>>();

    //check if object is accessible (Used to show or hide related to records from timeline header)
    Static Map<String, Boolean> mapObjectToAccess = new map<String, Boolean>();

    //Query to get email, task and event access for user profile
    Static Profile userProfile = [SELECT Id, PermissionsEmailSingle, PermissionsEmailMass, PermissionsEditTask, PermissionsEditEvent
                                  FROM  Profile
                                  WHERE id =:UserInfo.getProfileId()];

    //Get labels of task, event and activity
    Static List<String> objectLabels = findObjectLabels();

    Static map<String,Set<String>> mapRtToActionButtonList = new map<String,Set<String>>();
    /*****************************************************************************************************
* @Name         :   getActivityList
* @Description  :   Method to prepare wrapper for Activities to be displayed on Activity Timeline
* @Parameter    :   objectId - Id of object for which activities are to be displayed.
*****************************************************************************************************/
    @auraEnabled
    public static List<ActivityWrapper> getActivityList(Id objectId, String recordId, string openActivitiesToLoad, string pastActivitiesToLoad,List<String> listRecordId, string whereQueryString, string whereQueryStringTask, string filterRange, string whereQueryStringEvent){

        String userId = String.valueOf(UserInfo.getUserId());
        Date todaysDate = system.today();
        set<String> existingIdSet = new Set<String>();
        if(String.isBlank(whereQueryStringTask)){
            whereQueryStringTask = '';
        }
        if(String.isBlank(whereQueryString)){
            whereQueryString = '';
        }

        Integer openActivityLimit = Integer.valueOf(openActivitiesToLoad);
        Integer pastActivityLimit = Integer.valueOf(pastActivitiesToLoad);
        //AA v2.3 Spring 19 Fix
        if(listRecordId != null && listRecordId.size() > 0 && !String.isBlank(listRecordId[0])){
            existingIdSet.addAll(listRecordId);
        }

        //Set currentRecordId
        currentRecordId = objectId;

        //Get name of object based on sObjectId
        string sObjName = objectId.getSObjectType().getDescribe().getName();

        //Store dynamic query to get related activities
        string activityQuery;

        //Store dynamic query to get related activities based on related Associations field
        string activityQueryRelAss;

        //Store dynamic query to get related activities for event based on related Associations field
        string activityQueryRelAssEvt;

        //string to store Inner Query Fields to get from Open activity and activity history with @ as identifier to check start of field name
        String innerQueryFields = 'id,ActivityDate,CreatedById,CreatedBy.name,CreatedDate,LastModifiedById,LastModifiedBy.name,isHighPriority,LastModifiedDate,OwnerId,Owner.Name,Priority,Related_associations__c,Status,Subject,whatId,what.Name';

        //string to store Fields to be queried from Task object
        String taskQueryFields = innerQueryFields+',Description,whoId,who.Name,TaskSubtype';

        //string to store Fields to be queried from Event object
        String eventQueryFields = 'id,ActivityDate,CreatedById,CreatedBy.name,CreatedDate,LastModifiedById,LastModifiedBy.name,LastModifiedDate,OwnerId,Owner.Name,Related_associations__c,Subject,whatId,what.Name,Description,whoId,who.Name,EventSubtype,StartDateTime,EndDateTime';

        //Conditionally add primarywhoid or whoid to query
        innerQueryFields = innerQueryFields+(isShareActivityEnabled?',PrimaryWhoId,PrimaryWho.Name':',whoId,who.Name');

        //Get set of all task fields
        Set<String> taskFields = Schema.SObjectType.Task.fields.getMap().keySet();

        //Get set of all event fields
        Set<String> eventFields = Schema.SObjectType.Task.fields.getMap().keySet();

        //Get set of all OpenActivity fields
        Set<String> openActivityFields = Schema.SObjectType.OpenActivity.fields.getMap().keySet();

        //Get set of all ActivityHistory fields
        Set<String> activityHistoryFields = Schema.SObjectType.ActivityHistory.fields.getMap().keySet();

        //Map of object name (Event, Task, EmailMessage, ListEmail)  to their layout fields
        Map<String,Set<String>> mapObjectToLayoutFields = CommonUtility.getFieldSetForAllRecordTypes();

        //Create a set of all Event and task fields
        set<string> completeSetFields = new Set<String>();

        //Variable to check if task is closed
        Boolean isClosed;

        //List of wrapper to be returned
        List<ActivityWrapper> listActivityWrapper = new List<ActivityWrapper>();

        //List of sObject to store list returned by dynamic query for all related activities of related object
        List<sObject> sobjActivityList;

        //List of sObject to store related tasks returned based on Related Associations field on task
        List<sObject> sobjRelatedActivityList = new List<Sobject>();

        //handle any unexpected error and show on activity timeline
        try{
            Date compareToDate;
            if(!filterRange.containsIgnoreCase('all')){
                compareToDate = system.today().addDays(Integer.valueOf(filterRange));
            }
            if(mapObjectToLayoutFields != null){

                //Check If fields are returned in compact layout for Task
                if(mapObjectToLayoutFields.containsKey('Task') && mapObjectToLayoutFields.get('Task').size() > 0){
                    completeSetFields = mapObjectToLayoutFields.get('Task');
                }
                //Check If fields are returned in compact layout for Event
                if(mapObjectToLayoutFields.containsKey('Event') && mapObjectToLayoutFields.get('Event').size() > 0){
                    completeSetFields = (mapObjectToLayoutFields.get('Event'));
                }
                //Check If fields are returned in compact layout for EmailMessage
                if(mapObjectToLayoutFields.containsKey('EmailMessage') && mapObjectToLayoutFields.get('EmailMessage').size() > 0){

                    //Set fields for Email from email layout
                    emailFieldsFromLayout.addAll(mapObjectToLayoutFields.get('EmailMessage'));
                }

                //START changes for list email
                //Check If fields are returned in compact layout for ListEmail
                if(mapObjectToLayoutFields.containsKey('ListEmail') && mapObjectToLayoutFields.get('ListEmail').size() > 0){
                    //Set fields for Email from email layout
                    listEmailFieldsFromLayout.addAll(mapObjectToLayoutFields.get('ListEmail'));
                }
                //END changes for list email
            }

            //Get all fields from compact layout for all record type and add to list above
            for(String fieldName : completeSetFields){

                //Check if field is already present and remove StartDateTime, IsAllDayEvent, isReminderSet, ActivitySubtype as these are added to query below and are required even if not in layout
                if(!innerQueryFields.containsIgnoreCase(','+fieldName) && !innerQueryFields.containsIgnoreCase(fieldName+',')  && !fieldName.equalsIgnoreCase('StartDateTime') &&
                   !fieldName.equalsIgnoreCase('IsAllDayEvent')         && !fieldName.equalsIgnoreCase('ActivitySubtype') &&
                   !fieldName.equalsIgnoreCase('AlternateDetailId') && !fieldName.equalsIgnoreCase('isReminderSet') && (openActivityFields.contains(fieldName.toLowerCase()) || activityHistoryFields.contains(fieldName.toLowerCase()))){
                       innerQueryFields = ' '+fieldName+',' + innerQueryFields;
                   }
                //Check if field are also present on Task and remove isClosed, recordTypeId as these are added to query below and are required even if not in compact layout
                if(!taskQueryFields.containsIgnoreCase(','+fieldName) && !taskQueryFields.containsIgnoreCase(fieldName+',')   && taskFields.contains(fieldName.toLowerCase()) &&
                   !fieldName.equalsIgnoreCase('isClosed')          && !fieldName.equalsIgnoreCase('recordTypeId') && !fieldName.equalsIgnoreCase('isReminderSet')){
                       taskQueryFields = ' '+fieldName+',' + taskQueryFields;
                   }

                //Check if field are also present on Event and remove isClosed, recordTypeId as these are added to query below and are required even if not in compact layout
                if(!eventQueryFields.containsIgnoreCase(','+fieldName) && !eventQueryFields.containsIgnoreCase(fieldName+',')   && eventFields.contains(fieldName.toLowerCase()) &&
                   !fieldName.equalsIgnoreCase('isClosed')          && !fieldName.equalsIgnoreCase('recordTypeId') && !fieldName.equalsIgnoreCase('isReminderSet') && !fieldName.equalsIgnoreCase('StartDateTime') && !fieldName.equalsIgnoreCase('EndDateTime')){
                       eventQueryFields = ' '+fieldName+',' + eventQueryFields;
                   }

            }

            listActivityWrapper.addAll(prepareWrapper(getSobjectList('OpenActivity', innerQueryFields, recordId, sObjName, existingIdSet, openActivityLimit*2, whereQueryString, compareToDate), 'OpenActivity'));
            listActivityWrapper.addAll(prepareWrapper(getSobjectList('Activityhistory', innerQueryFields, recordId, sObjName, existingIdSet, pastActivityLimit*2, whereQueryString, compareToDate), 'Activityhistory'));

            //Get tasks based on Related associations field (recordid check added to avoid quering unnecessary records)
            //for open activity to avoid removing show more button in case of recurring activities
            integer openActivityLimitQuery = (openActivityLimit*2);
            activityQueryRelAss = 'SELECT '+taskQueryFields+', isClosed ,isReminderSet'+ (taskHasRecordType?', recordTypeId, recordtype.name ':'')+' From Task WHERE Id NOT IN:setTaskIdToSkip AND Related_Associations__c LIKE \'%'+string.valueof(objectId)+'%\' AND ((RecurrenceActivityId != NULL AND ActivityDate != NULL) OR RecurrenceActivityId = NULL) '+((string.isBlank(whereQueryStringTask) || whereQueryStringTask.equalsIgnoreCase('notask'))?'':(' AND (' + whereQueryStringTask+')'))+(String.isBlank(recordId)?' ':' AND id =:recordId ')+' AND id NOT IN : existingIdSet AND isClosed = false Order by ActivityDate NULLS LAST, CreatedDate, subject LIMIT '+(whereQueryStringTask.equalsIgnoreCase('notask')?'0':':openActivityLimitQuery');
            //Query related Activities (Task) removing records which are already returned as a part of activity history / Open activity
            sobjRelatedActivityList = database.query(activityQueryRelAss);
            integer pastActivityLimitQuery = pastActivityLimit*2;
            //for activity history
            activityQueryRelAss = 'SELECT '+taskQueryFields+', isClosed ,isReminderSet'+ (taskHasRecordType?', recordTypeId, recordtype.name ':'')+' From Task WHERE Id NOT IN:setTaskIdToSkip AND Related_Associations__c LIKE \'%'+string.valueof(objectId)+'%\' AND ((RecurrenceActivityId != NULL AND ActivityDate != NULL) OR RecurrenceActivityId = NULL) '+((string.isBlank(whereQueryStringTask) || whereQueryStringTask.equalsIgnoreCase('notask'))?'':(' AND (' + whereQueryStringTask+')'))+(String.isBlank(recordId)?' ':' AND id =:recordId ')+' AND id NOT IN : existingIdSet AND isClosed = true Order by ActivityDate DESC NULLS LAST, CreatedDate DESC, subject ASC LIMIT '+(whereQueryStringTask.equalsIgnoreCase('notask')?'0':':pastActivityLimitQuery');
            //Query related Activities (Task) removing records which are already returned as a part of activity history / Open activity
            sobjRelatedActivityList.addAll(database.query(activityQueryRelAss));


            //Add tasks to related list based on related associations field
            if(sobjRelatedActivityList.size() > 0){
                listActivityWrapper.addAll(prepareWrapperFromTask(sobjRelatedActivityList));
            }

            DateTime myDateTime = system.now();
            sobjRelatedActivityList.clear();
            activityQueryRelAss = 'SELECT '+eventQueryFields+' ,isReminderSet'+ (eventHasRecordType?', recordTypeId, recordtype.name ':'')+' From Event WHERE Id NOT IN:setTaskIdToSkip AND Related_Associations__c LIKE \'%'+string.valueof(objectId)+'%\' AND ((RecurrenceActivityId != NULL AND ActivityDate != NULL) OR RecurrenceActivityId = NULL) '+((string.isBlank(whereQueryStringEvent) || whereQueryStringEvent.equalsIgnoreCase('noevent'))?'':(' AND (' + whereQueryStringEvent+')'))+(String.isBlank(recordId)?' ':' AND id =:recordId ')+' AND id NOT IN : existingIdSet AND activityDatetime >:myDateTime Order by ActivityDate NULLS LAST, CreatedDate, subject LIMIT '+(whereQueryStringEvent.equalsIgnoreCase('noevent')?'0':':openActivityLimitQuery');
            sobjRelatedActivityList = database.query(activityQueryRelAss);
            activityQueryRelAss =    'SELECT '+eventQueryFields+' ,isReminderSet'+ (eventHasRecordType?', recordTypeId, recordtype.name ':'')+' From Event WHERE Id NOT IN:setTaskIdToSkip AND Related_Associations__c LIKE \'%'+string.valueof(objectId)+'%\' AND ((RecurrenceActivityId != NULL AND ActivityDate != NULL) OR RecurrenceActivityId = NULL) '+((string.isBlank(whereQueryStringEvent) || whereQueryStringEvent.equalsIgnoreCase('noevent'))?'':(' AND (' + whereQueryStringEvent+')'))+(String.isBlank(recordId)?' ':' AND id =:recordId ')+' AND id NOT IN : existingIdSet AND activityDatetime <:myDateTime Order by ActivityDate DESC NULLS LAST, CreatedDate DESC, subject ASC LIMIT '+(whereQueryStringEvent.equalsIgnoreCase('noevent')?'0':':pastActivityLimitQuery');
            sobjRelatedActivityList.addAll(database.query(activityQueryRelAss));

            //Add tasks to related list based on related associations field
            if(sobjRelatedActivityList.size() > 0){
                listActivityWrapper.addAll(prepareWrapperFromEvent(sobjRelatedActivityList));
            }

            //Prepare map of Task id to Associated contacts in case sharedactivity is enabled
            if(isShareActivityEnabled){
                prepareActivityToRelatedContactMap(setQueriedTasks, setTaskIdToSkip);
            }

            //Populate recordTypeId,Email object on Wrapper records
            listActivityWrapper = updateWrapper(listActivityWrapper); 

            List<ActivityWrapper> pastActList = new List<ActivityWrapper>();
            List<ActivityWrapper> openActList = new List<ActivityWrapper>();
            for(ActivityWrapper aw : listActivityWrapper){
                Datetime activityDate =aw.activityDate;
                if(aw.isPastActivity){

                    if (aw.activityDate > system.now()) {
                        if (aw.objActHistory != null) {
                            activityDate = aw.objActHistory.lastModifiedDate;
                        }else if (aw.objTask != null) {
                            activityDate = aw.objTask.lastModifiedDate;
                        }else if (aw.objEvent != null) {
                            activityDate = aw.objEvent.lastModifiedDate;
                        }
                    }


                    if (activityDate != null) {
                        aw.groupingUniqueKey  = activityDate.year()+''+((activityDate.Month() < 10)? ('0'+activityDate.Month()) : (''+activityDate.Month()));
                    }
                    //Added by shashank for bug # 00029460 by shashank
                    else if(aw.CreatedDate!=null){
                        aw.groupingUniqueKey  = aw.createdDate.year()+''+((aw.createdDate.Month() < 10)? ('0'+aw.createdDate.Month()) : (''+aw.createdDate.Month()));
                    }
                    pastActList.add(aw);
                }else{
                    if (activityDate != null) {
                        aw.groupingUniqueKey  = activityDate.year()+''+((activityDate.Month() < 10)? ('0'+activityDate.Month()) : (''+activityDate.Month()));
                    }
                    else if(aw.CreatedDate!=null){
                        aw.groupingUniqueKey  = aw.createdDate.year()+''+((aw.createdDate.Month() < 10)? ('0'+aw.createdDate.Month()) : (''+aw.createdDate.Month()));
                    }
                    openActList.add(aw);
                }


            }
            // Sort past and open activities using compare to interface
            pastActList.sort();
            openActList.sort();

            //Clear list and add sorted data
            listActivityWrapper.clear();

            //open activity limit
            Integer forLimit = (openActList.size()>openActivityLimit?openActivityLimit:openActList.size());

            for(integer i=openActList.size()-forLimit; i<openActList.size(); i++){
                listActivityWrapper.add(openActList[i]);
            }
            //closed activity limit
            forLimit = (pastActList.size()>pastActivityLimit?pastActivityLimit:pastActList.size());
            for(integer i=0; i<forLimit; i++){
                listActivityWrapper.add(pastActList[i]);
            }

            return listActivityWrapper;
        }catch(Exception ex){
            system.debug('error'+ex.getMessage()+'\nstack'+ex.getStackTraceString());
            throw new AuraHandledException(ex.getMessage());
        }
    }

    /*****************************************************************************************************
* @Name         :   getSobjectList
* @Description  :   Method to return list of related open/past activities
* @Parameter    :   returnRecordType    - type of record to query (openactivity/activityhistory)
*                   innerQueryFields    - fields to be queried in inner query
*                   recordId            - available only in case of create a task with multiple association
*                   queryLimit          - number of records to be queried in inner query
*                   sObjName            - name of sobject based on currentRecordId
*****************************************************************************************************/
    public static List<Sobject> getSobjectList(String returnRecordType, String innerQueryFields, String recordId, String sObjName, Set<String> existingIdSet, integer recordsToQuery, String whereQueryString, Date compareToDate) {
        string activityQuery;
        Date todaysDate = system.today();
        String userId = String.valueOf(UserInfo.getUserId());
        //Prepare dynamic query based on returnRecordType if record type is not null (in case of add a single record created from create new task with multiple association)
        if(returnRecordType == 'OpenActivity'){
            activityQuery = 'SELECT id, (SELECT '+innerQueryFields+', StartDateTime, IsAllDayEvent, isReminderSet, ActivitySubtype  From openActivities WHERE '+(String.isBlank(recordId)?'':' id =:recordId AND')+' id NOT IN : existingIdSet '+(string.isBlank(whereQueryString)?'':(' AND (' + whereQueryString+') '))+'  Order by startdatetime NULLS LAST, activitydate NULLS LAST, CreatedDate NULLS LAST, subject LIMIT :recordsToQuery) FROM '+sObjName+' WHERE id=:currentRecordId';
        }else if(returnRecordType == 'Activityhistory'){
            activityQuery = 'SELECT id, (SELECT  '+innerQueryFields+', StartDateTime, IsAllDayEvent, isReminderSet, ActivitySubtype,'+ (isEnhancedEmailEnabled?' AlternateDetailId, AlternateDetail.subject, ':'') +' Owner.Email From ActivityHistories WHERE'+(String.isBlank(recordId)?'':' id =:recordId AND')+' id NOT IN : existingIdSet '+ (isEnhancedEmailEnabled?' AND  AlternateDetailId NOT IN : existingIdSet ':'') +(string.isBlank(whereQueryString)?'':(' AND (' + whereQueryString+') '))+' Order by startdatetime desc NULLS LAST, activitydate DESC NULLS LAST, CreatedDate DESC NULLS LAST, subject ASC LIMIT :recordsToQuery ) FROM '+sObjName+' WHERE id=:currentRecordId ';
        }

        //Query data from database based on dynamic query created in activityQuery
        return database.query(activityQuery);
    }

    /*****************************************************************************************************
* @Name         :   updateWrapper
* @Description  :   Method to update wrapper list with values not available in open history and open activity objects like add RecordTypeId (if record type is created for event or task object)
* @Parameter    :   listActivityWrapper - list of wrapper to be displayed on timeline.  
*****************************************************************************************************/
    public static List<ActivityWrapper> updateWrapper(List<ActivityWrapper> listActivityWrapper){

        //Map to store Record id to record type id mapping
        Map<String,String> mapIdToRecordTypeId = new Map<String,String>();
        Map<String,String> mapIdToRecordTypeName = new Map<String,String>();

        //Map to store Record id to description mapping only for task and events, email description will still come from objEmail
        Map<String,String> mapIdToDescription = new Map<String,String>();

        //Map to store Record id to recurrence options for task (IsRecurrence and RecurrenceRegeneratedType)
        Map<String,String> mapIdToRecurrenceOptions = new Map<String,String>();

        //Map to store Record id and boolean value to remove recurring elements from timeline
        Set<String> setIdToRemoveFromList = new Set<String>();

        //Set of recurring task
        Set<String> recurringTaskSet = new Set<String>();

        //Set of archived tasks
        Set<String> archivedActivitySet = new Set<String>();

        String queryString = 'SELECT id, activityDate, description, recurrenceActivityId, IsRecurrence, isArchived, toLabel(RecurrenceRegeneratedType) '+(taskHasRecordType?',recordTypeId , recordType.name ':'')+' FROM Task WHERE id IN: setTaskIdToSkip ALL ROWS';

        //Query task with record type if recordtype is available on task
        for(sObject obj : Database.query(queryString)){
            if(taskHasRecordType){
                mapIdToRecordTypeId.put(String.valueOf(obj.get('id')),String.valueOf(obj.get('RecordTypeId')));
                if(obj.getSobject('RecordType') != null){
                    mapIdToRecordTypeName.put(String.valueOf(obj.get('id')),String.valueOf(obj.getSobject('RecordType').get('name')));
                }
            }

            if(Boolean.valueOf(obj.get('isArchived'))){
                archivedActivitySet.add(String.valueOf(obj.get('id')));
            }
            mapIdToDescription.put(String.valueOf(obj.get('id')),String.valueOf(obj.get('description')));
            mapIdToRecurrenceOptions.put(String.valueOf(obj.get('id')),String.valueOf(obj.get('IsRecurrence'))+'¤'+String.valueOf(obj.get('RecurrenceRegeneratedType')));
            //To create a map to remove records from wrapper which are recurring
            if(!((obj.get('RecurrenceActivityId') != NULL && obj.get('ActivityDate') != NULL) || obj.get('RecurrenceActivityId') == NULL)){
                setIdToRemoveFromList.add(String.valueOf(obj.get('id')));
            }

            //TO show recurring icon
            if(obj.get('RecurrenceActivityId') != NULL){
                recurringTaskSet.add(String.valueOf(obj.get('id')));
            }
        }

        queryString = 'SELECT id, description, isArchived '+(eventHasRecordType?',recordTypeId, recordType.name ':'')+' FROM Event WHERE id IN: setEventIdForRt ALL ROWS';
        //Query event with record type if recordtype is available on event
        for(sObject obj : Database.query(queryString)){
            if(eventHasRecordType){
                mapIdToRecordTypeId.put(String.valueOf(obj.get('id')),String.valueOf(obj.get('RecordTypeId')));
                if(obj.getSobject('RecordType') != null){
                    mapIdToRecordTypeName.put(String.valueOf(obj.get('id')),String.valueOf(obj.getSobject('RecordType').get('name')));
                }
            }
            if(Boolean.valueOf(obj.get('isArchived'))){
                archivedActivitySet.add(String.valueOf(obj.get('id')));
            }
            mapIdToDescription.put(String.valueOf(obj.get('id')),String.valueOf(obj.get('description')));
        }


        //Populate objectittoobj map to be used for preparing header string
        mapObjectIdToSobj.putAll(CommonUtility.getSobjectRecords(mapObjectNameToSetId));

        //Index of element to be removed
        Integer index = 0;

        //Using set to remove items from index as we cannot modify a collection while it is being iterated.
        List<Integer> listOfIndexToBeRemoved = new List<Integer>();

        //get map recordtype to button list
        mapRtToActionButtonList = CommonUtility.createRecordTypeToButtonMap(userProfile.PermissionsEditTask, userProfile.PermissionsEditEvent);

        //to remove duplicate records for email and other multiple associated activities
        Set<String> setExistingId = new Set<String>();

        //Check email delete permission
        Boolean isEmailDeletable = false;
        if(isEnhancedEmailEnabled) {
            isEmailDeletable = Schema.describeSObjects(new list<string>{'emailmessage'})[0].isDeletable();
        }
        Boolean isListEmailDeletable = Schema.sObjectType.ListEmail.isdeletable();
        // check for list email delete for bug - 00027527 by Aditya on 16 Feb 2021 AA v3.0
        Boolean hasListEmailDeleteAccess = userProfile.PermissionsEmailSingle || userProfile.PermissionsEmailMass;
        //Iterate on complete list and add recordTypeId if present
        for(integer i=listActivityWrapper.size()-1; i>=0; i--){
            if(!String.isBlank(listActivityWrapper[i].recordId)){

                If(setIdToRemoveFromList.contains(listActivityWrapper[i].recordId) || setExistingId.contains(listActivityWrapper[i].recordId)){
                    listActivityWrapper.remove(i);
                }else{
                    If(archivedActivitySet.contains(listActivityWrapper[i].recordId)){
                        listActivityWrapper[i].isArchived = true;
                    }
                    If(mapIdToRecordTypeId.containsKey(listActivityWrapper[i].recordId)){
                        listActivityWrapper[i].recordTypeId = mapIdToRecordTypeId.get(listActivityWrapper[i].recordId);
                        listActivityWrapper[i].recordTypeName = mapIdToRecordTypeName.get(listActivityWrapper[i].recordId);
                    }
                    If(mapIdToDescription.containsKey(listActivityWrapper[i].recordId)){
                        listActivityWrapper[i].description = mapIdToDescription.get(listActivityWrapper[i].recordId);
                    }
                    If(mapIdToRecurrenceOptions.containsKey(listActivityWrapper[i].recordId)){
                        listActivityWrapper[i].IsRecurrence = mapIdToRecurrenceOptions.get(listActivityWrapper[i].recordId).split('¤')[0];
                        listActivityWrapper[i].RecurrenceRegeneratedType = mapIdToRecurrenceOptions.get(listActivityWrapper[i].recordId).split('¤')[1];
                    }

                    //Add recurring icon
                    if(recurringTaskSet.contains(listActivityWrapper[i].recordId)){
                        listActivityWrapper[i].statusIconList.add('utility:rotate');
                    }

                    //Add reminderIcon to list of Icon
                    if(listActivityWrapper[i].objOpenActivity != null && listActivityWrapper[i].objOpenActivity.IsReminderSet){
                        listActivityWrapper[i].statusIconList.add('utility:reminder');
                    }

                    //If no record type exist add default record type id for master record type
                    String recordTypeId = ((String.isBlank(listActivityWrapper[i].recordTypeId))?'012000000000000AAA':listActivityWrapper[i].recordTypeId);

                    //identify the record type to get from map (For call get task record type)
                    String activityType = ((listActivityWrapper[i].activityType.equalsIgnoreCase('call'))?('task'):listActivityWrapper[i].activityType);

                    if(activityType.equalsIgnoreCase('task') || activityType.equalsIgnoreCase('event')){
                        listActivityWrapper[i] = updateActionButtons(recordTypeId,activityType,listActivityWrapper[i]);
                        /*if(mapRtToActionButtonList.containsKey(recordTypeId+'¤'+activityType)){
listActivityWrapper[i].actionButtonList = new List<String> (mapRtToActionButtonList.get(recordTypeId+'¤'+activityType));
if(listActivityWrapper[i].actionButtonList.size() > 0 ){
listActivityWrapper[i].actionButtonList.add('Show More');
}
for(integer j = listActivityWrapper[i].actionButtonList.size()-1;j>=0;j--){
if(listActivityWrapper[i].isArchived && (listActivityWrapper[i].actionButtonList[j].containsIgnoreCase('edit') || listActivityWrapper[i].actionButtonList[j].containsIgnoreCase('FollowupTask') || listActivityWrapper[i].actionButtonList[j].containsIgnoreCase('Show More'))){
listActivityWrapper[i].actionButtonList.remove(j);
}
}
if(listActivityWrapper[i].actionButtonList.size()==0){
listActivityWrapper[i].actionButtonList = new List<String>{'No actions available'};
}
}else{
listActivityWrapper[i].actionButtonList = new List<String>{'No actions available'};
}*/
                    }else if(activityType.equalsIgnoreCase('email')){
                        if(isEmailDeletable)
                        {
                            listActivityWrapper[i].actionButtonList = new List<String> {'Delete'};
                                }else if(isEnhancedEmailEnabled){
                                    listActivityWrapper[i].actionButtonList = new List<String>{'No actions available'};
                                        }else {
                                            listActivityWrapper[i] = updateActionButtons(recordTypeId,'task',listActivityWrapper[i]);
                                            system.debug(listActivityWrapper[i].actionButtonList);
                                        }
                    }else{
                       if(isListEmailDeletable && hasListEmailDeleteAccess) // added check for bug - 00027527 by Aditya on 16 Feb 2021 AA v3.0
                        {
                            listActivityWrapper[i].actionButtonList = new List<String> {'Delete'};
                                }else{
                                    listActivityWrapper[i].actionButtonList = new List<String>{'No actions available'};
                                        }
                    }
                    setExistingId.add(listActivityWrapper[i].recordId);
                }

            }
        }

        listActivityWrapper = addEmailToWrapper(listActivityWrapper);

        //return list with modified record type id's
        return listActivityWrapper;
    }


    /*****************************************************************************************************
* @Name         :   addEmailToWrapper
* @Description  :   Method to add Email object to wrapper.
* @Parameter    :   listActivityWrapper - list of wrapper to be displayed on timeline.
*****************************************************************************************************/
    public static List<ActivityWrapper> addEmailToWrapper(List<ActivityWrapper> listActivityWrapper){

        //Check email delete permission
        Boolean isEmailDeletable = false;
        if(isEnhancedEmailEnabled) {
            isEmailDeletable = Schema.describeSObjects(new list<string>{'emailmessage'})[0].isDeletable();
        }
        //Iterate on all fields on Email compact layout and add to dynamic query
        for(String fieldName : emailFieldsFromLayout){

            if(!emailQueryFields.containsIgnoreCase(','+fieldName) && !emailQueryFields.containsIgnoreCase(fieldName+',')){
                emailQueryFields = ' '+fieldName+',' + emailQueryFields;
            }

        }

        //Iterate on all fields on ListEmail compact layout and add to dynamic query
        for(String fieldName : listEmailFieldsFromLayout){

            if(!listEmailQueryFields.containsIgnoreCase(','+fieldName) && !listEmailQueryFields.containsIgnoreCase(fieldName+',')){
                listEmailQueryFields = ' '+fieldName+',' + listEmailQueryFields;
            }

        }

        sobject tempEmail;
        //EmailMessage tempEmail;
        Map<id,ListEmail> mapEmailIdToListEmailObj = new Map<id,ListEmail>();

        Map<id,SObject> mapEmailIdToEmailObj = new Map<id,SObject>();

        //To get relation id and names of receipients of email
        String internalEmailQuery = ' (SELECT emailMessageId,relationId,relation.name,relationaddress,relationType FROM emailmessagerelations ORDER BY relationtype) ';

        //Query required Email Records
        if(isEnhancedEmailEnabled) {
            for(sObject emailObj : Database.query('SELECT '+emailQueryFields+','+internalEmailQuery+' FROM EmailMessage WHERE id IN: emailRecordIdToQuery')){
                tempEmail = gd.get('EmailMessage').newSobject();
                tempEmail = emailObj;
                mapEmailIdToEmailObj.put(tempEmail.Id,tempEmail);
            }
        }

        //Query required ListEmail Records
        for(ListEmail emailObj : Database.query('SELECT '+listEmailQueryFields+' FROM ListEmail WHERE id IN: emailRecordIdToQuery')){
            mapEmailIdToListEmailObj.put(emailObj.Id,emailObj);
        }


        //Iterate on complete list and add email object
        for(ActivityWrapper aw : listActivityWrapper){
            String recordTypeId = ((String.isBlank(aw.recordTypeId))?'012000000000000AAA':aw.recordTypeId);
            if(mapEmailIdToEmailObj.containsKey(aw.recordId) && mapEmailIdToEmailObj.get(aw.recordId)!= null){
                aw.objEmail = mapEmailIdToEmailObj.get(aw.recordId);
                aw.emailAccess = userProfile.PermissionsEmailSingle || userProfile.PermissionsEmailMass;
                if((Boolean)aw.objEmail.get('hasAttachment')){
                    aw.statusIconList.add('utility:attach');
                }
            }else if(mapEmailIdToListEmailObj.containsKey(aw.recordId) && mapEmailIdToListEmailObj.get(aw.recordId)!= null){
                aw.objListEmail = mapEmailIdToListEmailObj.get(aw.recordId);
                aw.emailAccess = userProfile.PermissionsEmailSingle || userProfile.PermissionsEmailMass;
                if(aw.objListEmail.hasAttachment){
                    aw.statusIconList.add('utility:attach');
                }
            }else if(aw.activityType.equalsIgnoreCase('email')){
                aw.activityType = 'email';
                aw.iconName = 'standard:email';
                if(isEmailDeletable)
                {
                    if(aw.objEmail == null){
                        if(mapRtToActionButtonList.containsKey(recordTypeId+'¤task')){
                            aw.actionButtonList = new List<String> (mapRtToActionButtonList.get(recordTypeId+'¤task'));
                            if(aw.actionButtonList.size() > 0 ){
                                aw.actionButtonList.add('Show More');
                            }
                            for(integer j = aw.actionButtonList.size()-1;j>=0;j--){
                                //added FollowupEvent check by shashank
                                if(aw.isArchived && (aw.actionButtonList[j].containsIgnoreCase('edit') /*|| aw.actionButtonList[j].containsIgnoreCase('FollowupTask')*/
                                                     || aw.actionButtonList[j].containsIgnoreCase('Show More')
                                                     /*  || aw.actionButtonList[j].containsIgnoreCase('FollowupEvent')*/
                                                     || aw.actionButtonList[j].containsIgnoreCase('Follow_Up_Event')
                                                     || aw.actionButtonList[j].containsIgnoreCase('Follow_Up_Task'))){
                                                         aw.actionButtonList.remove(j);
                                                     }
                            }
                            if(aw.actionButtonList.size()==0){
                                aw.actionButtonList = new List<String>{'No actions available'};
                                    }
                        }
                    }
                }else if (isEnhancedEmailEnabled) {
                    aw.actionButtonList = new List<String>{'No actions available'};
                        }else {
                            aw.actionButtonList = updateActionButtons(recordTypeId,'task',aw).actionButtonList;
                        }
            }
            aw = createHeaderItems(aw);
        }
        return listActivityWrapper;
    }


    /*****************************************************************************************************
* @Name         :   prepareWrapper
* @Description  :   Method to prepare wrapper for Activities to be displayed on Activity Timeline
* @Parameter    :   sObjectList - List of sobjects (i.e. list of ActivityHistory or OpenActivity).
*                   returnRecordType - Type of list to be returned (i.e. ActivityHistory or OpenActivities)
*****************************************************************************************************/
    Public static List<ActivityWrapper> prepareWrapper(List<sObject> sObjectList, String returnRecordType){
        //Store date to be diaplayed on Activity time line based on activity date
        String strDate;

        //Get date time format based on User locale
        String userDateTimeFormat = CommonUtility.getUserDateTimeFormat();

        //wrapper list to be displayed on component
        List<ActivityWrapper> listActivityWrapper = new List<ActivityWrapper>();

        for(SObject obj : sObjectList) {
            if(returnRecordType == 'OpenActivity'){

                //Get all openActivities associated with current record
                for(OpenActivity openAct : obj.getSObjects('OpenActivities')) {

                    //Create Wrapper object
                    ActivityWrapper objAw = new ActivityWrapper();

                    //Add highPriority icon to list of Icon
                    if(openAct.IsHighPriority){
                        objAw.statusIconList.add('utility:priority');
                    }

                    //Check if task is overdue
                    if(openAct.activityDate != null && openAct.activityDate < system.today() && hasTaskDueDateAccess){
                        objAw.isOverdue = true;
                    }

                    //Set CreatedDate for wrapper
                    objAw.createdDate = openAct.CreatedDate;

                    //Can have call in open activity if user manually changes status of call from completed to open state
                    if(openAct.ActivitySubtype == 'Task' || openAct.ActivitySubtype == 'Call' || openAct.ActivitySubtype == 'Email'){

                        //Set of ids not to be queried from task
                        setTaskIdToSkip.add(openAct.id);

                        if(openAct.ActivityDate != null ){
                            //Create a datetime instance to format as per desired user locale
                            DateTime dt = datetime.newInstance(openAct.ActivityDate.year(), openAct.ActivityDate.month(),openAct.ActivityDate.day());

                            //check Duedate access if not accessible set date as no due date
                            if(hasTaskDueDateAccess){
                                strDate = CommonUtility.getFormattedDate(dt,userDateTimeFormat,openAct.ActivitySubtype,false);
                            }else{
                                strDate = 'No due date';
                            }

                            //Set ActivityDate for wrapper
                            objAw.activityDate = dt;
                        }
                        //If Activty date is blank
                        else{
                            strDate = 'No due date';
                        }
                    }else if(openAct.ActivitySubtype == 'Event'){

                        //Set of ids not to be queried from Event
                        setTaskIdToSkip.add(openAct.id);
                        //Set of ids to get recordtype details
                        setEventIdForRt.add(openAct.id);
                        if(openAct.StartDateTime != null){
                            strDate = CommonUtility.getFormattedDate(openAct.StartDateTime,userDateTimeFormat,openAct.ActivitySubtype,openAct.IsAllDayEvent);

                            //Set ActivityDate for wrapper
                            objAw.activityDate = openAct.StartDateTime;

                        }else{
                            strDate = '';
                        }
                    }

                    objAw.objOpenActivity = openAct;
                    if(openAct != null && !String.isBlank(openAct.Related_Associations__c)){
                        populateObjectToSobjectMap(openAct.Related_Associations__c);
                    }
                    objAw.recordId = openAct.id;
                    objAw.isPastActivity = false;
                    objAw.subject = openAct.Subject;
                    objAw.strDate = strDate;
                    objAw.Status = openAct.Status;
                    //For call get standard log_a_call icon
                    if(openAct.ActivitySubtype.equalsIgnoreCase('call') ){
                        objAw.iconName = 'standard:log_a_call';
                        objAw.activityType = 'call';
                    }else{
                        objAw.iconName = 'standard:'+openAct.ActivitySubtype.toLowercase();
                        objAw.activityType = openAct.ActivitySubtype.toLowercase();
                    }

                    //objAw.headerSubject = createHeaderItems(openAct.ActivitySubtype.toLowercase(), currentRecordId, String referenceType, assignedToId, Boolean isOpen);
                    listActivityWrapper.add(objAw);
                }
            }else if(returnRecordType == 'Activityhistory'){

                //Get all ActivityHistory records associated with current record
                for(ActivityHistory actHistory : obj.getSObjects('ActivityHistories')) {

                    //Create Activity Wrapper Object
                    ActivityWrapper objAw = new ActivityWrapper();

                    //Add highPriority icon to list of Icon
                    if(actHistory.IsHighPriority){
                        objAw.statusIconList.add('utility:priority');
                    }

                    //Set CreatedDate for wrapper
                    objAw.createdDate = actHistory.CreatedDate;

                    if((actHistory.ActivitySubtype == 'Task' || ActHistory.ActivitySubtype == 'Call') && (ActHistory.subject == null || (ActHistory.subject != null && !ActHistory.subject.startsWithIgnoreCase('List Email:')))){

                        //Set of ids not to be queried from task
                        setTaskIdToSkip.add(actHistory.id);

                        if(actHistory.ActivityDate != null){

                            //Create a datetime instance to format as per desired user locale
                            DateTime dt = datetime.newInstance(actHistory.ActivityDate.year(), actHistory.ActivityDate.month(),actHistory.ActivityDate.day());
                            //check Duedate access if not accessible set date as no due date
                            if(hasTaskDueDateAccess){
                                strDate = CommonUtility.getFormattedDate(dt,userDateTimeFormat, (ActHistory.subject != null && ActHistory.subject.startsWithIgnoreCase('List Email:')) ? 'list_email' : actHistory.ActivitySubtype,false);
                            }else{
                                strDate = 'No due date';
                            }

                            //Set ActivityDate for wrapper
                            objAw.activityDate = dt;

                        }else{
                            strDate = 'No due date';
                        }

                    }else if(ActHistory.ActivitySubtype == 'Event'){
                        //Set of ids not to be queried from task
                        setTaskIdToSkip.add(actHistory.id);

                        //Set of ids to get recordtype details
                        setEventIdForRt.add(actHistory.id);

                        //For event get date from startDateTime field
                        if(ActHistory.StartDateTime != null){
                            strDate = CommonUtility.getFormattedDate(ActHistory.StartDateTime,userDateTimeFormat,ActHistory.ActivitySubtype,ActHistory.IsAllDayEvent);

                            //Set ActivityDate for wrapper
                            objAw.activityDate = ActHistory.StartDateTime;

                        }else{
                            strDate = '';
                        }
                    }
                    else if(ActHistory.ActivitySubtype == 'Email' || (ActHistory.subject != null && ActHistory.subject.startsWithIgnoreCase('List Email:'))){

                        //Set of ids not to be queried from task
                        setTaskIdToSkip.add(actHistory.id);

                        //For email get date from createdDate field
                        strDate = CommonUtility.getFormattedDate(ActHistory.CreatedDate,userDateTimeFormat,(ActHistory.subject != null && ActHistory.subject.startsWithIgnoreCase('List Email:')) ? 'list_email' : actHistory.ActivitySubtype,false);
                        //Set ActivityDate for wrapper
                        objAw.activityDate = ActHistory.CreatedDate;

                    }

                    objAw.objActHistory = actHistory;
                    if(actHistory != null && !String.isBlank(actHistory.Related_Associations__c)){
                        populateObjectToSobjectMap(actHistory.Related_Associations__c);
                    }

                    objAw.recordId = actHistory.id;
                    objAw.isPastActivity = true;

                    //For email remove 'Email: ' from subject and replace AlternateDetailId with recordId
                    if(actHistory.ActivitySubtype.equalsIgnoreCase('email') && isEnhancedEmailEnabled){
                        objAw.subject = (ActHistory.Subject != null ? ActHistory.Subject:'');
                        objAw.activityDate = datetime.newInstance(ActHistory.activityDate,Time.newInstance(00,00,00,00));
                        strDate = CommonUtility.getFormattedDate(ActHistory.activityDate.addDays(1),userDateTimeFormat,(ActHistory.subject != null && ActHistory.subject.startsWithIgnoreCase('List Email:')) ? 'list_email' : 'task',true);
                        if(ActHistory.get('AlternateDetailId') != null && !String.isBlank(String.valueOf(ActHistory.get('AlternateDetailId')))){
                            objAw.recordId = String.valueOf(ActHistory.get('AlternateDetailId'));
                            objAw.subject = (ActHistory.getSobject('AlternateDetail').get('Subject') != null ? String.valueOf(ActHistory.getSobject('AlternateDetail').get('Subject')):'');
                            objAw.activityDate = ActHistory.CreatedDate;
                            strDate = CommonUtility.getFormattedDate(ActHistory.CreatedDate,userDateTimeFormat,(ActHistory.subject != null && ActHistory.subject.startsWithIgnoreCase('List Email:')) ? 'list_email' : actHistory.ActivitySubtype,false);
                        }
                        emailRecordIdToQuery.add(objAw.recordId);
                    }
                    //For list Email
                    // AA v2.4 Summer'19 Fix
                    else if((actHistory.ActivitySubtype.equalsIgnoreCase('task') || actHistory.ActivitySubtype.equalsIgnoreCase('ListEmail')) && ActHistory.subject != null && ActHistory.subject.startsWithIgnoreCase('List Email:')){
                        if(actHistory.Subject.split('List Email: ').size() > 1){
                            objAw.subject = actHistory.Subject.split('List Email: ')[1];
                        }else{
                            objAw.subject = '';
                        }
                        objAw.recordId = String.valueOf(ActHistory.get('AlternateDetailId'));
                        emailRecordIdToQuery.add(objAw.recordId);
                    }
                    else{
                        objAw.subject = actHistory.Subject;
                    }

                    objAw.strDate = strDate;

                    //For call get standard log_a_call icon
                    if(actHistory.ActivitySubtype.equalsIgnoreCase('call') ){
                        objAw.iconName = 'standard:log_a_call';
                        objAw.activityType = 'call';
                    }//For list email
                    // AA v2.4 Summer'19 Fix
                    else if((actHistory.ActivitySubtype.equalsIgnoreCase('task') || actHistory.ActivitySubtype.equalsIgnoreCase('ListEmail')) &&  ActHistory.subject != null &&ActHistory.subject.startsWithIgnoreCase('List Email:')){
                        objAw.iconName = 'standard:list_email';
                        objAw.activityType = 'list_email';
                    }
                    else{
                        objAw.iconName = 'standard:'+actHistory.ActivitySubtype.toLowercase();
                        objAw.activityType = actHistory.ActivitySubtype.toLowercase();
                    }
                    listActivityWrapper.add(objAw);
                }

            }
        }

        return listActivityWrapper;
    }

    /*****************************************************************************************************
* @Name         :   prepareWrapperFromTask
* @Description  :   Method to prepare wrapper for Activities to be displayed on Activity Timeline based on task list passed
* @Parameter    :   sObjectList - List of sobjects tasks (i.e. list of closed or Open Activity).
*****************************************************************************************************/
    Public static List<ActivityWrapper> prepareWrapperFromTask(List<sObject> sObjectList){
        //Store date to be diaplayed on Activity time line based on activity date
        String strDate;

        //Get date time format based on User locale
        String userDateTimeFormat = CommonUtility.getUserDateTimeFormat();

        //wrapper list to be displayed on component
        List<ActivityWrapper> listActivityWrapper = new List<ActivityWrapper>();

        //To cast sobject to  task
        Task objTask = new Task();

        for(SObject obj : sObjectList) {
            objTask = (Task)obj;

            //Create Activity Wrapper Object
            ActivityWrapper objAw = new ActivityWrapper();

            //Check if task is overdue and not completed (to highlight date on timeline)
            if(objTask.activityDate != null && objTask.activityDate < system.today() && !objTask.IsClosed && hasTaskDueDateAccess){
                objAw.isOverdue = true;
            }

            //Add highPriority icon to list of Icon
            if(objTask.IsHighPriority){
                objAw.statusIconList.add('utility:priority');
            }

            //Add reminderIcon to list of Icon
            If(objTask.IsReminderSet){
                objAw.statusIconList.add('utility:reminder');
            }

            //Set CreatedDate for wrapper
            objAw.createdDate = objTask.CreatedDate;

            if(objTask.ActivityDate != null){

                //Create a datetime instance to format as per desired user locale
                DateTime dt = datetime.newInstance(objTask.ActivityDate.year(), objTask.ActivityDate.month(),objTask.ActivityDate.day());
                if(hasTaskDueDateAccess){
                    strDate = CommonUtility.getFormattedDate(dt,userDateTimeFormat,'Task',false);
                }else{
                    strDate = 'No due date';
                }

                //Set ActivityDate for wrapper
                objAw.activityDate = dt;

            }
            //If Activty date is blank
            else{
                strDate = 'No due date';
            }

            objAw.objTask = objTask;
            objAw.Status = objTask.Status;

            //get names for related to field ids
            If(objTask.Related_Associations__c != null){
                populateObjectToSobjectMap(objTask.Related_Associations__c);
            }

            objAw.recordId = objTask.id;

            //Add id to set to be used for quering taskrelation object
            setQueriedTasks.add(objTask.id);

            if(objTask.isClosed){
                objAw.isPastActivity = true;
            }else{
                objAw.isPastActivity = false;
            }

            //Check if recordtype exist if yes add it to wrapper
            if(taskHasRecordType && !String.isBlank(String.valueOf(objTask.get('RecordTypeId')))){
                objAw.recordTypeId = String.valueOf(objTask.get('RecordTypeId'));
                if(objTask.getSobject('RecordType') != null){
                    objAw.recordTypeName = String.valueOf(objTask.getSobject('RecordType').get('name'));
                }
            }

            //Check if description is not null assign it to desctiption

            If(!String.isBlank(objTask.Description)){
                objAw.description = objTask.Description;
            }
            objAw.strDate = strDate;
            objAw.subject = objTask.Subject;
            if(objTask.tasksubtype.equalsIgnoreCase('call')){
                objAw.iconName = 'standard:log_a_call';
                objAw.activityType = 'call';
            }else{
                objAw.iconName = 'standard:task';
                objAw.activityType = 'task';
            }


            listActivityWrapper.add(objAw);
            //added by shashank for bug # 00029477 by Shashank
            setTaskIdToSkip.add(objTask.id);
            setQueriedTasks.add(objTask.id);
            //changes end for #00029477
        }
        return listActivityWrapper;
    }

    /*****************************************************************************************************
* @Name         :   prepareActivityToRelatedContactMap
* @Description  :   If shared activity is enabled, this will populate the map of task to related contacts
*****************************************************************************************************/
    Public static void prepareActivityToRelatedContactMap(Set<id> setQueriedTasks,Set<id> setTaskIdToSkip){

        //Query string for task relation to get all associated contacts in case of shared activities is enabled
        String taskRelationQuery = 'SELECT relationid,relation.name,taskid,iswhat FROM TaskRelation WHERE (taskId IN : setQueriedTasks OR taskId IN: setTaskIdToSkip) AND iswhat = false AND isDeleted = false ALL ROWS';

        String taskId;
        for(Sobject obj : Database.query(taskRelationQuery)){
            taskId = String.valueOf(obj.get('taskid'));
            if(mapActivityIdToSetContacts.containsKey(taskId)){
                set<string> tempSet = mapActivityIdToSetContacts.get(taskId);
                tempSet.add(String.valueOf(obj.get('relationid'))+'¤'+String.valueOf(obj.getSObject('relation').get('name')));
                mapActivityIdToSetContacts.put(taskId,tempSet);
            }else{
                mapActivityIdToSetContacts.put(taskId,new Set<string>{(String.valueOf(obj.get('relationid'))+'¤'+String.valueOf(obj.getSObject('relation').get('name')))});
            }
        }


        //Query string for event relation to get all associated contacts in case of shared activities is enabled
        String eventRelationQuery = 'SELECT relationid, relation.name, eventid FROM eventRelation WHERE eventId IN: setEventIdForRt AND iswhat = false AND IsParent = true';

        String eventId;
        for(Sobject obj : Database.query(eventRelationQuery)){
            eventId = String.valueOf(obj.get('eventId'));
            if(mapActivityIdToSetContacts.containsKey(eventId)){
                set<string> tempSet = mapActivityIdToSetContacts.get(eventId);
                tempSet.add(String.valueOf(obj.get('relationid'))+'¤'+String.valueOf(obj.getSObject('relation').get('name')));
                mapActivityIdToSetContacts.put(eventId,tempSet);
            }else{
                mapActivityIdToSetContacts.put(eventId,new Set<string>{(String.valueOf(obj.get('relationid'))+'¤'+String.valueOf(obj.getSObject('relation').get('name')))});
            }
        }

    }

    /*****************************************************************************************************
* @Name         :   createMapObjectToRecordType
* @Description  :   Method to create object to layout response map to be passed to compact layout component on activity timeline
*****************************************************************************************************/
    @AuraEnabled
    Public static Map<String,String> createMapObjectToRecordType(){
        try{
            Map<String,String> mapObjectToRecordType = new Map<String,String>();

            mapObjectToRecordTypeId.put('Task',new Set<id>());
            //Check if record type exist for task object
            if(taskHasRecordType){

                //iterate on all tasks to get record type
                for(sObject objTask : database.Query('SELECT Id, SobjectType FROM RecordType where SobjectType = \'Task\' AND isActive = true ')){
                    if(!string.isBlank(String.valueOf(objTask.get('Id')))){
                        if(mapObjectToRecordTypeId.containsKey('Task')){

                            //Temperory set to store task record type id set
                            Set<id> tempSet = new Set<id>();
                            tempSet = mapObjectToRecordTypeId.get('Task');
                            tempSet.add(String.valueOf(objTask.get('Id')));

                            //Add set to map
                            mapObjectToRecordTypeId.put('Task',tempSet);
                        }else{
                            //Create a new map
                            mapObjectToRecordTypeId.put('Task',new Set<id>{String.valueOf(objTask.get('Id'))});
                        }
                    }
                }
            }

            //To get primary layout of Event compact layout if record id is not present
            mapObjectToRecordTypeId.put('Event',new Set<id>());
            //Check if record type exist for event object
            if(eventHasRecordType){
                //iterate on all events to get record type
                for(sobject objEvent : database.query('SELECT Id, SobjectType FROM RecordType where SobjectType = \'event\' AND isActive = true ')){
                    if(!string.isBlank(String.valueOf(objEvent.get('Id')))){
                        if(mapObjectToRecordTypeId.containsKey('Event')){

                            //Temperory set to store task record type id set
                            Set<id> tempSet = new Set<id>();
                            tempSet = mapObjectToRecordTypeId.get('Event');
                            tempSet.add(String.valueOf(objEvent.get('Id')));

                            //Add set to map
                            mapObjectToRecordTypeId.put('Event',tempSet);
                        }else{

                            //Create a new map
                            mapObjectToRecordTypeId.put('Event',new Set<id>{string.valueOf(objEvent.get('Id'))});
                        }
                    }
                }
            }
            //To get primary layout of EMail compact layout
            mapObjectToRecordTypeId.put('EmailMessage',new Set<id>());

            //To get primary layout of ListEMail compact layout
            if(Schema.sObjectType.ListEmail.isAccessible()){
                mapObjectToRecordTypeId.put('ListEmail',new Set<id>());
            }
            mapObjectToRecordType = CommonUtility.getDescribeResponseForRectype(mapObjectToRecordTypeId);
            return mapObjectToRecordType;
        }catch(Exception ex){

            throw new AuraHandledException(ex.getMessage());
        }
    }

    /*****************************************************************************************************
* @Name         :   createHeaderItems
* @Description  :   Method to create header subject line to be displayed on activity timeline for each activity
* @Param        :   objAw - ActivityWrapper object
*****************************************************************************************************/
    @AuraEnabled
    Public static ActivityWrapper createHeaderItems(ActivityWrapper objAw){

        //sObject to be used i.e. Activity history/Open Activity or Task
        Sobject obj;

        boolean isSpecialEmail = false;

        //to query primary id
        boolean getPrimaryId = false;

        //to store activity type
        String activityType = '';

        //Check which object to use
        if(objAw.objEvent != null){
            obj = objAw.objEvent;
            activityType = 'Event';
        }else if(objAw.objTask != null){
            obj = objAw.objTask;
            if(objAw.objTask.taskSubType.equalsIgnoreCase('call')){
                activityType = 'Call';
            }else{
                activityType = 'Task';
            }
        }else if(objAw.objOpenActivity != null){
            obj = objAw.objOpenActivity;
            if(objAw.objEmail == null && objAw.objOpenActivity.activitysubtype.equalsIgnoreCase('email')){
                isSpecialEmail = true;
                activityType = 'Task';
            }else{
                activityType = objAw.objOpenActivity.activitysubtype;
            }
            //activityType = objAw.objOpenActivity.activitysubtype;
            getPrimaryId = true;
        }else if(objAw.objActHistory != null){
            obj = objAw.objActHistory;
            if(objAw.objEmail == null && objAw.objActHistory.activitysubtype.equalsIgnoreCase('email')){
                isSpecialEmail = true;
                activityType = 'Task';
            }else{
                activityType = objAw.objActHistory.activitysubtype;
            }
            getPrimaryId = true;
        }

        //Store 18 char user id
        String strCurrentUserId = String.valueOf(UserInfo.getUserId());

        //String to store single item for header
        String verb;

        //Store reference verbiage
        String referenceVerbiage = '';

        //Store assigned to id
        String assignedToId = String.valueOf(obj.get('ownerid'));

        //Will work for 18 as well as 15 char user id
        if(strCurrentUserId.startsWithIgnoreCase(assignedToId)){
            //Add statement subject verbiage it will be You or user's Id
            objAw.headerSubjectName = 'You';
        }else{
            if(test.isRunningTest()){
                objAw.headerSubjectName = 'test name';
            }else{
                objAw.headerSubjectName = String.valueOf(obj.getSObject('owner').get('Name'));
            }
            objAw.headerSubjectId = assignedToId;
        }
        objAw.mapHeaderWhatIdToName = new Map<id,String>();
        objAw.mapHeaderWhoIdToName = new Map<id,String>();
        objAw.mapHeaderEmailReceipientIdToName = new Map<id,String>();
        objAw.toAddressList = new List<String>();

        //Add whatId to list of what ids
        //Added check for what field on account and contact

        if(	(((activityType.equalsIgnoreCase('task') || activityType.equalsIgnoreCase('call')) && hasTaskAccountAccess) || (activityType.equalsIgnoreCase('event') && hasEventAccountAccess)) &&
           !String.isBlank(String.valueOf(obj.get('whatId'))) && !String.valueOf(obj.get('whatId')).startsWithIgnoreCase(currentRecordId) && hasAccountAccess){
               //convert to id
               id whatRecordId = String.valueOf(obj.get('whatId'));
               String objNameFromId = string.valueOf(whatRecordId.getsobjecttype());
               if(!mapObjectToAccess.containsKey(objNameFromId)){
                   mapObjectToAccess.put(objNameFromId,Schema.getGlobalDescribe().get(objNameFromId).getDescribe().isAccessible());
               }
               if(mapObjectToAccess.containsKey(objNameFromId) && mapObjectToAccess.get(objNameFromId)){
                   objAw.mapHeaderWhatIdToName.put(String.valueOf(obj.get('whatId')),String.valueOf(obj.getSObject('what').get('Name')));
               }
           }
        //Add related Associations to map of what ids
        if(!String.isBlank(String.valueOf(obj.get('Related_Associations__c')))){
            for(String recordId : String.valueOf(obj.get('Related_Associations__c')).split(',')){
                if(!recordId.startsWithIgnoreCase(currentRecordId) && mapObjectIdToSobj.get(recordId) != null){
                    objAw.mapHeaderWhatIdToName.put(recordId,String.valueOf(mapObjectIdToSobj.get(recordId).get('name')));
                }
            }
        }

        //Check field access before adding field to map
        if(	(((activityType.equalsIgnoreCase('task') || activityType.equalsIgnoreCase('call')) && hasTaskContactAccess) || (activityType.equalsIgnoreCase('event') && hasEventContactAccess))){
            //Add whoId to map of who ids
            if((!isShareActivityEnabled || !getPrimaryId) ){
                if(!String.isBlank(String.valueOf(obj.get('whoid'))) && !String.valueOf(obj.get('whoid')).equalsIgnoreCase(currentRecordId) && hasContactAccess){
                    objAw.mapHeaderWhoIdToName.put(String.valueOf(obj.get('whoid')),String.valueOf(obj.getSObject('who').get('Name')));
                }
            }else{
                if(!String.isBlank(String.valueOf(obj.get('PrimaryWhoId'))) && hasContactAccess){
                    //Changes to show primary contact name on timeline only when there are multiple contacts associated with the task
                    if(!String.valueOf(obj.get('PrimaryWhoid')).equalsIgnoreCase(currentRecordId) || (mapActivityIdToSetContacts.containsKey(objAw.recordid) && mapActivityIdToSetContacts.get(objAw.recordid).size() > 1)){
                        objAw.mapHeaderWhoIdToName.put(String.valueOf(obj.get('PrimaryWhoId')),String.valueOf(obj.getSObject('PrimaryWho').get('Name')));
                    }
                }
            }


            //To add all contacts to list of whoids to be displayed
            if(mapActivityIdToSetContacts.containsKey(objAw.recordid)){
                for(String combinedKey : mapActivityIdToSetContacts.get(objAw.recordid)){
                    if(combinedKey.split('¤').size() > 0){
                        if(!combinedKey.split('¤')[0].startsWithIgnoreCase(currentRecordId) || (mapActivityIdToSetContacts.containsKey(objAw.recordid) && mapActivityIdToSetContacts.get(objAw.recordid).size() > 1)){
                            objAw.mapHeaderWhoIdToName.put(combinedKey.split('¤')[0], combinedKey.split('¤')[1]);
                        }
                    }
                }

            }
        }

        //if activity is shown in activity history section
        if(objAw.isPastActivity){

            //Check activity type
            if(activityType.equalsIgnoreCase('Task') && objAw.activityType != 'list_email'){
                if(isSpecialEmail){
                    verb = ' sent an email ';
                }else{
                    verb = ' had a '+objectLabels[1].split('¤')[0]+' '+ referenceVerbiage;
                }
            }else if(activityType.equalsIgnoreCase('Event')){
                verb = ' had an '+objectLabels[2].split('¤')[0]+' '+ referenceVerbiage;
            }else if(activityType.equalsIgnoreCase('Email')){
                verb = ' sent an email ';
                objAw.mapHeaderWhoIdToName.clear();
                objAw.mapHeaderWhatIdToName.clear();

                //Id to skip if added to first place to be shown on Timeline header
                id relationIdToSkip;

                //To add first user based on Email address field i.e. ToAddress
                if(objAw.objEmail != null && isEnhancedEmailEnabled){
                    for(SObject objEmailRelation : objAw.objEmail.getSobjects('emailmessagerelations')){
                        string strToAddress = String.valueOf(objAw.objEmail.get('ToAddress'));
                        if(strToAddress != null && strToAddress.split(';').size() > 0 && String.valueOf(objEmailRelation.get('RelationAddress')).equalsIgnoreCase(strToAddress.split(';')[0])){
                            if(objEmailRelation.get('relationid') != null){
                                objAw.mapHeaderEmailReceipientIdToName.put(Id.valueOf(String.valueOf(objEmailRelation.get('relationId'))), String.valueOf(objEmailRelation.getSobject('relation').get('name')));
                                relationIdToSkip = Id.valueOf(String.valueOf(objEmailRelation.get('id')));
                                break;
                            }
                        }
                    }
                }
                if(objAw.objEmail != null && isEnhancedEmailEnabled){
                    for(SObject objEmailRelation : objAw.objEmail.getSobjects('emailmessagerelations')){
                        //add only those relation which are of type relationType = 'toaddress' or ccAddress
                        //In standard only to address is shown in header but cc is counted in number of receipients
                        if((String.valueOf(objEmailRelation.get('relationType')).equalsIgnoreCase('ToAddress') ||
                            String.valueOf(objEmailRelation.get('relationType')).equalsIgnoreCase('CcAddress')) && (String.valueOf(objEmailRelation.get('id')) != relationIdToSkip)){
                                if(objEmailRelation.get('relationid') != null ){
                                    objAw.mapHeaderEmailReceipientIdToName.put(Id.valueOf(String.valueOf(objEmailRelation.get('relationId'))), String.valueOf(objEmailRelation.getSobject('relation').get('name')));
                                }else{
                                    objAw.toAddressList.add(String.valueOf(objEmailRelation.get('relationaddress')));
                                }
                            }
                    }
                }
            }else if(activityType.equalsIgnoreCase('Call')){
                verb = ' logged a call '+ referenceVerbiage;
            }else if(objAw.activityType.equalsIgnoreCase('list_email')){
                verb = ' sent a list email. ';
                objAw.mapHeaderWhoIdToName.clear();
                objAw.mapHeaderWhatIdToName.clear();
            }

        }
        //if activity is shown in open activity section
        else{

            //Check activity type
            if(activityType.equalsIgnoreCase('Task')){
                if(isSpecialEmail){
                    verb = ' sent an email ';
                }else{
                    if(objAw.headerSubjectName.equalsIgnoreCase('you')){
                        verb = ' have an upcoming '+objectLabels[1].split('¤')[0]+' '+ referenceVerbiage;
                    }else{
                        verb = ' has an upcoming '+objectLabels[1].split('¤')[0]+' '+ referenceVerbiage;
                    }
                }
            }else if(activityType.equalsIgnoreCase('Event')){
                if(objAw.headerSubjectName.equalsIgnoreCase('you')){
                    verb = ' have an upcoming '+objectLabels[2].split('¤')[0]+' '+referenceVerbiage;
                }else{
                    verb = ' has an upcoming '+objectLabels[2].split('¤')[0]+' '+referenceVerbiage;
                }
            }else if(activityType.equalsIgnoreCase('Email')){
                verb = ' sent an email to';
            }else if(activityType.equalsIgnoreCase('Call')){
                verb = ' logged a call '+ referenceVerbiage;
            }
        }

        //Add statement verb verbiage
        objAw.headerVerb = verb;

        return objAw;
    }

    /*****************************************************************************************************
* @Name         :   populateObjectToSobjectMap
* @Description  :   Method to populate mapObjectIdToSobj map used to get name related to ids
* @Param        :   relatedAssociations - comma seperated ids from related associations  field
*****************************************************************************************************/
    Public static void populateObjectToSobjectMap(String relatedAssociations){

        //Get global describe only if not already done
        if(gd==null){
            gd =  Schema.getGlobalDescribe();
        }

        //Iterate on all ids store in Related associations field
        for(String relatedRecordId : relatedAssociations.split(',')){

            //Get prefix to get object name
            String prefix = relatedRecordId.substring(0,3);
            String objectName = '';

            //Check if map already contains prefix object
            if(mapPrefixToObjectName.containsKey(prefix)){

                //Store object name
                objectName = mapPrefixToObjectName.get(prefix);
                if(gd.get(objectName).getDescribe().isAccessible())
                {
                    //Check if objectToSetId contains object
                    if(mapObjectNameToSetId.containsKey(objectName)){
                        Set<Id> tempSet = mapObjectNameToSetId.get(objectName);
                        tempSet.add(relatedRecordId);
                        mapObjectNameToSetId.put(objectName,tempSet);
                    }else{
                        mapObjectNameToSetId.put(objectName,new Set<Id>{relatedRecordId});
                    }
                }

            }
            //Else make describe call and add to map
            else{

                objectName = CommonUtility.findObjectNameFromRecordIdPrefix(prefix,gd);
                //check if user has access to object
                if(gd.get(objectName).getDescribe().isAccessible())
                {
                    //Add object name and related id to map
                    mapObjectNameToSetId.put(objectName, new Set<Id>{relatedRecordId});
                }

                //add prefix and object name value to map
                mapPrefixToObjectName.put(prefix,objectName);
            }

        }
    }

    /*****************************************************************************************************
* @Name         :   updateTaskStatus
* @Description  :   Method to updateTaskStatus when activity timeline checkbox is checked
* @Param        :   taskId - id of task to be updated
*****************************************************************************************************/
    @AuraEnabled
    public static void updateTaskStatus(String taskId, String status) {
        Boolean isTaskUpdateable;
        String taskLabel;
        try{
            taskLabel = findObjectLabels()[1].split('¤')[0];
            isTaskUpdateable= [SELECT 	RecordId, HasEditAccess, HasReadAccess
                               FROM 	UserRecordAccess
                               WHERE	userId = :UserInfo.getUserId()
                               AND		recordId = :taskId][0].HasEditAccess;
            String errorMessage = '';
            /// Check if the user has edit access on the Task.Status field
            if (!Schema.sObjectType.Task.fields.Status.isUpdateable() || !isTaskUpdateable){
                throw new AuraHandledException('You don’t have permission to change this '+taskLabel.toLowerCase());
            }
            else if(!String.isBlank(taskId) && !String.isBlank(status)){
                Task objTaskToUpdate = [SELECT  id, status
                                        FROM    Task
                                        WHERE   id = : taskId];
                objTaskToUpdate.status = status;
                update objTaskToUpdate;
            }
            else{
                throw new AuraHandledException('Record Id not found or invalid status');
            }
        }catch(DMLException ex){
            throw new AuraHandledException(ex.getdmlMessage(0));
        }catch(Exception ex){
            if(!Schema.sObjectType.Task.fields.Status.isUpdateable() || !isTaskUpdateable){
                throw new AuraHandledException('You don’t have permission to change this '+ taskLabel.toLowerCase());
            }else{
                throw new AuraHandledException('An unexpected error has occurred. If this persists, please contact your admin.');
            }
        }
    }

    /*****************************************************************************************************
* @Name         :   deleteRecordFromCtrl
* @Description  :   Method to delete record based on record id
* @Param        :   recordId: id of record to be deleted
*****************************************************************************************************/
    @AuraEnabled
    public static void deleteRecordFromCtrl(String recordId){
        commonUtility.deleteRecord(recordId);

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


    /*****************************************************************************************************
* @Name         :   getStatusValues
* @Description  :   return list of status based on recordtype id
* @Params       :   recordTypeId -  recordtype id of task
*                   statusType   -  contains value open or closed
*****************************************************************************************************/
    @AuraEnabled
    public static List<string> getStatusValues(String recordTypeId, String statusType){
        Set<String> setStatus = new Set<String>();
        List<String> listStatusToReturn = new List<String>();
        Boolean getClosed;
        if(statusType.equalsIgnoreCase('closed')){
            getClosed = true;
        }
        //Get all the status labels and create set of open and closed task
        for(TaskStatus objStatus : [SELECT MasterLabel, isclosed FROM TaskStatus WHERE isClosed =: getClosed]){
            setStatus.add(objStatus.MasterLabel);
        }
        if(string.isBlank(recordTypeId)){
            recordTypeId = '012000000000000AAA';
        }
        //Prepare list of status to be returned from complete set of status for given record type
        for(String statusStr : MultipleAssociationPopupCtrl.getPageLayout(recordTypeId,'',false).allPicklistValues.get('Status')){
            if(setStatus.contains(statusStr)){
                listStatusToReturn.add(statusStr);
            }
        }
        return listStatusToReturn;
    }

    /*****************************************************************************************************
* @Name         :   findObjectLabels
* @Description  :   return list of labels for activity, task and event
*****************************************************************************************************/
    @AuraEnabled
    public static List<string> findObjectLabels(){

        return commonUtility.findObjectLabels();
    }

    /*****************************************************************************************************
* @Name         :   findObjectLabels
* @Description  :   Description label and field access
*****************************************************************************************************/
    @AuraEnabled
    public static string getDescriptionFieldDetails(){
        String descriptionLabel = Schema.getGlobalDescribe().get('Event').getDescribe().fields.getMap().get('Description').getDescribe().getLabel();
        String fieldAccess = String.valueOf(Schema.sObjectType.Task.fields.Description.isAccessible());
        return descriptionLabel+'¤'+fieldAccess;
    }

    /*****************************************************************************************************
* @Name         :   prepareWrapperFromEvent
* @Description  :   Method to prepare wrapper for Activities to be displayed on Activity Timeline based on event list passed
* @Parameter    :   sObjectList - List of sobjects events (i.e. list of closed or Open Activity).
*****************************************************************************************************/
    Public static List<ActivityWrapper> prepareWrapperFromEvent(List<sObject> sObjectList){
        //Store date to be diaplayed on Activity time line based on activity date
        String strDate;

        //Get date time format based on User locale
        String userDateTimeFormat = CommonUtility.getUserDateTimeFormat();

        //wrapper list to be displayed on component
        List<ActivityWrapper> listActivityWrapper = new List<ActivityWrapper>();

        //To cast sobject to  event
        Event objEvent = new Event();

        for(SObject obj : sObjectList) {
            objEvent = (Event)obj;

            //Create Activity Wrapper Object
            ActivityWrapper objAw = new ActivityWrapper();

            //Check if task is overdue and not completed (to highlight date on timeline)
            if(objEvent.StartDateTime != null && objEvent.StartDateTime < system.today() ){
                objAw.isOverdue = true;
                objAw.isPastActivity = true;
            }else{
                objAw.isPastActivity = false;
            }


            //Add reminderIcon to list of Icon
            If(objEvent.IsReminderSet){
                objAw.statusIconList.add('utility:reminder');
            }

            //Set CreatedDate for wrapper
            objAw.createdDate = objEvent.CreatedDate;

            if(objEvent.StartDateTime != null){
                if(hasTaskDueDateAccess){
                    strDate = CommonUtility.getFormattedDate(objEvent.StartDateTime,userDateTimeFormat,'Event',false);
                }else{
                    strDate = 'No due date';
                }

                //Set ActivityDate for wrapper
                objAw.activityDate = objEvent.StartDateTime;

            }
            //If Activty date is blank
            else{
                strDate = 'No due date';
            }

            objAw.objEvent = objEvent;

            //get names for related to field ids
            If(objEvent.Related_Associations__c != null){
                populateObjectToSobjectMap(objEvent.Related_Associations__c);
            }

            objAw.recordId = objEvent.id;


            //Add id to set to be used for quering taskrelation object
            setQueriedtasks.add(objEvent.id);

            //Check if recordtype exist if yes add it to wrapper
            if(eventHasRecordType && !String.isBlank(String.valueOf(objEvent.get('RecordTypeId')))){
                objAw.recordTypeId = String.valueOf(objEvent.get('RecordTypeId'));
                if(objEvent.getSobject('RecordType') != null){
                    objAw.recordTypeName = String.valueOf(objEvent.getSobject('RecordType').get('name'));
                }
            }

            //Check if description is not null assign it to desctiption

            If(!String.isBlank(objEvent.Description)){
                objAw.description = objEvent.Description;
            }
            objAw.strDate = strDate;
            objAw.subject = objEvent.Subject;
            objAw.iconName = 'standard:event';
            objAw.activityType = 'event';
            //added by shashank for bug  00029477 by Shashank
            setEventIdForRt.add(objEvent.id);
            //Changes end for 00029477
            listActivityWrapper.add(objAw);
        }
        return listActivityWrapper;
    }
    //Method to update list of buttons to be displayed on record in timeline
    public static ActivityWrapper updateActionButtons(String recordTypeId, string activityType, ActivityWrapper aw) {
        if(mapRtToActionButtonList.containsKey(recordTypeId+'¤'+activityType)){
            aw.actionButtonList = new List<String> (mapRtToActionButtonList.get(recordTypeId+'¤'+activityType));
            if(aw.actionButtonList.size() > 0 && aw.actionButtonList.size() > 2){  // added "&& aw.actionButtonList.size() > 2" for bug - 00025424 by Aditya on 16 Feb 2021 AAv3.0 
                aw.actionButtonList.add('Show More');
            }
            for(integer j = aw.actionButtonList.size()-1;j>=0;j--){
                //added FollowupEvent Check by shashank
                if(aw.isArchived && (aw.actionButtonList[j].containsIgnoreCase('edit') /*|| aw.actionButtonList[j].containsIgnoreCase('FollowupTask')*/
                                     || aw.actionButtonList[j].containsIgnoreCase('Show More')
                                     /*|| aw.actionButtonList[j].containsIgnoreCase('FollowupEvent')*/
                                     || aw.actionButtonList[j].containsIgnoreCase('Follow_Up_Event')
                                     || aw.actionButtonList[j].containsIgnoreCase('Follow_Up_Task')
                                    )){
                                        aw.actionButtonList.remove(j);
                                    }
            }
            if(aw.actionButtonList.size()==0){
                aw.actionButtonList = new List<String>{'No actions available'};
                    }
        }else{
            aw.actionButtonList = new List<String>{'No actions available'};
                }
        return aw;
    }
    /*****************************************************************************************************
* @Name         :   getFiltersOnLoad
* @Description  :   Method to get filters for Activities to be displayed on Activity Timeline based on filters stored
* @Parameter    :   none
*****************************************************************************************************/
    @auraEnabled
    public static string getFiltersOnLoad(){
        string at_Setting= 'all;all;all';
        string query ='';
        //Before : list<Sobject> navsetup;
        //Error : List has no rows for assignment to SObject
        //List instantiation done by Lakshya on 2022-03-30 to fix the above issue
        list<Sobject> navsetup = new List<Sobject>();
        string userid = userinfo.getUserId();
        list<sobject> navToInsert = new List<sobject>();
		String sObjectName = ''; 
		if(Schema.getGlobalDescribe().containsKey('navpeII__Navatar_Setup__c')){
			sObjectName = 'navpeII__Navatar_Setup__c';
		}else{
			sObjectName = 'Navatar_Setup__c';
		}
		//query = 'select id,AT_Setting__c from '+ sObjectName +' where ownerId = \'' + String.escapeSingleQuotes(userid) + '\'  limit 1';
		query = 'select id,AT_Setting__c from '+ sObjectName +' where ownerId=:userid limit 1';
		System.debug('query---------'+query); 
        //Before : navsetup = new List<Sobject>{database.query(query)};
        //Error : List has no rows for assignment to SObject
        //Replaced above line with below line by Lakshya on 2022-03-30
        navsetup = database.query(query);
		 if(navsetup!=null && navsetup.size()>0){
				at_Setting = navsetup[0].get('AT_Setting__c')!=null?(string)navsetup[0].get('AT_Setting__c'):at_Setting;
		 }else{
				sObject sObj = Schema.getGlobalDescribe().get(sObjectName).newSObject() ;
				sObj.put('AT_Setting__c',at_Setting);
				navToInsert.add(sObj);
		 }
		 insert navToInsert;
        return at_Setting;
    }
    /*****************************************************************************************************
* @Name         :   saveFilters
* @Description  :   Method to save filter values to show filtered list of activities on load
* @Parameter    :   at_Setting - value of filters as a string
*****************************************************************************************************/
    @auraEnabled
    public static void saveFilters(string at_Setting){
        sobject sObj;
        string query ='';
        list<Sobject> navsetup;
        list<Sobject> settingToUpdate = new List<sobject>();
        string userid = userinfo.getUserId();
        String sObjectName = ''; 
		if(Schema.getGlobalDescribe().containsKey('navpeII__Navatar_Setup__c')){
			sObjectName = 'navpeII__Navatar_Setup__c';
		}else{
			sObjectName = 'Navatar_Setup__c';
		}
		navsetup = new List<Sobject>{database.query('select id from '+sObjectName+' where ownerId=:userid')};
		if(navsetup!=null && navsetup.size()>0){
			navsetup[0].put('AT_Setting__c',at_Setting); // replaced navpeII__AT_Setting__c by AT_Setting__c by Aditya 23 Feb 2021 AAv3.1
			settingToUpdate.add(navsetup[0]);
		}else{
			sObj = Schema.getGlobalDescribe().get(sObjectName).newSObject() ;
			sObj.put('AT_Setting__c',at_Setting); //// replaced navpeII__AT_Setting__c by AT_Setting__c by Aditya 23 Feb 2021 AAv3.1
			settingToUpdate.add(sObj);
		}
        
        upsert settingToUpdate;
    }
}