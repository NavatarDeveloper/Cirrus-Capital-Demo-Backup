/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CreateContentVersion {
    global CreateContentVersion() {

    }
    @InvocableMethod(label='CloudFiles: Create Salesforce File')
    global static void execute(List<cldfs.CreateContentVersion.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='File Id' required=false)
    global String fileId;
    @InvocableVariable(label='Library' description='One of cloudfiles, google, sharepoint, onedrive, box, dropbox' required=false)
    global String library;
    @InvocableVariable(label='Salesforce Record Id' required=false)
    global String recordId;
    global FlowInput() {

    }
}
}
