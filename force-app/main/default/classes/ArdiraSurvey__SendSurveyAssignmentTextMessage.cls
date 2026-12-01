/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class SendSurveyAssignmentTextMessage {
    global SendSurveyAssignmentTextMessage() {

    }
    @InvocableMethod(label='Send Survey Assignment SMS')
    global static void sendAssignmentTextMessage(List<ArdiraSurvey.SendSurveyAssignmentTextMessage.InvitationParameters> invitationParameter) {

    }
global class InvitationParameters {
    @InvocableVariable(label='Mobile Number' required=true)
    global String phoneNumber;
    @InvocableVariable(label='SMS Title' required=true)
    global String surveyAssignmentMessage;
    @InvocableVariable(label='Record Edit URL' required=true)
    global String surveyResponseURL;
    global InvitationParameters() {

    }
}
}
