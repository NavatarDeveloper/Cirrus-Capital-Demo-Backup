/**
 * Builds the JPMC Home page "Upcoming Meetings" rows: each meeting with its organizer,
 * Name, Related To, contact attendees and tags, ready for the meeting pop-up.
 */
public with sharing class JpmcHomeMeetingsService {

    @TestVisible
    private static final String ORGANIZER_RESPONSE = 'Organizer';

    /**
     * Upcoming meetings (today to the next 8 days) the current user owns or is invited to.
     * @return meetings soonest first; empty list when there are none
     */
    public static List<JpmcHomeMeetingsController.Meeting> getUpcomingMeetings() {
        Id userId = UserInfo.getUserId();
        Set<Id> invitedEventIds = JpmcHomeMeetingsSelector.getInvitedEventIds(userId);
        List<Event> events = JpmcHomeMeetingsSelector.getUpcomingEvents(userId, invitedEventIds);
        if (events.isEmpty()) {
            return new List<JpmcHomeMeetingsController.Meeting>();
        }

        Set<Id> eventIds = new Set<Id>();
        Set<Id> ownerIds = new Set<Id>();
        Set<Id> tagIds = new Set<Id>();
        Map<Id, List<Id>> tagIdsByEventId = new Map<Id, List<Id>>();
        for (Event meeting : events) {
            eventIds.add(meeting.Id);
            ownerIds.add(meeting.OwnerId);
            List<Id> associationIds = parseIds(meeting.Related_Associations__c);
            tagIdsByEventId.put(meeting.Id, associationIds);
            tagIds.addAll(associationIds);
        }

        List<EventRelation> attendees = JpmcHomeMeetingsSelector.getContactAttendees(eventIds);
        Set<Id> contactIds = new Set<Id>();
        for (EventRelation attendee : attendees) {
            contactIds.add(attendee.RelationId);
        }
        for (Event meeting : events) {
            if (meeting.WhoId != null && meeting.Who.Type == 'Contact') {
                contactIds.add(meeting.WhoId);
            }
        }

        Map<Id, Contact> contactsById = JpmcHomeMeetingsSelector.getContactsWithFirm(contactIds);
        Map<Id, User> ownersById = JpmcHomeMeetingsSelector.getUsersWithCompany(ownerIds);
        Map<Id, String> tagNamesById = tagIds.isEmpty()
            ? new Map<Id, String>()
            : JpmcHomeMeetingsSelector.getRecordNames(tagIds);

        Map<Id, List<JpmcHomeMeetingsController.Attendee>> attendeesByEventId =
            new Map<Id, List<JpmcHomeMeetingsController.Attendee>>();
        for (EventRelation relation : attendees) {
            if (!attendeesByEventId.containsKey(relation.EventId)) {
                attendeesByEventId.put(relation.EventId, new List<JpmcHomeMeetingsController.Attendee>());
            }
            attendeesByEventId.get(relation.EventId).add(new JpmcHomeMeetingsController.Attendee(
                relation.RelationId, relation.Relation.Name, firmOf(contactsById, relation.RelationId), relation.Status
            ));
        }

        List<JpmcHomeMeetingsController.Meeting> meetings = new List<JpmcHomeMeetingsController.Meeting>();
        for (Event meeting : events) {
            meetings.add(buildMeeting(
                meeting, contactsById, ownersById, tagNamesById,
                tagIdsByEventId.get(meeting.Id), attendeesByEventId.get(meeting.Id)
            ));
        }
        return meetings;
    }

    private static JpmcHomeMeetingsController.Meeting buildMeeting(
        Event meeting,
        Map<Id, Contact> contactsById,
        Map<Id, User> ownersById,
        Map<Id, String> tagNamesById,
        List<Id> associationIds,
        List<JpmcHomeMeetingsController.Attendee> contactAttendees
    ) {
        JpmcHomeMeetingsController.Meeting row = new JpmcHomeMeetingsController.Meeting(meeting);
        User owner = ownersById.get(meeting.OwnerId);
        row.organizerFirm = owner != null ? owner.CompanyName : null;
        if (meeting.WhoId != null) {
            row.nameFirm = firmOf(contactsById, meeting.WhoId);
        }

        if (contactAttendees != null) {
            row.attendees.addAll(contactAttendees);
        }
        row.attendees.add(new JpmcHomeMeetingsController.Attendee(
            meeting.OwnerId, row.organizerName, row.organizerFirm, ORGANIZER_RESPONSE
        ));

        // Tags: Related To, Name, then the tagged records - each record once.
        Set<Id> taggedIds = new Set<Id>();
        addTag(row, taggedIds, meeting.WhatId, row.relatedToName);
        addTag(row, taggedIds, meeting.WhoId, row.name);
        for (Id associationId : associationIds) {
            addTag(row, taggedIds, associationId, tagNamesById.get(associationId));
        }
        return row;
    }

    private static void addTag(
        JpmcHomeMeetingsController.Meeting row, Set<Id> taggedIds, Id recordId, String name
    ) {
        if (recordId == null || String.isBlank(name) || taggedIds.contains(recordId)) {
            return;
        }
        taggedIds.add(recordId);
        row.tags.add(new JpmcHomeMeetingsController.Tag(
            recordId, name, recordId.getSObjectType().getDescribe().getName()
        ));
    }

    private static String firmOf(Map<Id, Contact> contactsById, Id contactId) {
        Contact person = contactsById.get(contactId);
        return person != null && person.Account != null ? person.Account.Name : null;
    }

    /**
     * Ids stored in Related_Associations__c (comma separated). Bad values are skipped.
     * @param rawIds the field value
     * @return the valid Ids in their stored order; empty list when blank
     */
    @TestVisible
    private static List<Id> parseIds(String rawIds) {
        List<Id> ids = new List<Id>();
        if (String.isBlank(rawIds)) {
            return ids;
        }
        for (String part : rawIds.split(',')) {
            try {
                ids.add(Id.valueOf(part.trim()));
            } catch (StringException e) {
                // not an Id - skip it
            }
        }
        return ids;
    }
}
