/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class SalesforceFilesAttached {
    @AuraEnabled
    @InvocableVariable(label='Content Document Ids' required=false)
    global List<Id> ContentDocumentIds;
    @AuraEnabled
    @InvocableVariable(label='Files' required=false)
    global List<cldfs.SalesforceFile> Files;
    @AuraEnabled
    @InvocableVariable(label='Parent Id' required=false)
    global String ParentId;
    @AuraEnabled
    @InvocableVariable(label='Parent Type' required=false)
    global String ParentType;
    global SalesforceFilesAttached() {

    }
}
