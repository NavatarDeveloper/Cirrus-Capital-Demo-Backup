/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class FileReceived {
    @AuraEnabled
    @InvocableVariable(label='Drive ID (of destination)' required=false)
    global String destinationDriveId;
    @AuraEnabled
    @InvocableVariable(label='Library (of destionation)' required=false)
    global String destinationLibrary;
    @AuraEnabled
    @InvocableVariable(label='Resource ID (at destination)' required=false)
    global String destinationResourceId;
    @AuraEnabled
    @InvocableVariable(label='File Request ID' required=false)
    global String fileRequestId;
    @AuraEnabled
    @InvocableVariable(label='File Request Name' required=false)
    global String fileRequestName;
    @AuraEnabled
    @InvocableVariable(label='ID' required=false)
    global String id;
    @AuraEnabled
    @InvocableVariable(label='Link Hash' required=false)
    global String linkHash;
    @AuraEnabled
    @InvocableVariable(label='Link ID' required=false)
    global String linkId;
    @AuraEnabled
    @InvocableVariable(label='Link Url' required=false)
    global String linkUrl;
    @AuraEnabled
    @InvocableVariable(label='Name' required=false)
    global String name;
    @AuraEnabled
    @InvocableVariable(label='Uploaded At' required=false)
    global Datetime uploadedAt;
    @AuraEnabled
    @InvocableVariable(label='Uploader Email' required=false)
    global String uploaderEmail;
    global FileReceived() {

    }
}
