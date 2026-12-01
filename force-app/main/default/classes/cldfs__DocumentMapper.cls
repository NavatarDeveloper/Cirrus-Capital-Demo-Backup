/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class DocumentMapper {
    global DocumentMapper() {

    }
    @InvocableMethod(label='CloudFiles: Document Mapper')
    global static void execute(List<cldfs.DocumentMapper.FlowInput> inputs) {

    }
global class FlowInput {
    @InvocableVariable(label='Config Id' required=false)
    global String configId;
    @InvocableVariable(label='Record Id' required=false)
    global String recordId;
    @InvocableVariable(label='Resource' required=false)
    global cldfs.Resource resource;
    global FlowInput() {

    }
}
}
