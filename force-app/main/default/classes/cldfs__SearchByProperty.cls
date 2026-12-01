/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class SearchByProperty {
    global SearchByProperty() {

    }
    @InvocableMethod(label='CloudFiles: Search by Resource Metadata')
    global static List<cldfs.ResourceList> execute(List<cldfs.SearchByProperty.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Condition (AND/OR)' required=false)
    global String conditionString;
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='Library' required=false)
    global String library;
    @InvocableVariable(label='Properties' required=false)
    global List<cldfs.CloudFilesVariable> payload;
    @InvocableVariable(label='Property Name' required=false)
    global String property;
    @InvocableVariable(label='Value' required=false)
    global String value;
    global FlowInput() {

    }
}
}
