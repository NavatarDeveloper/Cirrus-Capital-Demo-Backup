/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class GetEventDetails {
    global GetEventDetails() {

    }
    @InvocableMethod(label='CloudFiles: Get Event Details')
    global static List<cldfs.Event> GetEventDetails(List<cldfs.GetEventDetails.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Event (Platform Event)' required=false)
    global cldfs__CloudFiles_Event__e event;
    @InvocableVariable(label='Event (Custom Object)' required=false)
    global cldfs__CloudFilesEvent__c eventCustomObj;
    global FlowInput() {

    }
}
}
