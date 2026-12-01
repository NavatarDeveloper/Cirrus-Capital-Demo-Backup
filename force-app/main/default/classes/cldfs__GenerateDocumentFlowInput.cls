/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class GenerateDocumentFlowInput {
    @AuraEnabled
    @InvocableVariable(label='CloudFiles Variables' required=false)
    global List<cldfs.CloudFilesVariable> cloudFilesVariables;
    @AuraEnabled
    @InvocableVariable(label='Destination' required=false)
    global cldfs.Resource destination;
    @AuraEnabled
    @InvocableVariable(label='Document Type (docx / pdf)' required=false)
    global String documentType;
    @AuraEnabled
    @InvocableVariable(label='Parameters' required=false)
    global cldfs.DocGenParams params;
    @AuraEnabled
    @InvocableVariable(label='Record ID' required=false)
    global String recordId;
    @AuraEnabled
    @InvocableVariable(label='Template' required=false)
    global String templateId;
    global GenerateDocumentFlowInput() {

    }
}
