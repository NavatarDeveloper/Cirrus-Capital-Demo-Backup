/**
 * All SOQL for the JPMC Home page "Upcoming Meetings" grid (jpmcHomeUpcomingMeetings LWC).
 * Returns records only - the screen shapes live in JpmcHomeMeetingsController.
 * Every query runs in user mode, so the user only sees meetings, contacts and
 * tagged records they are allowed to see.
 */
public with sharing class JpmcHomeMeetingsSelector {

    /**
     * Meetings in the same window as the standard "Upcoming Meetings" SDG
     * (today to the next 7 days) where the user is an invitee.
     * @param userId the user whose invitations are read
     * @return parent Event Ids; empty set when there are none
     */
    public static Set<Id> getInvitedEventIds(Id userId) {
        Set<Id> eventIds = new Set<Id>();
        for (EventRelation relation : [
            SELECT EventId
            FROM EventRelation
            WHERE RelationId = :userId
                AND IsInvitee = true
                AND Event.ActivityDate >= TODAY
                AND Event.ActivityDate <= NEXT_N_DAYS:7
            WITH USER_MODE
            LIMIT 200
        ]) {
            eventIds.add(relation.EventId);
        }
        return eventIds;
    }

    /**
     * Upcoming meetings the user owns or is invited to, soonest first.
     * Child events (the invitee's own copy) are skipped so a meeting is listed once.
     * @param userId the current user
     * @param invitedEventIds meetings the user is invited to
     * @return up to 50 Events; empty list when nothing matches
     */
    public static List<Event> getUpcomingEvents(Id userId, Set<Id> invitedEventIds) {
        return [
            SELECT Id, Subject, StartDateTime, EndDateTime, IsAllDayEvent, ActivityDate,
                Location, Description, OwnerId, Owner.Name, WhoId, Who.Name, Who.Type,
                WhatId, What.Name, Related_Associations__c, CreatedDate, LastModifiedDate
            FROM Event
            WHERE IsChild = false
                AND (OwnerId = :userId OR Id IN :invitedEventIds)
                AND ActivityDate >= TODAY
                AND ActivityDate <= NEXT_N_DAYS:7
            WITH USER_MODE
            ORDER BY ActivityDate ASC, StartDateTime ASC
            LIMIT 50
        ];
    }

    /**
     * Contact invitees of the given meetings (user invitees are not listed on the screen).
     * @param eventIds the meetings
     * @return invitee relations in the order they were added
     */
    public static List<EventRelation> getContactAttendees(Set<Id> eventIds) {
        return [
            SELECT EventId, RelationId, Relation.Name, Status
            FROM EventRelation
            WHERE EventId IN :eventIds
                AND IsInvitee = true
                AND Relation.Type = 'Contact'
            WITH USER_MODE
            ORDER BY CreatedDate ASC
            LIMIT 1000
        ];
    }

    /**
     * Contacts with their firm (Account) name.
     * @param contactIds the contacts
     * @return contacts by Id; missing when the user cannot read them
     */
    public static Map<Id, Contact> getContactsWithFirm(Set<Id> contactIds) {
        return new Map<Id, Contact>([
            SELECT Id, Account.Name
            FROM Contact
            WHERE Id IN :contactIds
            WITH USER_MODE
        ]);
    }

    /**
     * Users with their company name (used for the organizer's firm).
     * @param userIds the users
     * @return users by Id
     */
    public static Map<Id, User> getUsersWithCompany(Set<Id> userIds) {
        return new Map<Id, User>([
            SELECT Id, CompanyName
            FROM User
            WHERE Id IN :userIds
            WITH USER_MODE
        ]);
    }

    /**
     * The navpeII SDG configuration record with the given tag (its Setup page shows the filter).
     * @param sdgTag the SDG tag, e.g. Upcoming_Meetings
     * @return the record Id, or null when it doesn't exist or the user cannot read it
     */
    public static Id getSdgRecordId(String sdgTag) {
        List<navpeII__SDG__c> sdgs = [
            SELECT Id
            FROM navpeII__SDG__c
            WHERE navpeII__SDG_Tag__c = :sdgTag
            WITH USER_MODE
            LIMIT 1
        ];
        return sdgs.isEmpty() ? null : sdgs[0].Id;
    }

    /**
     * Names of tagged records of any object (Event.Related_Associations__c holds their Ids).
     * One query per object type - the number of types is small (Account, Fund, Theme...).
     * @param recordIds the tagged records
     * @return record names by Id; records the user cannot read are left out
     */
    public static Map<Id, String> getRecordNames(Set<Id> recordIds) {
        Map<Id, String> namesById = new Map<Id, String>();
        Map<String, Set<Id>> idsByObjectName = new Map<String, Set<Id>>();
        for (Id recordId : recordIds) {
            // Object name comes from the Id's own describe, never from user input.
            String objectName = recordId.getSObjectType().getDescribe().getName();
            if (!idsByObjectName.containsKey(objectName)) {
                idsByObjectName.put(objectName, new Set<Id>());
            }
            idsByObjectName.get(objectName).add(recordId);
        }
        for (String objectName : idsByObjectName.keySet()) {
            Map<String, Object> binds = new Map<String, Object>{ 'ids' => idsByObjectName.get(objectName) };
            String soql = 'SELECT Id, Name FROM ' + objectName + ' WHERE Id IN :ids';
            for (SObject row : Database.queryWithBinds(soql, binds, AccessLevel.USER_MODE)) {
                namesById.put(row.Id, (String) row.get('Name'));
            }
        }
        return namesById;
    }
}