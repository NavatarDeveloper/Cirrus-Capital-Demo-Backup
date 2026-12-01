/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class clientDataBatch implements Database.AllowsCallouts, Database.Batchable<SObject>, Database.Stateful {
    global navpeII.clientDataBatch.clientDataHistory clntData;
    global Map<String,User> mapUserdetail;
    global String noOfDays;
    global String sfdcEndPoint;
    global static String smtpEndPoint;
    global Set<String> userSet;
    global clientDataBatch(String noOfDays) {

    }
    global static String createSMTPBody(String emailsubject, String emailBody) {
        return null;
    }
    global navpeII.clientDataBatch.userDetailInfo createUserdetail(String usId) {
        return null;
    }
    global static void emailFromSMTP(String reqbdy) {

    }
    global static void exceptionEmail(String exMessage, Integer exLineNo) {

    }
    global void execute(Database.BatchableContext BC, List<LoginHistory> loginhstry) {

    }
    global void finish(Database.BatchableContext BC) {

    }
    global void postForLgnHstry(String reqBody) {

    }
    global Database.QueryLocator start(Database.BatchableContext BC) {
        return null;
    }
global class Address {
    global String address;
    global String name;
    global Address() {

    }
}
global class bodyParts {
    global String content;
    global String content_type;
    global String encoding;
    global bodyParts() {

    }
}
global class clientDataHistory {
    global Boolean isBatches;
    global List<navpeII.clientDataBatch.usrLoginHistory> lgnHistory;
    global String orgId;
    global List<navpeII.clientDataBatch.orgLicenseDetail> orgLicenses;
    global clientDataHistory() {

    }
}
global class msgBody {
    global List<navpeII.clientDataBatch.bodyParts> parts;
    global msgBody() {

    }
}
global class orgLicenseDetail {
    global String orglicenseName;
    global Integer orgTotalLicenses;
    global Integer orgUsedLicenses;
    global orgLicenseDetail() {

    }
}
global class recipientsDetails {
    global List<navpeII.clientDataBatch.Address> to;
    global recipientsDetails() {

    }
}
global class senderDetails {
    global navpeII.clientDataBatch.Address fromDetail;
    global senderDetails() {

    }
}
global class smtpRequest {
    global navpeII.clientDataBatch.msgBody body;
    global String channel;
    global navpeII.clientDataBatch.senderDetails originator;
    global navpeII.clientDataBatch.recipientsDetails recipients;
    global String subject;
    global smtpRequest() {

    }
}
global class userDetailInfo {
    global Boolean usrActive;
    global String usrId;
    global String usrName;
    global String usrUserEmail;
    global String usrUserName;
    global String usrUserProfileUserLicenseName;
    global userDetailInfo() {

    }
}
global class usrLoginHistory {
    global String loginHistoryId;
    global navpeII.clientDataBatch.userDetailInfo userInfo;
    global String usrApplication;
    global String usrBrowser;
    global Datetime usrLoginTime;
    global String usrSourceIp;
    global usrLoginHistory() {

    }
}
}
