/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class ContentVersionCreated {
    @AuraEnabled
    @InvocableVariable(label='Content Version Id' required=false)
    global String ContentVersionId;
    @AuraEnabled
    @InvocableVariable(label='Copied File' required=false)
    global cldfs.Resource File;
    @AuraEnabled
    @InvocableVariable(label='File Name' required=false)
    global String FileName;
    @AuraEnabled
    @InvocableVariable(label='Parent Id' required=false)
    global String ParentId;
    global ContentVersionCreated() {

    }
}
