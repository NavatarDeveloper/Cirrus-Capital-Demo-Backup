/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global virtual class ClientFactory {
    global ClientFactory() {

    }
    global virtual void addToDataroom(List<cldfs.Types.AddDataroomChildrenInput> childrenInputs, String runAs) {

    }
    global virtual List<cldfs.UpdateLicensesFlowOutput> assignUserLicenses(List<cldfs.Types.UpdateLicensesInput> inputs, String runAs) {
        return null;
    }
    global virtual void copyResources(List<cldfs.Types.CopyResourceInput> inputs, String library, String driveId, String runAs) {

    }
    global virtual List<cldfs.Attachment> createAttachments(List<cldfs.Types.CreateAttachmentInput> attachmentInputs, String library, String runAs) {
        return null;
    }
    global virtual void createContentVersionBatch(List<cldfs.Types.CreateContentVersionBatchPayload> inputs, String runAs) {

    }
    global virtual void createContentVersion(List<cldfs.Types.CreateContentVersionPayload> files, String runAs) {

    }
    global virtual List<cldfs.Dataroom> createDatarooms(List<cldfs.Types.CreateDataroomInput> dataroomInputs, String runAs) {
        return null;
    }
    global virtual List<cldfs.Drive> createDrive(List<cldfs.Types.CreateDriveInput> inputs, String runAs) {
        return null;
    }
    global virtual List<cldfs.FileRequest> createFileRequests(List<cldfs.Types.CreateFileRequestInput> fileRequestInputs, String runAs) {
        return null;
    }
    global virtual void createFoldersAsync(List<cldfs.Types.CreateFolderInput> inputs, String libraryId, String runAs) {

    }
    global virtual List<cldfs.Resource> createFolders(List<cldfs.Types.CreateFolderInput> inputs, String libraryId, String runAs) {
        return null;
    }
    global virtual List<cldfs.Link> createLinks(List<cldfs.Types.CreateLinkInput> linkInputs, String library, String runAs) {
        return null;
    }
    global virtual List<String> createMicrosoftTeam(List<cldfs.Types.CreateMicrosoftTeamInput> inputs, String runAs) {
        return null;
    }
    global virtual List<cldfs.SharePointSite> createSharePointSite(List<cldfs.Types.CreateSharePointSiteInput> inputs, String runAs) {
        return null;
    }
    global virtual void delay(Integer delayInMilliSeconds, List<String> requestIds) {

    }
    global virtual void deleteAttachments(List<cldfs.Types.DeleteAttachmentInput> attachmentInputs, String library, String runAs) {

    }
    global virtual void deleteResources(List<cldfs.Types.DeleteResourcesInput> resourcesInput, String library, String runAs) {

    }
    global virtual List<cldfs.GeneratedDocument> generateDocumentSync(List<cldfs.Types.DocGenRequestInput> payloads, String runAs) {
        return null;
    }
    global virtual void generateDocument(List<cldfs.Types.DocGenRequestInput> payloads, String runAs) {

    }
    global virtual List<cldfs.ResourceList> getFolderContents(List<cldfs.Resource> folders, String sortBy, String sortOrder, String runAs, String contentType) {
        return null;
    }
    global static cldfs.ClientFactory getInstance() {
        return null;
    }
    global static cldfs.ClientFactory getInstance(Object customMock) {
        return null;
    }
    global virtual List<String> getPreviewUrls(List<cldfs.Resource> resources, cldfs.PreviewParams params, String library, String runAs) {
        return null;
    }
    global virtual List<List<cldfs.Attachment>> getSharedResources(List<String> parentIds, String runAs) {
        return null;
    }
    global virtual List<List<cldfs.Attachment>> listAttachments(List<String> parentIds, String runAs) {
        return null;
    }
    global virtual List<cldfs.GeneratedDocument> mergeDocumentsSync(List<cldfs.Types.MergeDocumentsRequestInput> payloads, String runAs) {
        return null;
    }
    global virtual void moveResources(List<cldfs.Types.MoveResourceInput> inputs, String library, String runAs) {

    }
    global virtual void processDocument(List<cldfs.Types.ProcessDocumentPayload> payloads, String runAs) {

    }
    global virtual List<String> queryDocument(List<cldfs.Types.QueryDocumentPayload> payloads, String runAs) {
        return null;
    }
    global virtual List<cldfs.ResourceList> searchByProperty(List<cldfs.Types.SearchByPropertyInput> inputs, String library, String runAs) {
        return null;
    }
    global virtual List<cldfs.Attachment> shareResources(List<cldfs.Types.ShareResourceInput> shareResourceInputs, String library, String runAs) {
        return null;
    }
    global virtual void splitDocument(List<cldfs.Types.SplitDocumentPayload> payloads, String runAs) {

    }
    global virtual List<cldfs.UpdateLicensesFlowOutput> unassignUserLicenses(List<cldfs.Types.UpdateLicensesInput> inputs, String runAs) {
        return null;
    }
    global virtual void unshareResources(List<cldfs.Types.UnshareResourceInput> unshareResourceInputs, String library, String runAs) {

    }
    global virtual void updateLinksSettings(List<cldfs.Types.UpdateLinkSettingsInput> inputs, String runAs) {

    }
    global virtual void updatePermissions(List<cldfs.Types.PermissionInput> permissionInputs, String library, String runAs) {

    }
    global virtual void updateResources(List<cldfs.Types.UpdateResourceInput> inputs, String library, String runAs) {

    }
    global virtual void upload(List<cldfs.Types.UploadSalesforceFilePayload> files, String runAs) {

    }
}
