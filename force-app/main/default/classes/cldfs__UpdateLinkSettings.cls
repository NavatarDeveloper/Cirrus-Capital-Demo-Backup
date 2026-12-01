/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class UpdateLinkSettings {
    global UpdateLinkSettings() {

    }
    @InvocableMethod(label='CloudFiles: Update Link Settings')
    global static void execute(List<cldfs.UpdateLinkSettings.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Allow Downloading' required=false)
    global Boolean allowDownloading;
    @InvocableVariable(label='Allowed Domains' required=false)
    global List<String> allowedDomains;
    @InvocableVariable(label='Allowed Emails' required=false)
    global List<String> allowedEmails;
    @InvocableVariable(label='Enable Email Verification' required=false)
    global Boolean enableEmailVerification;
    @InvocableVariable(label='Disable' required=false)
    global Boolean isDisabled;
    @InvocableVariable(label='Link Id' required=false)
    global String linkId;
    @InvocableVariable(label='Password' required=false)
    global String password;
    global FlowInput() {

    }
}
}
