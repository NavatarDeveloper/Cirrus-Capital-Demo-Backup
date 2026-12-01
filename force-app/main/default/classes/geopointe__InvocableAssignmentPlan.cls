/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class InvocableAssignmentPlan {
    global InvocableAssignmentPlan() {

    }
    @InvocableMethod(label='Assign Records' description='Assign records using specified assignment plans')
    global static List<String> assignRecords(List<geopointe.InvocableAssignmentPlan.AssignRecordsInput> inputs) {
        return null;
    }
global class AssignRecordsInput {
    @InvocableVariable(label='Assignment Plan IDs' description='List of Assignment Plan IDs to be processed' required=true)
    global List<Id> assignmentPlanIds;
    @InvocableVariable(label='Record IDs' description='List of record IDs to be assigned' required=true)
    global List<Id> recordIds;
    global AssignRecordsInput() {

    }
}
global class InvocableAssignmentException extends Exception {
}
}
