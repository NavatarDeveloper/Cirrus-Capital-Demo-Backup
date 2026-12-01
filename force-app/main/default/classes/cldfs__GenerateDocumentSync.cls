/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class GenerateDocumentSync {
    global GenerateDocumentSync() {

    }
    @InvocableMethod(label='CloudFiles: Generate Document (Sync)')
    global static List<cldfs.GeneratedDocument> execute(List<cldfs.GenerateDocumentSync.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='CloudFiles Variables' required=false)
    global List<cldfs.CloudFilesVariable> cloudFilesVariables;
    @InvocableVariable(label='Destination' required=false)
    global cldfs.Resource destination;
    @InvocableVariable(label='Document Type (docx / pptx / pdf)' required=false)
    global String documentType;
    @InvocableVariable(label='Parameters' required=false)
    global cldfs.DocGenParams params;
    @InvocableVariable(label='Record ID' required=false)
    global String recordId;
    @InvocableVariable(label='Template' required=false)
    global String templateId;
    global FlowInput() {

    }
}
}
