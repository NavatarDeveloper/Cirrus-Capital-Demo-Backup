/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class AssignSurveyBatchable implements Database.Batchable<SObject>, Database.Stateful {
    global List<String> errorMessages;
    global AssignSurveyBatchable(Id surveyId, List<Id> targetIds, List<Id> assigneeIds, List<String> assigneeEmails, String assigneeType) {

    }
    global AssignSurveyBatchable(Id surveyId, List<Id> targetIds, List<Id> assigneeIds, List<String> assigneeEmails, String assigneeType, Datetime dispatchAtTime) {

    }
    global AssignSurveyBatchable(Id surveyId, List<Id> targetIds, List<Id> assigneeIds, List<String> assigneeEmails, String assigneeType, Datetime dispatchAtTime, Date dueDate) {

    }
    global AssignSurveyBatchable(Id surveyId, List<Id> targetIds, Map<Id,Id> additionalTargetIdsMap, List<Id> assigneeIds, List<String> assigneeEmails, String assigneeType, Datetime dispatchAtTime, Date dueDate) {

    }
    global AssignSurveyBatchable(Id surveyId, List<Id> targetIds, Map<Id,Id> additionalTargetIdsMap, List<Id> assigneeIds, List<String> assigneeEmails, String assigneeType, Datetime dispatchAtTime, Date dueDate, Boolean doNotResend) {

    }
    global AssignSurveyBatchable(Id surveyId, List<Id> targetIds, Map<Id,Id> additionalTargetIdsMap, List<Id> assigneeIds, List<String> assigneeEmails, String assigneeType, Datetime dispatchAtTime, Date dueDate, Boolean doNotResend, String sendSMSField) {

    }
    global AssignSurveyBatchable(Id surveyId, List<Id> targetIds, Map<Id,List<ArdiraSurvey.SurveyResultDAO.Stakeholder>> additionalStakeholdersByTargetId, Map<Id,Id> additionalTargetIdsMap, List<Id> assigneeIds, List<String> assigneeEmails, String assigneeType, List<Datetime> dispatchAtTimes, Date dueDate, Boolean doNotResend, String sendSMSField) {

    }
    global AssignSurveyBatchable(Id surveyId, List<Id> targetIds, Map<Id,List<ArdiraSurvey.SurveyResultDAO.Stakeholder>> additionalStakeholdersByTargetId, Map<Id,Id> additionalTargetIdsMap, List<Id> assigneeIds, List<String> assigneeEmails, String assigneeType, Datetime dispatchAtTime, Date dueDate, Boolean doNotResend, String sendSMSField) {

    }
    global void execute(Database.BatchableContext BC, List<SObject> scope) {

    }
    global void finish(Database.BatchableContext BC) {

    }
    global System.Iterable start(Database.BatchableContext BC) {
        return null;
    }
}
