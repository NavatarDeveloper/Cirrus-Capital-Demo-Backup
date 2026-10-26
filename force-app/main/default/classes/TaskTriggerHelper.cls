public with sharing class TaskTriggerHelper {
    public static List<Task> getSimilarSubjectTasks(Set<String> subjectNames) {
        Map<String, Task> taskSubjectToTaskMap = new Map<String, Task>();

        for (Task task : [SELECT Id, Subject, Related_Associations__c ,whatId
                          FROM Task
                          WHERE Related_Associations__c != null AND Subject LIKE :subjectNames
                          ORDER BY CreatedDate DESC]){ //Related_Associations__c != null AND {

            if (!taskSubjectToTaskMap.containsKey(task.Subject)) {
                taskSubjectToTaskMap.put(task.Subject, task);
            }
        }
        return taskSubjectToTaskMap.values();
    }

    public static Map<String, Id> getDealNameToDealIdMap(List<String> dealNames) {
        Map<String, Id> dealNameToDealIdMap = new Map<String, Id>();

        for (navpeII__Pipeline__c deal : [SELECT Id, Name FROM navpeII__Pipeline__c WHERE Name IN :dealNames]) {
            dealNameToDealIdMap.put(deal.Name, deal.Id);
        }

        return dealNameToDealIdMap;
    }
    
    //This method returns Contacts W.R.TO whoid
    //params - set of contact ids
    public static Map<String, Contact> getWhoIdToContactsMap(Set<String> contactIds){
        Map<String, Contact> mapWhoIdtoContact = new Map<String, Contact>();
        for(Contact thisContactRec : [Select id, Email, AccountId from Contact where id IN: contactIds]){
            mapWhoIdtoContact.put(thisContactRec.id, thisContactRec);    
        }
        return mapWhoIdtoContact;
    }
    
    //This method returns Deals W.R.TO deal name
    //params - deal name
    public static Map<String, navpeII__Pipeline__c> fetchExistingDeal(String dealName){
        Map<String, navpeII__Pipeline__c> mapDealNameToDeal = new Map<String, navpeII__Pipeline__c>();
        for(navpeII__Pipeline__c thisDealRec : [SELECT Id, Name, navpeII__Source_Company__c, navpeII__Source_Contact__c FROM navpeII__Pipeline__c WHERE navpeII__Source_Company__c = Null AND navpeII__Source_Contact__c = Null AND Name =: dealName]){
            mapDealNameToDeal.put(thisDealRec.Name, thisDealRec); 
        }
        return mapDealNameToDeal;
    }
    
    public static String normaliseSubject(String subject) {
        String normalisedSubject = subject.removeStartIgnoreCase('Email:').trim();
        normalisedSubject = normalisedSubject.removeStartIgnoreCase('Re:').trim();
        normalisedSubject = normalisedSubject.removeStartIgnoreCase('Fw:').trim();

        return normalisedSubject;
    }
}