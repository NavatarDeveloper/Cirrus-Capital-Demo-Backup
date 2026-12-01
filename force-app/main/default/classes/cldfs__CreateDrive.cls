/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CreateDrive {
    global CreateDrive() {

    }
    @InvocableMethod(label='CloudFiles: Create SharePoint Drive')
    global static List<cldfs.Drive> execute(List<cldfs.CreateDrive.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Drive Name' required=false)
    global String name;
    @InvocableVariable(label='Site Id' required=false)
    global String siteId;
    global FlowInput() {

    }
}
}
