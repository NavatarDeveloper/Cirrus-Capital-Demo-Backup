/*********************************************************************************
** Module Name : ActivityAssociationsView
** Description : This opens when "View any Task".
** Throws : NA
** Calls : NA
** Test Class : NA
** Organization : Navatar Group
** Revision History:-
** Project :- ActivityAssociation 
** Version Date(YYYY-MM-DD)       Author  Description of Action
** 1.5     2017-07-11             Qadir  This opens when "View any Task".
*********************************************************************************/
public with sharing class ActivityAssociatinView_Ctrl {
    public Task oTask{get;set;} //Instance of task.
    public contact con{get;set;} //Instance of contact.
    public boolean isTaskRelation {get;set;} //boolean variable to check Relate Multiple Contacts is enable or not..
    public list<task> taskWhoIds{get;set;}   //List of whoIds(contact Ids)...
    public list<task> taskWhatIds{get;set;}   //List of whatIds(Account Ids)...
    public string taskid ;
    public string TaskwhatId;
    public boolean isAccessRelAss{get;set;}
    
    
    public Boolean getIsClassic() {
        return (UserInfo.getUiThemeDisplayed() == 'Theme3');
    }
    public Boolean getIsMobile() {
        return (UserInfo.getUiThemeDisplayed() == 'Theme4t');
    }
    public ActivityAssociatinView_Ctrl(ApexPages.StandardController controller)  {
        try
        {
            isAccessRelAss =false;
            oTask = (Task)controller.getRecord();
            taskid =oTask.id;
            oTask =[select whoid,whatid,Related_Associations__c from task where id=:oTask.id ];
            TaskwhatId =oTask.whatid ;
            isTaskRelation =false;
            if (Schema.getGlobalDescribe().containsKey('TaskRelation'))
            {
                isTaskRelation =true;
                list<sObject> taskRelations = new list<sObject>();
                taskRelations = database.query('select relationid,relation.name from taskrelation where taskid =:taskid and relationid != :TaskwhatId order by relation.name ASC');
                list<string> relatedCont = new list<string>();
                taskWhoIds =new list<task>();
                if(Schema.sObjectType.Task.fields.whoid.isAccessible())
                {
                    for(sObject taskrel:taskRelations ){
                        if(taskrel.get('RelationId')!= oTask.whoid){
                            task taskwho= new task();
                            taskwho.whoid = (String) taskrel.get('RelationId');
                            taskWhoIds.add(taskwho);
                        }
                    }
                }
            }
            if(Schema.sObjectType.Task.fields.Related_Associations__c.isAccessible())
            {
                isAccessRelAss = true;
                taskWhatIds =new list<task>();
                string WhatIds = oTask.Related_Associations__c ;
                system.debug('WhatIds   '+WhatIds);
                if(Schema.sObjectType.Task.fields.whatid.isAccessible())
                {
                    if(WhatIds != '' && WhatIds != null ){
                        list<string> asIds = WhatIds.split(',');
                        //list<UserRecordAccess > userrec =[SELECT RecordId FROM UserRecordAccess WHERE UserId=:UserInfo.getUserId() AND HasReadAccess = true AND RecordId IN :asIds]; 
                        set<string> validRecIdSet = new set<string>();
                        
                        for(string asId:asIds){
                            validRecIdSet.add(asId); 
                        } 
                        for(string whatid:WhatIds.split(',')){
                            if(validRecIdSet.contains(whatid))
                            {
                                task taskWhat= new task();
                                taskWhat.whatid = whatid;
                                // validRecIdSet.add(userAssObj.RecordId);
                                taskWhatIds.add(taskWhat);
                            } 
                        }
                    }
                }
            }
        }
        catch(Exception ex){
            ApexPages.addMessage(new ApexPages.message(ApexPages.severity.ERROR,ex.getMessage()));                    
        }
    }
    
    @AuraEnabled
    public static map<string,map<Id,Sobject>> getWhatIdLst(String taskId)
    { 
        boolean isAccessRelAss =false;
        list<string> lstWhatIds = new list<string>();
        map<Id,Sobject> mapIdtosobjectName = new map<Id,Sobject>();
        set<string> validRecIdSet = new set<string>();
        map<string,map<Id,Sobject>> isTaskRelationVsIds = new map<string,map<Id,Sobject>>();
        map<Id,Sobject> IdvsRecName =  new map<Id,Sobject>();
        set<string> setIds =  new set<string>();
        string isTaskRelation = string.valueOf(Schema.getGlobalDescribe().containsKey('TaskRelation'));
        Task oTask =new Task(); //Instance of task.
        String taskwhoIds = '';
        oTask =[select whoid,whatid,Related_Associations__c,RecurrenceActivityId  from task where id=:taskId];
        string isRecurrence = oTask.RecurrenceActivityId ;
        string isRelatedAssciationBlank =oTask.Related_Associations__c;
        String TaskwhatId = oTask.WhatId;
        if (Schema.getGlobalDescribe().containsKey('TaskRelation'))
        {
            list<sObject> taskRelations = new list<sObject>();
            taskRelations = database.query('select relationid,relation.name from taskrelation where taskid =:taskid and relationid != :TaskwhatId order by relation.name ASC');
            if(Schema.sObjectType.Task.fields.whoid.isAccessible())
            {
                for(sObject taskrel:taskRelations ){
                    if(taskrel.get('RelationId')!= oTask.whoid){
                        taskwhoIds += (String) taskrel.get('RelationId')+'¤';
                    }
                }
            }
        }
        if(Schema.sObjectType.Task.fields.Related_Associations__c.isAccessible())
        {
            isAccessRelAss = true;
            string WhatIds =taskwhoIds;
            if(oTask.Related_Associations__c != null){
                WhatIds += oTask.Related_Associations__c.replace(',','¤') ;
            }
            list<string> asIds = WhatIds.split('¤');
            for(string asId:asIds){
                setIds.add(asId);
            }
            if(Schema.sObjectType.Task.fields.whatid.isAccessible())
            {
                if(WhatIds != '' && WhatIds != null ){
                    mapIdtosobjectName = CommonUtility.populateObjectToSobjectMap(setIds);
                    for(string recid:setIds){
                        if(mapIdtosobjectName.containskey(recid)){
                            String tempObjName = string.valueof(mapIdtosobjectName.get(recid).getSobjectType());
                            if(Schema.getGlobalDescribe().get(tempObjName).getDescribe().isAccessible()){
                                if(mapIdtosobjectName.containskey(recid)){
                                    IdvsRecName.put(recid,mapIdtosobjectName.get(recid));
                                }
                            }
                        }
                    }
                }
            }
        }

        /* Start Changes for BugId-00027408, Fixed by Anirudh in AA v3.0 on 25-02-2021 */
        if (IdvsRecName.size()==0){
            isRelatedAssciationBlank = null;
        }
        /* End Changes for BugId-00027408, Fixed by Anirudh in AA v3.0 on 25-02-2021 */

        isTaskRelationVsIds.put(isTaskRelation+'¤'+isRecurrence+'¤'+isRelatedAssciationBlank, IdvsRecName);
        return isTaskRelationVsIds;
    }
}