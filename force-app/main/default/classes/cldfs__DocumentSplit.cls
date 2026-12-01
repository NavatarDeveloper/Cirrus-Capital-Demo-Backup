/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class DocumentSplit {
    @AuraEnabled
    @InvocableVariable(label='Content Version Ids' required=false)
    global List<String> ContentVersionIds;
    @AuraEnabled
    @InvocableVariable(label='Context' required=false)
    global String Context;
    @AuraEnabled
    @InvocableVariable(label='Files' required=false)
    global List<cldfs.Resource> Files;
    @AuraEnabled
    @InvocableVariable(label='Record Id' required=false)
    global String RecordId;
    global DocumentSplit() {

    }
}
