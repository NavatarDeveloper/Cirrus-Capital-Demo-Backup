/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class MergeDocumentsSync {
    global MergeDocumentsSync() {

    }
    @InvocableMethod(label='CloudFiles: Merge Documents (Sync)')
    global static List<cldfs.GeneratedDocument> execute(List<cldfs.MergeDocumentsSync.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Destination' required=false)
    global cldfs.Resource destination;
    @InvocableVariable(label='File Name' required=false)
    global String fileName;
    @InvocableVariable(label='Resources' required=false)
    global List<cldfs.Resource> resources;
    global FlowInput() {

    }
}
}
