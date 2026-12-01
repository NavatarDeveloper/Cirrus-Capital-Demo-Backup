/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class UnassignLicenses {
    global UnassignLicenses() {

    }
    @InvocableMethod(label='CloudFiles: Unassign user licenses')
    global static List<cldfs.UpdateLicensesFlowOutput> execute(List<cldfs.UnassignLicenses.FlowInput> inputs) {
        return null;
    }
global class FlowInput {
    @InvocableVariable(label='Product Name' required=false)
    global String productName;
    @InvocableVariable(label='User Ids' required=false)
    global List<Id> userIds;
    global FlowInput() {

    }
}
}
