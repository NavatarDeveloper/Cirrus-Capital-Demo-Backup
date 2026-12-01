/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CreateFileRequest {
    global CreateFileRequest() {

    }
    @InvocableMethod(label='CloudFiles: Create File Request')
    global static List<cldfs.FileRequest> execute(List<cldfs.CreateFileRequest.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Description' required=false)
    global String description;
    @InvocableVariable(label='Destination Folder Id' required=false)
    global String destinationId;
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='Library' required=false)
    global String library;
    @InvocableVariable(label='Name' required=false)
    global String name;
    global FlowInput() {

    }
}
}
