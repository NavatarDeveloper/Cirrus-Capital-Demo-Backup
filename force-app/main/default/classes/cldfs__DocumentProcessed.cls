/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class DocumentProcessed {
    @AuraEnabled
    @InvocableVariable(label='Context' required=false)
    global String Context;
    @AuraEnabled
    @InvocableVariable(label='Processed File Details' required=false)
    global cldfs.Resource File;
    @AuraEnabled
    @InvocableVariable(label='Processed Document Id' required=false)
    global String ProcessedDocumentId;
    global DocumentProcessed() {

    }
}
