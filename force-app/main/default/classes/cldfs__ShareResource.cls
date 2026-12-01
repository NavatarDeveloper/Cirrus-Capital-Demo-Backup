/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class ShareResource {
    global ShareResource() {

    }
    @InvocableMethod(label='CloudFiles: Share with Community User')
    global static List<cldfs.Attachment> execute(List<cldfs.ShareResource.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='Library' required=false)
    global String library;
    @InvocableVariable(label='Salesforce Record Id / User Id / Group Id' required=false)
    global String recordId;
    @InvocableVariable(label='Resource Id' required=false)
    global String resourceId;
    @InvocableVariable(label='Resource Type' required=false)
    global String resourceType;
    global FlowInput() {

    }
}
}
