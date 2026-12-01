/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class RecordLifecycleActionManager {
    global RecordLifecycleActionManager() {

    }
    @InvocableMethod(label='Execute Record Lifecycle Action')
    global static void executeRecordLifecycleAction(List<ArdiraSurvey.RecordLifecycleActionManager.RLMParameters> rlmParams) {

    }
global class RLMParameters {
    @InvocableVariable(label='Is New' required=true)
    global Boolean isNew;
    @InvocableVariable(label='Old Record' required=false)
    global SObject oldRecord;
    @InvocableVariable(label='Records' required=true)
    global SObject record;
    global RLMParameters() {

    }
}
}
