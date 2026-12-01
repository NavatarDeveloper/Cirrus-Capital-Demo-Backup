/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class GetResourceProperty {
    global GetResourceProperty() {

    }
    @InvocableMethod(label='CloudFiles: Get Resource Property')
    global static List<String> execute(List<cldfs.GetResourceProperty.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Property Name' required=false)
    global String name;
    @InvocableVariable(label='Resource' required=false)
    global cldfs.Resource resource;
    @InvocableVariable(label='Type(Optional)' required=false)
    global String type;
    global FlowInput() {

    }
}
}
