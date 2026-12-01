/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global virtual class SObjectsSelector {
    global SObjectsSelector(Schema.SObjectType sObjectType) {

    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector bindVariables(List<Object> vars) {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector disableAllSecurity() {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector disableSecurity() {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector disableSharing() {
        return null;
    }
    @Deprecated
    global virtual Object getBindVariable(Integer idx) {
        return null;
    }
    @Deprecated
    global virtual SObject getRecord() {
        return null;
    }
    @Deprecated
    global virtual SObject getRecordById(Id singleId) {
        return null;
    }
    @Deprecated
    global virtual Map<Object,SObject> getRecordsAsMapByAny(String fieldAsKey) {
        return null;
    }
    @Deprecated
    global virtual Map<Id,SObject> getRecordsAsMapById() {
        return null;
    }
    @Deprecated
    global virtual Map<Object,SObject> getRecordsByIdAsMapByAny(Set<Id> ids, String fieldAsKey) {
        return null;
    }
    @Deprecated
    global virtual Map<Id,SObject> getRecordsByIdAsMapById(Set<Id> ids) {
        return null;
    }
    @Deprecated
    global virtual List<SObject> getRecordsById(Set<Id> ids) {
        return null;
    }
    @Deprecated
    global virtual List<SObject> getRecords() {
        return null;
    }
    @Deprecated
    global virtual List<SObject> selectRecordsById(Set<Id> ids) {
        return null;
    }
    @Deprecated
    global virtual List<SObject> selectSObjects() {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector setConditions(List<String> conditions) {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector setEnforceSecurity(Boolean enforceSecurity) {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector setEnforceSharing(Boolean enforceSharing) {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector setFields(List<Object> fieldTokens) {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector setLimit(Integer qty) {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector setOrderBy(String OrderByStatement) {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector setSObject(Schema.SObjectType sObjectType) {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector setStripInaccessible(Boolean stripInaccessible) {
        return null;
    }
    @Deprecated
    global virtual bvd_connector.SObjectsSelector stripInaccessible() {
        return null;
    }
global virtual class NoSharing {
    @Deprecated
    global virtual List<SObject> selectRecordsById(Set<Id> ids) {
        return null;
    }
    @Deprecated
    global virtual List<SObject> selectSObjects() {
        return null;
    }
}
}
