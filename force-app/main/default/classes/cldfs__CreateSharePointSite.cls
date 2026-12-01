/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CreateSharePointSite {
    global CreateSharePointSite() {

    }
    @InvocableMethod(label='CloudFiles: Create SharePoint Site')
    global static List<cldfs.SharePointSite> execute(List<cldfs.CreateSharePointSite.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Description' required=false)
    global String description;
    @InvocableVariable(label='Design Id' required=false)
    global String designId;
    @InvocableVariable(label='Language Code' required=false)
    global Integer languageCode;
    @InvocableVariable(label='Site Name' required=false)
    global String name;
    @InvocableVariable(label='Template Id' required=false)
    global String templateId;
    @InvocableVariable(label='Site URL' required=false)
    global String url;
    global FlowInput() {

    }
}
}
