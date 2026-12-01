/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class QueryDocumentBatch {
    global QueryDocumentBatch() {

    }
    @InvocableMethod(label='CloudFiles: Query Document/Dataset (Batch)')
    global static List<cldfs.QueryDocumentBatch.FlowOutput> execute(List<cldfs.QueryDocumentBatch.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Agent' required=false)
    global String agent;
    @InvocableVariable(label='Dataset Id' required=false)
    global String datasetId;
    @InvocableVariable(label='Processed Document Id' required=false)
    global String processedDocumentId;
    @InvocableVariable(label='Prompts' required=false)
    global List<cldfs.QueryDocumentPrompt> prompts;
    global FlowInput() {

    }
}
global class FlowOutput {
    @InvocableVariable(label='Prompts' required=false)
    global List<cldfs.QueryDocumentPrompt> prompts;
    global FlowOutput() {

    }
}
}
