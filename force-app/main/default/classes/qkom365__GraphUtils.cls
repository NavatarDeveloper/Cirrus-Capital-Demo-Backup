/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class GraphUtils {
    global GraphUtils() {

    }
    @AuraEnabled
    global static Object addFolderToChannel(String groupid, String parentid, String name) {
        return null;
    }
    @AuraEnabled
    global static Object addFolderToChannel(String groupid, String parentid, String name, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object addMemberGroup(String groupid, String userid) {
        return null;
    }
    @AuraEnabled
    global static Boolean archiveTeam(String teamid) {
        return null;
    }
    @AuraEnabled
    global static Boolean archiveTeam(String teamid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> checkMemberGroup(String groupid) {
        return null;
    }
    @AuraEnabled
    global static List<Object> checkMemberGroup(String groupid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object checkOperationStatus(String location) {
        return null;
    }
    @AuraEnabled
    global static Boolean copySiteItem(String siteid, String fileid, String parentdrive, String parentfolder, String filename) {
        return null;
    }
    @AuraEnabled
    global static Boolean copySiteItem(String siteid, String fileid, String parentdrive, String parentfolder, String filename, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object createChannel(String name, String description, String teamid) {
        return null;
    }
    @AuraEnabled
    global static Object createChannel(String name, String description, String teamid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object createChannelMeeting(String channel, String subject, String broadcast, String startdate, String enddate) {
        return null;
    }
    @AuraEnabled
    global static Object createChannelMeeting(String channel, String subject, String broadcast, String startdate, String enddate, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object createFolder(String groupid, String parentid, String name) {
        return null;
    }
    @AuraEnabled
    global static Object createFolder(String groupid, String parentid, String name, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object createFolderInDrive(String driveid, String parentId, String name) {
        return null;
    }
    @AuraEnabled
    global static Object createFolderInDrive(String driveid, String parentId, String name, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object createGroup(String name, String description, Boolean restricted) {
        return null;
    }
    @AuraEnabled
    global static Object createGroup(String name, String description, Boolean restricted, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object createMeeting(String owner, String subject, String broadcast, String startdate, String enddate) {
        return null;
    }
    @AuraEnabled
    global static Object createMeeting(String owner, String subject, String broadcast, String startdate, String enddate, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object createOnlineMeeting(String host, String subject, String startdate, String enddate, List<String> participants, List<String> coOrganizers, String allowedPresenters, Boolean isEntryExitAnnounced, String lobbyBypassScope, Boolean isDialInBypassEnabled, Boolean isPasscodeRequired, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object createOnlineMeeting(String host, String subject, String startdate, String enddate, List<String> participants, String allowedPresenters, Boolean isEntryExitAnnounced, String lobbyBypassScope, Boolean isDialInBypassEnabled) {
        return null;
    }
    @AuraEnabled
    global static Object createOnlineMeeting(String host, String subject, String startdate, String enddate, List<String> participants, String allowedPresenters, Boolean isEntryExitAnnounced, String lobbyBypassScope, Boolean isDialInBypassEnabled, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object createPublicLink(String sourceId, String itemId, String type, String scope, String expires) {
        return null;
    }
    @AuraEnabled
    global static Object createPublicLink(String sourceId, String itemId, String type, String scope, String expires, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object createTeam(String groupid) {
        return null;
    }
    @AuraEnabled
    global static Object createTeam(String groupid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object createTeamFromTemplate(String name, String description) {
        return null;
    }
    @AuraEnabled
    global static Object createTeamFromTemplate(String name, String description, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Boolean deleteChannel(String chanid, String teamid) {
        return null;
    }
    @AuraEnabled
    global static Boolean deleteChannel(String chanid, String teamid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Boolean deleteGroup(String groupid) {
        return null;
    }
    @AuraEnabled
    global static Boolean deleteGroup(String groupid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object deleteOnlineMeeting(String host, String meetingId) {
        return null;
    }
    @AuraEnabled
    global static Object deleteOnlineMeeting(String host, String meetingId, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Boolean deleteSiteItem(String siteid, String fileid) {
        return null;
    }
    @AuraEnabled
    global static Boolean deleteSiteItem(String siteid, String fileid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object expandGroup(String id, String attributes, String namedCredential) {
        return null;
    }
    @AuraEnabled
    global static List<Object> followSite(String site) {
        return null;
    }
    @AuraEnabled
    global static List<Object> followSite(String site, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object getOnlineMeeting(String host, String meetingId) {
        return null;
    }
    @AuraEnabled
    global static Object getOnlineMeeting(String host, String meetingId, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object getOnlineMeetingByJoinUrl(String host, String joinUrl) {
        return null;
    }
    @AuraEnabled
    global static Object getOnlineMeetingByJoinUrl(String host, String joinUrl, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object grantPermissions(String sourceId, String itemId, Boolean isEditor, List<String> recipients, String message, String expires, Boolean requireSignIn, Boolean sendInvitation) {
        return null;
    }
    @AuraEnabled
    global static Object grantPermissions(String sourceId, String itemId, Boolean isEditor, List<String> recipients, String message, String expires, Boolean requireSignIn, Boolean sendInvitation, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object moveSiteItem(String siteid, String fileid, String parentid, String filename) {
        return null;
    }
    @AuraEnabled
    global static Object moveSiteItem(String siteid, String fileid, String parentid, String filename, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object nextPage(String nextPageLink, String namedCredential) {
        return null;
    }
    @AuraEnabled
    global static Object postIntoChannel(String message, String chanid, String teamid) {
        return null;
    }
    @AuraEnabled
    global static Object postIntoChannel(String message, String chanid, String teamid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object removePermissions(String sourceId, String itemId, String permissionId) {
        return null;
    }
    @AuraEnabled
    global static Object removePermissions(String sourceId, String itemId, String permissionId, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveChannel(String chanid, String teamid) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveChannel(String chanid, String teamid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveChannelFolder(String teamId, String channelId) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveChannelFolder(String teamId, String channelId, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveChannelMessages(String chanid, String teamid) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveChannelMessages(String chanid, String teamid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveChannels(String teamid) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveChannels(String teamid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveDriveContent(String searchterm, String drive, String attributes) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveDriveContent(String searchterm, String drive, String attributes, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveDrives(String site, String attributes) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveDrives(String site, String attributes, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveFavouritePlans() {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveFolderContent(String driveid, String folderid, String searchterm, String attributes) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveFolderContent(String driveid, String folderid, String searchterm, String attributes, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveGroup(String groupid, String attributes) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveGroup(String groupid, String attributes, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveGroups(String attributes) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveGroups(String attributes, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveJoinedTeams(String user) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveJoinedTeams(String user, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveMe() {
        return null;
    }
    @AuraEnabled
    global static Object retrieveMe(String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrievePeople(String user, String searchterm, String contactType) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrievePeople(String user, String searchterm, String contactType, String namedCredential) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrievePermissions(String sourceId, String itemId) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrievePermissions(String sourceId, String itemId, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object retrievePreview(String sourceId, String itemId) {
        return null;
    }
    @AuraEnabled
    global static Object retrievePreview(String sourceId, String itemId, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveRecentFiles(String attributes) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveRelativeChannel(String groupid, String channel) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveRelativeChannel(String groupid, String channel, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveRootSite() {
        return null;
    }
    @AuraEnabled
    global static Object retrieveRootSite(String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveSharedFiles(String attributes) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveSiteContent(String searchterm, String site, String attributes) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveSiteContent(String searchterm, String site, String attributes, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveSiteFromGroupId(String groupid) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveSiteFromGroupId(String groupid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveSites() {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveSites(String searchterm) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveSites(String searchterm, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveTasks(String user) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveTeam(String teamid) {
        return null;
    }
    @AuraEnabled
    global static Object retrieveTeam(String teamid, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveTeams() {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveTeams(String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static String retrieveTenantId(String domain) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveTrendingFiles(String attributes) {
        return null;
    }
    @AuraEnabled
    global static List<Object> retrieveUsers(String attributes) {
        return null;
    }
    @AuraEnabled
    global static Object searchGroup(String searchTerm, String attributes, String namedCredential) {
        return null;
    }
    global static System.HttpResponse send(System.HttpRequest req, String endpoint) {
        return null;
    }
    global static System.HttpResponse send(System.HttpRequest req, String endpoint, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object updateOnlineMeeting(String host, String meetingId, String subject, String startdate, String enddate, List<String> participants, List<String> coOrganizers, String allowedPresenters, Boolean isEntryExitAnnounced, String lobbyBypassScope, Boolean isDialInBypassEnabled, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object updateOnlineMeeting(String host, String meetingId, String subject, String startdate, String enddate, List<String> participants, String allowedPresenters, Boolean isEntryExitAnnounced, String lobbyBypassScope, Boolean isDialInBypassEnabled) {
        return null;
    }
    @AuraEnabled
    global static Object updateOnlineMeeting(String host, String meetingId, String subject, String startdate, String enddate, List<String> participants, String allowedPresenters, Boolean isEntryExitAnnounced, String lobbyBypassScope, Boolean isDialInBypassEnabled, String namedCredentials) {
        return null;
    }
    @AuraEnabled
    global static Object updatePermissions(String sourceId, String itemId, String permissionId, Boolean isEditor) {
        return null;
    }
    @AuraEnabled
    global static Object updatePermissions(String sourceId, String itemId, String permissionId, Boolean isEditor, String namedCredentials) {
        return null;
    }
}
