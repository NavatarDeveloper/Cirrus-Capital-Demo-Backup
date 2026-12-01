/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class ProcessDocument {
    global ProcessDocument() {

    }
    @InvocableMethod(label='CloudFiles: Process Document using AI')
    global static void execute(List<cldfs.ProcessDocument.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Agents' required=false)
    global List<String> agents;
    @InvocableVariable(label='Context' required=false)
    global String context;
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='File Id' required=false)
    global String fileId;
    @InvocableVariable(label='Instructions (Optional)' required=false)
    global String instructions;
    @InvocableVariable(label='Library' description='One of cloudfiles, google, sharepoint, onedrive, box, dropbox' required=false)
    global String library;
    @InvocableVariable(label='Pages to process (Optional)' required=false)
    global String pagesToProcess;
    global FlowInput() {

    }
}
}
