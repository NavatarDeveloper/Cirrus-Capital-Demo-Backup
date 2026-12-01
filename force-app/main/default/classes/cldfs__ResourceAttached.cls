/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class ResourceAttached {
    @AuraEnabled
    @InvocableVariable(label='Object Type' required=false)
    global String ObjectType;
    @AuraEnabled
    @InvocableVariable(label='Salesforce Record Id' required=false)
    global String RecordId;
    @AuraEnabled
    @InvocableVariable(label='Resource' required=false)
    global cldfs.Resource Resource;
    global ResourceAttached() {

    }
}
