/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CreateDataset {
    global CreateDataset() {

    }
    @InvocableMethod(label='CloudFiles: Create Dataset')
    global static void execute(List<cldfs.CreateDataset.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Context' required=false)
    global String context;
    @InvocableVariable(label='Description' required=false)
    global String description;
    @InvocableVariable(label='Name' required=false)
    global String name;
    @InvocableVariable(label='Resources' required=false)
    global List<cldfs.Resource> resources;
    global FlowInput() {

    }
}
}
