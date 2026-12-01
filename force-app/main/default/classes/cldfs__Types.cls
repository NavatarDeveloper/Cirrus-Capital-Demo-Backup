/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class Types {
    global Types() {

    }
global class AddDataroomChildrenInput {
    global AddDataroomChildrenInput(String dataroomId, List<cldfs.Types.DataroomChild> children) {

    }
}
global class CopyResourceInput {
    global CopyResourceInput(String id, String destination, String destinationDriveId) {

    }
}
global class CreateAttachmentInput {
    global CreateAttachmentInput(String resourceId, String resourceType, String parentId, String driveId) {

    }
    global CreateAttachmentInput(String resourceId, String resourceType, String parentId, String driveId, String objectType) {

    }
}
global class CreateContentVersionBatchPayload {
    global CreateContentVersionBatchPayload(List<cldfs.CreateContentVersionFlowInput> files, String context) {

    }
}
global class CreateContentVersionPayload {
    global CreateContentVersionPayload(String fileId, String driveId, String library, String context) {

    }
}
global class CreateDataroomInput {
    global CreateDataroomInput(String name, String description) {

    }
}
global class CreateDatasetInput {
    global CreateDatasetInput(String name, String description, List<cldfs.Resource> resources) {

    }
    global CreateDatasetInput(String name, String description, List<cldfs.Resource> resources, String context) {

    }
}
global class CreateDriveInput {
    global CreateDriveInput(String name, String siteId) {

    }
}
global class CreateFileRequestInput {
    global CreateFileRequestInput(String name, String description, String destinationId, String library, String driveId) {

    }
}
global class CreateFolderInput {
    global CreateFolderInput(String parentId, String name, String driveId, String requestId) {

    }
}
global class CreateLinkInput {
    global CreateLinkInput(String resourceId, String resourceType, String parentId, String name, String driveId) {

    }
}
global class CreateMicrosoftTeamInput {
    global CreateMicrosoftTeamInput(String name, String description, String templateId, String teamId) {

    }
}
global class CreateSharePointSiteInput {
    global CreateSharePointSiteInput(String name, String url) {

    }
}
global class DataroomChild {
    global DataroomChild(String id, String type, String library, String driveId) {

    }
}
global class DeleteAttachmentInput {
    global DeleteAttachmentInput(String resourceId, String resourceType, String parentId) {

    }
    global DeleteAttachmentInput(String resourceId, String resourceType, String parentId, String objectType) {

    }
}
global class DeleteResourcesInput {
    global DeleteResourcesInput(List<String> resourceIds, String resourceType, String driveId) {

    }
}
global class DocGenRequestInput {
    global DocGenRequestInput(String templateId, Map<String,String> variables) {

    }
    global DocGenRequestInput(String templateId, Map<String,String> variables, String documentType) {

    }
    global DocGenRequestInput(String templateId, Map<String,String> variables, String documentType, cldfs.Resource destination, cldfs.DocGenParams params) {

    }
}
global class DocumentMapperPayload {
    global DocumentMapperPayload(String configId, cldfs.Resource resource, String recordId) {

    }
}
global class GetFileInput {
    global GetFileInput() {

    }
}
global class GetResourceInput {
    global GetResourceInput(String id, String driveId) {

    }
    global GetResourceInput(String id, String driveId, String path) {

    }
}
global class MergeDocumentsRequestInput {
    global MergeDocumentsRequestInput(List<cldfs.Resource> resources, String fileName, cldfs.Resource destination) {

    }
}
global class MoveResourceInput {
    global MoveResourceInput(String resourceId, String resourceType, String driveId, String destinationId) {

    }
}
global class PermissionInput {
    global PermissionInput(String action, String resourceId, String resourceType, String driveId, List<String> emails) {

    }
    global PermissionInput(String action, String role, String resourceId, String resourceType, String driveId, List<String> emails) {

    }
    global PermissionInput(String action, String role, String resourceId, String resourceType, String driveId, List<String> emails, List<String> resourceIds) {

    }
    global PermissionInput(String action, String role, String resourceId, String resourceType, String driveId, List<String> emails, List<String> salesforceUserOrGroupIds, List<String> resourceIds) {

    }
}
global class ProcessDocumentPayload {
    global ProcessDocumentPayload(String fileId, String driveId, String library, String context) {

    }
    global ProcessDocumentPayload(String fileId, String driveId, String library, String context, List<String> agents) {

    }
}
global class QueryDocumentPayload {
    global QueryDocumentPayload(String query, String processedDocumentId) {

    }
    global QueryDocumentPayload(String query, String processedDocumentId, String agent) {

    }
    global QueryDocumentPayload(String query, String processedDocumentId, String datasetId, String agent) {

    }
}
global class SearchByPropertyInput {
    global SearchByPropertyInput(String driveId, Map<String,String> payload, String conditionString) {

    }
    global SearchByPropertyInput(String property, String value, String driveId) {

    }
}
global class ShareResourceInput {
    global ShareResourceInput(String resourceId, String resourceType, String recordId, String driveId) {

    }
}
global class SplitDocumentPayload {
    global SplitDocumentPayload(String fileId, String driveId, String library, cldfs.Resource destination, String context) {

    }
    global SplitDocumentPayload(String fileId, String driveId, String library, cldfs.Resource destination, String instructions, String context) {

    }
}
global class UnshareResourceInput {
    global UnshareResourceInput(String resourceId, String resourceType, String parentId) {

    }
}
global class UpdateLicensesInput {
    global UpdateLicensesInput(List<Id> ids, String productName) {

    }
}
global class UpdateLinkSettingsInput {
    global UpdateLinkSettingsInput(String id) {

    }
}
global class UpdateResourceInput {
    global UpdateResourceInput(cldfs.Resource resourceToUpdate, Map<String,String> payload) {

    }
}
global class UploadSalesforceFilePayload {
    global UploadSalesforceFilePayload(String contentDocumentId, String library, String folderId, String driveId) {

    }
    global UploadSalesforceFilePayload(String contentDocumentId, String library, String folderId, String driveId, String context) {

    }
}
}
