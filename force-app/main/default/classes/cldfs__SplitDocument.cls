/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class SplitDocument {
    global SplitDocument() {

    }
    @InvocableMethod(label='CloudFiles: Split Document using AI')
    global static void execute(List<cldfs.SplitDocument.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Context' required=false)
    global String context;
    @InvocableVariable(label='Destination' required=false)
    global cldfs.Resource destination;
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='File Id' required=false)
    global String fileId;
    @InvocableVariable(label='Instructions (Optional)' required=false)
    global String instructions;
    @InvocableVariable(label='Library' description='One of salesforce, cloudfiles, google, sharepoint, onedrive, box, dropbox, s3, azure' required=false)
    global String library;
    global FlowInput() {

    }
}
}
