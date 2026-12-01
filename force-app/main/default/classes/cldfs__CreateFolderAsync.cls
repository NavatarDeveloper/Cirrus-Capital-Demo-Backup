/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CreateFolderAsync {
    global CreateFolderAsync() {

    }
    @InvocableMethod(label='CloudFiles: Create Folder(Async)')
    global static List<String> execute(List<cldfs.CreateFolderAsync.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='Folder Name' required=false)
    global String folderName;
    @InvocableVariable(label='Library' required=false)
    global String library;
    @InvocableVariable(label='Parent Folder Id' required=false)
    global String parentFolderId;
    global FlowInput() {

    }
}
}
