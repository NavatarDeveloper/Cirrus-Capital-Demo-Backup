/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class ContentVersionCreatedBatch {
    @AuraEnabled
    @InvocableVariable(label='Content Version Ids' required=false)
    global List<String> ContentVersionIds;
    @AuraEnabled
    @InvocableVariable(label='Created Content Versions' required=false)
    global List<cldfs.ContentVersionCreated> ContentVersionsCreated;
    @AuraEnabled
    @InvocableVariable(label='Parent Id' required=false)
    global String ParentId;
    global ContentVersionCreatedBatch() {

    }
}
