/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class DocGenParams {
    @AuraEnabled
    @InvocableVariable(label='Enable Filling PDF Form Fields' description='Only applicable when LockPdf is true or PdfOwnerPassword is provided' required=false)
    global Boolean AllowFillingPdfFormFields;
    @AuraEnabled
    @InvocableVariable(label='Enable PDF Printing' description='Only applicable when LockPdf is true or PdfOwnerPassword is provided' required=false)
    global Boolean AllowPdfPrinting;
    @AuraEnabled
    @InvocableVariable(label='Disable PDF Editing (TRUE/FALSE)' required=false)
    global Boolean LockPdf;
    @AuraEnabled
    @InvocableVariable(label='PDF Editor Password' required=false)
    global String PdfOwnerPassword;
    @AuraEnabled
    @InvocableVariable(label='PDF View Password' required=false)
    global String PdfViewPassword;
    @AuraEnabled
    @InvocableVariable(label='Retention (in minutes)' description='If provided, the document will be deleted after the specified number of minutes' required=false)
    global Integer Retention;
    global DocGenParams() {

    }
}
