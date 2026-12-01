/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class SetResourceProperty {
    global SetResourceProperty() {

    }
    @InvocableMethod(label='CloudFiles: Set Resource Property')
    global static void execute(List<cldfs.SetResourceProperty.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Property Name' required=false)
    global String name;
    @InvocableVariable(label='Properties' required=false)
    global String properties;
    @InvocableVariable(label='Resource' required=false)
    global cldfs.Resource resource;
    @InvocableVariable(label='Value' required=false)
    global String value;
    global FlowInput() {

    }
}
}
