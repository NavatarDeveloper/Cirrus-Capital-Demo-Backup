/*********************************************************************************
** @Module Name : ActivityWrapper
** @Description : Wrapper class to store all required information to be displayed on Activity timeline
** @Organization : Navatar Group
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author                  
** 1.0     2018-03-30             Akash Punera   
*********************************************************************************/
Public class ActivityWrapper implements Comparable{
    
    @AuraEnabled    Public ActivityHistory objActHistory;
    @AuraEnabled	Public OpenActivity objOpenActivity;
    
    //To store tasks related to object based on custom field Related_associations__c
    @AuraEnabled	Public Task objTask;
    
    //To store events related to object based on custom field Related_associations__c
    @AuraEnabled	Public Event objEvent;
        @AuraEnabled	Public String Status;

    //To store Email object to be displayed on Activity Timeline
    @AuraEnabled	Public SObject objEmail;
    
    //To store Email object to be displayed on Activity Timeline
    @AuraEnabled	Public ListEmail objListEmail;
    
    
    //To store final date as a string to be shown on Timeline header
    @AuraEnabled    Public String strDate;
    
    //Icon to be displayed for respective activity
    @AuraEnabled    Public String iconName;
    
    @AuraEnabled    Public String subject;
    
    //Variable to implement custom sorting
    @AuraEnabled    Public DateTime activityDate;
    @AuraEnabled    Public DateTime createdDate;
    
    //To highlight overdue items
    @AuraEnabled    Public String recordClass;
    
    //Id of Activity to create hyperlink in Activity Timeline
    @AuraEnabled    Public String recordId;
    
    //To identify compact layout to be displayed on UI
    @AuraEnabled    Public String recordTypeId;
    
    //To show recordtype name on layout
    @AuraEnabled    Public String recordTypeName;
    
    //To identify if activity is to be shown on Open activity or Activity History
    @AuraEnabled    Public Boolean isPastActivity;
    
    //To identify if activity is overdue
    @AuraEnabled    Public Boolean isOverdue;
    
    //To show activity header sentence
    @AuraEnabled	Public String headerSubjectName;
    
    //To store activity header subject Id 
    @AuraEnabled	Public String headerSubjectId;
    
    //To store activity headerVerb
    @AuraEnabled	Public String headerVerb;
    
    //To store activity type
    @AuraEnabled	Public String activityType;
    
    //List of action buttons
    @AuraEnabled	Public List<String> actionButtonList;
    
	//@AuraEnabled	Public String headerObject;
    @AuraEnabled	Public Map<id,String> mapHeaderWhoIdToName;
    @AuraEnabled	Public Map<id,String> mapHeaderWhatIdToName;
    
    //Store map of email receipient id to name in case email is sent to internal salesforce users, contact or lead
    @AuraEnabled	Public Map<id,String> mapHeaderEmailReceipientIdToName;
    
    @AuraEnabled	Public List<String> toAddressList;
    
    //Store description of task/event as using description in inner query gives invalid query locator error for bulk records
    @AuraEnabled	Public String description;
    
    //Store List of icons to be displayed on Timeline 
    @AuraEnabled	Public List<String> statusIconList = new List<String>();
    
    //Check if user has access to single or mass email
    @AuraEnabled	Public Boolean emailAccess;
    
    //To store uniqueue code for grouping of open activities
    @AuraEnabled    Public String groupingUniqueKey;
    
    //store recurrence properties for task as these are not available in activity history or open activity object
    @AuraEnabled	Public String IsRecurrence;
    @AuraEnabled	Public String RecurrenceRegeneratedType;
    
    //To check if record is archived
    @AuraEnabled	Public Boolean isArchived = false;
    
    //Implement compareTo() method for custom sorting
    public Integer compareTo(Object compareTo) {
        
        ActivityWrapper compareToActivity = (ActivityWrapper)compareTo;
        //For past Activity, activites with no due date will be shown at the bottom
        //If activity date is not set for open activities no due date activities will be at the top
        if(compareToActivity.activityDate == Null){
            if(activityDate == Null){
                if(isPastActivity && compareToActivity.isPastActivity){
                    if (createdDate == compareToActivity.createdDate) return 0;
                    if (createdDate > compareToActivity.createdDate) return -1;
                    return 1;
                }else{
                    if (createdDate == compareToActivity.createdDate) return 0;
                    if (createdDate > compareToActivity.createdDate) return 1;
                    return -1;    
                }
            }else{
                if(isPastActivity && compareToActivity.isPastActivity) return -1;
                return 1;
            }
        }else{
            if(activityDate == Null){
                if(isPastActivity && compareToActivity.isPastActivity){
                    return 1;
                }else{
                    return -1;    
                }
            }
        }
        
        //If activity date is same check for created date
        if (activityDate == compareToActivity.activityDate){
            if(isPastActivity && compareToActivity.isPastActivity){
/* 
                // START sorting based on last modified date
                if (activityDate > system.now() && compareToActivity.activityDate > system.now()) {
                    if(lastModifiedDate > compareToActivity.lastModifiedDate){
                        return 1;
                    }else if(lastModifiedDate < compareToActivity.lastModifiedDate){
                        return -1;
                    }else{
                        return 0;  
                    }   
                }
                // END */
                if (createdDate == compareToActivity.createdDate){
                    if(subject > compareToActivity.subject){
                        return 1;
                    }else if(subject < compareToActivity.subject){
                        return -1;
                    }else{
                        return 0;  
                    }
                } 
                if (createdDate > compareToActivity.createdDate) return -1;
                return 1;
            }else{
                if (createdDate == compareToActivity.createdDate){
                    if(subject > compareToActivity.subject){
                        return -1;
                    }else if(subject < compareToActivity.subject){
                        return 1;
                    }else{
                        return 0;  
                    }
                }
                if (createdDate > compareToActivity.createdDate) return 1;
                return -1;
            }
        } 
        if (activityDate < compareToActivity.activityDate) return 1;
        return -1;        
    }
}