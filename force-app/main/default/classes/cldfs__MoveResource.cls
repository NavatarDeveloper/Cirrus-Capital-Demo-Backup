/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class MoveResource {
    global MoveResource() {

    }
    @InvocableMethod(label='CloudFiles: Move Resource')
    global static void execute(List<cldfs.MoveResource.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Destination' required=false)
    global String destinationId;
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='Library' required=false)
    global String library;
    @InvocableVariable(label='Resource Id' required=false)
    global String resourceId;
    @InvocableVariable(label='Resource Type' required=false)
    global String resourceType;
    global FlowInput() {

    }
}
}
