/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class UpdatePermissions {
    global UpdatePermissions() {

    }
    @InvocableMethod(label='CloudFiles: Update Permissions')
    global static void execute(List<cldfs.UpdatePermissions.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Action (grant/revoke)' required=false)
    global String action;
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='Emails or Site Group Names' required=false)
    global List<String> emails;
    @InvocableVariable(label='Library' required=false)
    global String library;
    @InvocableVariable(label='Resource Id' required=false)
    global String resourceId;
    @InvocableVariable(label='Resource Ids' required=false)
    global List<String> resourceIds;
    @InvocableVariable(label='Resource Type' required=false)
    global String resourceType;
    @InvocableVariable(label='Access Level (read/write)' required=false)
    global String role;
    @InvocableVariable(label='Salesforce Only' required=false)
    global Boolean salesforceOnly;
    @InvocableVariable(label='Salesforce User or Group Ids' required=false)
    global List<String> salesorceUserOrGroupIds;
    global FlowInput() {

    }
}
}
