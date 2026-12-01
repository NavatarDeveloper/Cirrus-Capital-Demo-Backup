/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class DatasetCreatedError {
    @AuraEnabled
    @InvocableVariable(label='Context' required=false)
    global String context;
    @AuraEnabled
    @InvocableVariable(label='Dataset Name' required=false)
    global String name;
    @AuraEnabled
    @InvocableVariable(label='Resources' required=false)
    global List<cldfs.Resource> resources;
    global DatasetCreatedError() {

    }
}
