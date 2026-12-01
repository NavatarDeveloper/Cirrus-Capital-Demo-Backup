/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CreateContentDocumentLink {
    global CreateContentDocumentLink() {

    }
    @InvocableMethod(label='CloudFiles: Create File Connect Files')
    global static List<ContentDocumentLink> execute(List<cldfs.CreateContentDocumentLink.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='External Data Source Name' required=false)
    global String externalDataSourceName;
    @InvocableVariable(label='File Connect Resource Id' required=false)
    global String fileConnectResourceId;
    @InvocableVariable(label='Name' required=false)
    global String name;
    @InvocableVariable(label='Salesforce Object Id' required=false)
    global String salesforceObjectId;
    global FlowInput() {

    }
}
}
