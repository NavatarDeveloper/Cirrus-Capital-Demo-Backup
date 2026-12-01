/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CreateContentVersionFlowInput {
    @AuraEnabled
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @AuraEnabled
    @InvocableVariable(label='File Id' required=false)
    global String id;
    @AuraEnabled
    @InvocableVariable(label='Library' description='One of cloudfiles, google, sharepoint, onedrive, box, dropbox' required=false)
    global String library;
    global CreateContentVersionFlowInput() {

    }
}
