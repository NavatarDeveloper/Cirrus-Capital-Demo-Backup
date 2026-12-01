/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class FileViewed {
    @AuraEnabled
    @InvocableVariable(label='Downloaded' required=false)
    global Boolean downloaded;
    @AuraEnabled
    @InvocableVariable(label='Viewed By' required=false)
    global String Email;
    @AuraEnabled
    @InvocableVariable(label='Link' required=false)
    global cldfs.Link Link;
    @AuraEnabled
    @InvocableVariable(label='Salesforce Record Id' required=false)
    global String RecordId;
    @AuraEnabled
    @InvocableVariable(label='Resource' required=false)
    global cldfs.Resource Resource;
    @AuraEnabled
    @InvocableVariable(label='Time Spent (In Seconds)' required=false)
    global Double TimeSpent;
    global FileViewed() {

    }
}
