/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class OwnershipService {
    global OwnershipService() {

    }
    global static String getRelationshipSystemIdPrefix() {
        return null;
    }
    global static String getRelationshipSystemId(List<String> strings) {
        return null;
    }
global enum ExtensionMethod {assignOwnFields, getAllPrimaryRecordRelationships, getOwnershipRole, getRelationships}
global interface IExtension {
    Map<String,String> getMasterFields();
    Schema.SObjectType getSObjectType();
    Object invokeMethod(bvd_connector.OwnershipService.ExtensionMethod param0, List<Object> param1);
}
global class OwnershipException extends Exception {
}
global class Relationship {
    global Boolean active;
    global String BvDID;
    global Integer level;
    global Id primaryRecordId;
    global Id recordId;
    global String relatedBvDID;
    global Id relatedRecordId;
    global String role;
    global String systemId;
    global Relationship(String BvDId, String relatedBvDID, String role, Integer level) {

    }
    global Relationship(Id recordId, Id relatedRecordId, String role, Integer level, String systemId) {

    }
    global bvd_connector.OwnershipService.Relationship setActive(Boolean value) {
        return null;
    }
    global bvd_connector.OwnershipService.Relationship setBvDId(String BvDId) {
        return null;
    }
    global bvd_connector.OwnershipService.Relationship setPrimaryRecordId(Id recordId) {
        return null;
    }
    global bvd_connector.OwnershipService.Relationship setRecordId(Id recordId) {
        return null;
    }
    global bvd_connector.OwnershipService.Relationship setRelatedBvDId(String BvDId) {
        return null;
    }
    global bvd_connector.OwnershipService.Relationship setRelatedRecordId(Id recordId) {
        return null;
    }
}
}
