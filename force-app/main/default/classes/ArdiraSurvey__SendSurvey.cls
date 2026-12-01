/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class SendSurvey {
    global SendSurvey() {

    }
    @InvocableMethod(label='Send Survey')
    global static void sendSurvey(List<ArdiraSurvey.SendSurvey.SurveyParameters> params) {

    }
global class SurveyParameters {
    @InvocableVariable(label='Assigned To' description='Contact Id, User Id or Email Address' required=true)
    global String assignedTo;
    @InvocableVariable(label='Dispatch at Future Time' description='Specify the future date and time when the survey should be sent out for responses. If left unset, the survey will be dispatched immediately. To enable sending surveys at a future date and time, configure a scheduled job using the Apex class SurveyDispatchSchedulable.' required=false)
    global Datetime dispatchAtTime;
    @InvocableVariable(label='Survey' description='Name or Id of the survey' required=true)
    global String survey;
    @InvocableVariable(label='Target Id' description='Id of the record to be associated with the survey' required=false)
    global Id targetId;
    global SurveyParameters() {

    }
}
}
