/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class GetResource {
    global GetResource() {

    }
    @InvocableMethod(label='CloudFiles: Get Resource Details')
    global static List<cldfs.Resource> execute(List<cldfs.GetResource.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @InvocableVariable(label='Library' required=false)
    global String library;
    @InvocableVariable(label='Resource Id' required=false)
    global String resourceId;
    @InvocableVariable(label='Resource Path' required=false)
    global String resourcePath;
    @InvocableVariable(label='Resource Type' required=false)
    global String resourceType;
    global FlowInput() {

    }
}
}
