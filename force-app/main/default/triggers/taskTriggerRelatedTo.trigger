/*
* --------------------------------------------------------------------------------------------------
* To calculate the Last Touch point from task based activity date field and update
* Last Touch Point date Contact.
* --------------------------------------------------------------------------------------------------
* @author         Raghvendra Jha
* @modifiedBy     Raghvendra Jha
* @version        1.0
* @created        2019-11-26
* @modified       2019-11-27
*/
trigger taskTriggerRelatedTo on Task (after insert, after update, before delete, after undelete, before insert){
    
    /*if(Trigger.isAfter && !system.isFuture()){
TaskTriggerHandler.OnAfterInsUpdDel(Trigger.New,Trigger.oldMap);
}
else{
if(!system.isFuture()){
TaskTriggerHandler.OnAfterInsUpdDel(Trigger.Old,Trigger.oldMap);
}

}*/
    
    if (Trigger.isBefore && Trigger.isInsert) {
        try{
            
        
        List<recordType> listRt = [SELECT id FROM RecordType 
                                   WHERE sObjectType = 'Account' 
                                   AND name='Company'];
        Map<String, Contact> mapWhoIdtoContact = new Map<String, Contact>();
        Map<String, Id> dealNameToDealIdMap = new Map<String, Id>();
        Map<String, Set<String>> taskSubjectToDealNamesMap = new Map<String, Set<String>>();
        List<Task> similarSubjectTasks = new List<Task>();
        List<navpeII__Pipeline__c> newDeals = new List<navpeII__Pipeline__c>();
        List<navpeII__Pipeline__c> updateOldDeals = new List<navpeII__Pipeline__c>();
        List<String> dealNames = new List<String>();
        Set<String> newDealNames = new Set<String>();
        Set<String> subjectNames = new Set<String>();
        Set<String> taskWhoIdSet = new Set<String>();
        //String regex = 'Deal: (.+)';
        //Pattern regexPattern = Pattern.compile(regex);
        
        string normalizedSub;
        for (Task task : Trigger.new) {
            if (String.isNotBlank(task.Subject)) {
                subjectNames.add('%' + TaskTriggerHelper.normaliseSubject(task.Subject));
                normalizedSub = TaskTriggerHelper.normaliseSubject(task.Subject);
            }
            if (String.isNotBlank(task.Subject) && normalizedSub.trim().startsWithIgnoreCase('project')) {
                dealNames.add(normalizedSub);
                
                if (taskSubjectToDealNamesMap.containsKey(normalizedSub)) {
                    taskSubjectToDealNamesMap.get(normalizedSub).add(normalizedSub);
                } else {
                    taskSubjectToDealNamesMap.put(normalizedSub, new Set<String>{normalizedSub});
                }
                if(String.isNotBlank(task.WhoId)){
                    taskWhoIdSet.add(task.WhoId); //stores set of whoID == contact ids
                }
            }
        }
        
        if (!subjectNames.isEmpty()) {
            similarSubjectTasks = TaskTriggerHelper.getSimilarSubjectTasks(subjectNames);
        }
        
        if (!dealNames.isEmpty()) {
            dealNameToDealIdMap = TaskTriggerHelper.getDealNameToDealIdMap(dealNames);
        }
        
        if(!taskWhoIdSet.isEmpty()){
            mapWhoIdtoContact = TaskTriggerHelper.getWhoIdToContactsMap(taskWhoIdSet); //pulls all the Contact records W.R.TO WHOID 
        }
        
        Boolean similarTaskExist = false;
        for (Task task : Trigger.new) {
            similarTaskExist = false;
            
            if (String.isNotBlank(task.Subject)) {
                for (Task similarTask : similarSubjectTasks) {
                    String subjectName = TaskTriggerHelper.normaliseSubject(task.Subject);
                    if (similarTask.Subject.endsWithIgnoreCase(subjectName) || subjectName.endsWithIgnoreCase(similarTask.Subject)) {
                        task.whatId = similarTask.whatId;
                        similarTaskExist = true;
                        break;
                    }
                }
            }
            if (!similarTaskExist && !taskSubjectToDealNamesMap.isEmpty()) {
                List<String> relatedAssociations = new List<String>();
                Map<String,Account> mapSubjectToAccount = new Map<string,Account>();
                normalizedSub = TaskTriggerHelper.normaliseSubject(task.Subject);
                for (String dealName : taskSubjectToDealNamesMap.get(normalizedSub)) {
                    if (!dealNameToDealIdMap.containsKey(dealName)) {
                        Account acc = new account(name=dealName);
                        if(listRt.size() > 0) {
                            acc.recordTypeId = listRt[0].id;
                        }
                        mapSubjectToAccount.put(dealName,acc);
                    } 
                }
                insert mapSubjectToAccount.values();
                for (String dealName : taskSubjectToDealNamesMap.get(normalizedSub)) {
                    if (dealNameToDealIdMap.containsKey(dealName)) { // If there is an already existing deal with the same subject name then enter into this condition
                        relatedAssociations.add(dealNameToDealIdMap.get(dealName));
                        Map<String, navpeII__Pipeline__c> oldDealsMap = TaskTriggerHelper.fetchExistingDeal(dealName); // It pulls all the existing deal records W.R.To existing Deal Names
                        navpeII__Pipeline__c dealRec = oldDealsMap.get(dealName);
                        if(dealRec != null){
                            dealRec.Id = dealNameToDealIdMap.get(dealName);
                            dealRec.navpeII__Source_Company__c = mapWhoIdtoContact.get(task.WhoId).AccountId;
                            dealRec.navpeII__Source_Contact__c = mapWhoIdtoContact.get(task.WhoId).Id;
                            updateOldDeals.add(dealRec);     //Adds the updated source firm and source contact field values to this list  
                        }
                    } else { // If there is no existing deal it enters into this condition
                        newDealNames.add(dealName);
                        navpeII__Pipeline__c dealRec = new navpeII__Pipeline__c();
                        dealRec.Name=dealName;
                        dealRec.navpeII__Company__c =mapSubjectToAccount.get(dealName).id;
                        dealRec.navpeII__Stage__c  ='Deal Received';
                        dealRec.navpeII__Log_In_Date__c = system.today();
                        
                        if(!mapWhoIdtoContact.isEmpty()){
                            dealRec.navpeII__Source_Company__c =  mapWhoIdtoContact.get(task.WhoId).AccountId;    
                            dealRec.navpeII__Source_Contact__c = mapWhoIdtoContact.get(task.WhoId).Id;    
                            
                            
                        }
                        newDeals.add(dealRec);
                        //newDeals.add(new navpeII__Pipeline__c(Name=dealName, navpeII__Source_Company__c = mapWhoIdtoContact.get(task.WhoId).AccountId ,navpeII__Source_Contact__c = mapWhoIdtoContact.get(task.WhoId).Id, navpeII__Company__c =mapSubjectToAccount.get(dealName).id, navpeII__Stage__c  ='Deal Received',navpeII__Log_In_Date__c = system.today()));
                    }
                }
                if(updateOldDeals.size() > 0){
                    update updateOldDeals; //updates an existing deal with the source company and source contact fields value.
                }
                if(newDeals.size() > 0){
                	insert newDeals;    
                }
                
                
                Map<String, Id> newDealsMap = TaskTriggerHelper.getDealNameToDealIdMap(dealNames);
                for (String dealName : newDealNames) {
                    if (newDealsMap.containsKey(dealName)) {
                        relatedAssociations.add(newDealsMap.get(dealName));
                    }
                }
                // task.Related_Associations__c = String.join(relatedAssociations, ',');
                if(relatedAssociations.size() > 0){
                	task.whatId = relatedAssociations[0];    
                }
                
            }
        }
    }
        catch(Exception e){
        System.debug('Exception e'+e+e.getLineNumber());
    }
}
    
}