/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CopyResources {
    global CopyResources() {

    }
    @InvocableMethod(label='CloudFiles: Copy Resources')
    global static void execute(List<cldfs.CopyResources.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Destination Drive Id' required=false)
    global String destinationDriveId;
    @InvocableVariable(label='Destination Folder Id' required=false)
    global String destinationFolderId;
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='Library' required=false)
    global String library;
    @InvocableVariable(label='Record Id' required=false)
    global String recordId;
    @InvocableVariable(label='File/Folder Ids' required=false)
    global List<String> resourceIds;
    global FlowInput() {

    }
}
}
