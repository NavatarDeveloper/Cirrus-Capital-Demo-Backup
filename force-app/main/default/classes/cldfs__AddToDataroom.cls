/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class AddToDataroom {
    global AddToDataroom() {

    }
    @InvocableMethod(label='CloudFiles: Add to Dataroom')
    global static void execute(List<cldfs.AddToDataroom.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Dataroom Id' required=false)
    global String dataroomId;
    @InvocableVariable(label='File Requests' required=false)
    global List<cldfs.FileRequest> fileRequests;
    @InvocableVariable(label='Resources' required=false)
    global List<cldfs.Resource> resources;
    global FlowInput() {

    }
}
}
