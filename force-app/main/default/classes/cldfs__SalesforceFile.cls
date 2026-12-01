/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class SalesforceFile {
    @AuraEnabled
    @InvocableVariable(label='Extension' required=false)
    global String Extension;
    @AuraEnabled
    @InvocableVariable(label='Id' required=false)
    global String Id;
    @AuraEnabled
    @InvocableVariable(label='Name' required=false)
    global String Name;
    @AuraEnabled
    @InvocableVariable(label='Size' required=false)
    global Integer Size;
    global SalesforceFile(Id fileId, String Name, String extension, Integer fileSize) {

    }
}
