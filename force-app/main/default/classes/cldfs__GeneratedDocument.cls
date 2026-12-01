/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class GeneratedDocument {
    @AuraEnabled
    @InvocableVariable(label='Content Version Id' required=false)
    global String contentVersionId;
    @AuraEnabled
    @InvocableVariable(label='Download Url' required=false)
    global String downloadUrl;
    @AuraEnabled
    @InvocableVariable(label='Document' required=false)
    global cldfs.Resource file;
    @AuraEnabled
    @InvocableVariable(label='Document Name' required=false)
    global String name;
    @AuraEnabled
    @InvocableVariable(label='Preview Url' required=false)
    global String previewUrl;
    global GeneratedDocument(String name, String downloadUrl, cldfs.Resource file) {

    }
    global GeneratedDocument(String name, String downloadUrl, String contentVersionId) {

    }
}
