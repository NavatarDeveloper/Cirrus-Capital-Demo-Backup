/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class QueryDocument {
    global QueryDocument() {

    }
    @InvocableMethod(label='CloudFiles: Query Document/Dataset')
    global static List<String> execute(List<cldfs.QueryDocument.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Agent' required=false)
    global String agent;
    @InvocableVariable(label='Dataset Id' required=false)
    global String datasetId;
    @InvocableVariable(label='Processed Document Id' required=false)
    global String processedDocumentId;
    @InvocableVariable(label='Query' required=false)
    global String query;
    global FlowInput() {

    }
}
}
