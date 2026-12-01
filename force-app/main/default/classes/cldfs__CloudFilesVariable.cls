/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CloudFilesVariable {
    @AuraEnabled
    @InvocableVariable(label='Variable Name' required=false)
    global String key;
    @AuraEnabled
    @InvocableVariable(label='Value (Collection)' required=false)
    global List<cldfs.CloudFilesVariable> valueCollection;
    @AuraEnabled
    @InvocableVariable(label='Value (String)' required=false)
    global String valueString;
    global CloudFilesVariable() {

    }
}
