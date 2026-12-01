/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class SendSMS {
    global SendSMS() {

    }
    @InvocableMethod(label='Send Survey SMS')
    global static void sendSurveySMS(List<ArdiraSurvey.SendSMS.SMSParameters> params) {

    }
global class SMSParameters {
    @InvocableVariable(label='Mobile Number' required=true)
    global String mobileNumber;
    @InvocableVariable(label='Provider' required=true)
    global String provider;
    @InvocableVariable(label='Survey Result Id' required=true)
    global Id recordId;
    @InvocableVariable(label='Response URL' required=true)
    global String responseUrl;
    @InvocableVariable(label='Text Message to Send' required=true)
    global String textMessageToSend;
    global SMSParameters() {

    }
}
}
