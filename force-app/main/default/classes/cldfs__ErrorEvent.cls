/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class ErrorEvent {
    @AuraEnabled
    @InvocableVariable( required=false)
    global cldfs.DatasetCreatedError DatasetCreatedError;
    @AuraEnabled
    @InvocableVariable( required=false)
    global cldfs.DocumentMapperRunError DocumentMapperRunError;
    @AuraEnabled
    @InvocableVariable( required=false)
    global cldfs.DocumentProcessedError DocumentProcessedError;
    @AuraEnabled
    @InvocableVariable(label='Error Event Type' required=false)
    global String ErrorEventType;
    @AuraEnabled
    @InvocableVariable(label='Error Reason' required=false)
    global String ErrorReason;
    @AuraEnabled
    @InvocableVariable( required=false)
    global cldfs.ResourceUpdateError ResourceUpdateError;
    @AuraEnabled
    @InvocableVariable( required=false)
    global cldfs.SalesforceFileCopiedError SalesforceFileCopiedError;
    global ErrorEvent() {

    }
}
