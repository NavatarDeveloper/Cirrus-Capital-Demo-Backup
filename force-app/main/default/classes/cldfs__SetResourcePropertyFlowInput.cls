/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class SetResourcePropertyFlowInput {
    @AuraEnabled
    @InvocableVariable(label='Resource' required=false)
    global cldfs.Resource resource;
    @AuraEnabled
    @InvocableVariable(label='Updates' required=false)
    global List<cldfs.CloudFilesVariable> updates;
    global SetResourcePropertyFlowInput() {

    }
}
