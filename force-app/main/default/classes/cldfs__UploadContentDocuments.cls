/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class UploadContentDocuments {
    global UploadContentDocuments() {

    }
    @InvocableMethod(label='CloudFiles: Copy Salesforce Files')
    global static void execute(List<cldfs.UploadContentDocuments.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Content Document Ids' required=false)
    global List<Id> ContentDocumentIds;
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='Folder Id' required=false)
    global String folderId;
    @InvocableVariable(label='Library' description='One of cloudfiles, google, sharepoint, onedrive, box, dropbox' required=false)
    global String library;
    @InvocableVariable(label='Salesforce Record Id(Optional)' required=false)
    global String recordId;
    global FlowInput() {

    }
}
}
