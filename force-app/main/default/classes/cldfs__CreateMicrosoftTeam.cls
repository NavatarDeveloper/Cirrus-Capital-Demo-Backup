/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class CreateMicrosoftTeam {
    global CreateMicrosoftTeam() {

    }
    @InvocableMethod(label='CloudFiles: Create Microsoft Team')
    global static List<String> execute(List<cldfs.CreateMicrosoftTeam.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Description' required=false)
    global String description;
    @InvocableVariable(label='Name' required=false)
    global String name;
    @InvocableVariable(label='Team Id (For cloning)' required=false)
    global String teamId;
    @InvocableVariable(label='Template Id' required=false)
    global String templateId;
    global FlowInput() {

    }
}
}
