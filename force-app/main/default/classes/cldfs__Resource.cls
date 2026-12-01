/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class Resource {
    @AuraEnabled
    @InvocableVariable(label='Drive Id' required=false)
    global String driveId;
    @AuraEnabled
    @InvocableVariable(label='Resource Id' required=false)
    global String id;
    @AuraEnabled
    @InvocableVariable(label='Library' required=false)
    global String library;
    @AuraEnabled
    @InvocableVariable(label='Resource Name' required=false)
    global String name;
    @AuraEnabled
    @InvocableVariable(label='Resource Path' required=false)
    global String path;
    @AuraEnabled
    global Map<String,String> properties;
    @AuraEnabled
    @InvocableVariable(label='Type' required=false)
    global String type;
    global Resource() {

    }
    global Resource(String id, String type, String name) {

    }
    global Resource(String id, String type, String name, String library, String driveId) {

    }
    global Resource(String id, String type, String name, String library, String driveId, String path) {

    }
    @Deprecated
    global String getProperty(String name, String type) {
        return null;
    }
}
