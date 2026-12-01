/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CreateContentVersionBatch {
    global CreateContentVersionBatch() {

    }
    @InvocableMethod(label='CloudFiles: Create Salesforce Files (Batch)')
    global static void execute(List<cldfs.CreateContentVersionBatch.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Files (Deprecated)' required=false)
    global List<cldfs.CreateContentVersionFlowInput> files;
    @InvocableVariable(label='Salesforce Record Id' required=false)
    global String recordId;
    @InvocableVariable(label='Files' required=false)
    global List<cldfs.Resource> resources;
    global FlowInput() {

    }
}
}
