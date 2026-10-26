/**
 * The door the jpmcHomeUpcomingMeetings LWC (JPMC Home page "Upcoming Meetings") calls.
 * It passes the call to JpmcHomeMeetingsService and owns the screen's data shapes.
 */
public with sharing class JpmcHomeMeetingsController {

    /**
     * Upcoming meetings for the current user. Read-only, so the browser may cache it.
     * @return meetings soonest first; empty list when there are none
     */
    @AuraEnabled(cacheable=true)
    public static List<Meeting> getUpcomingMeetings() {
        try {
            return JpmcHomeMeetingsService.getUpcomingMeetings();
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    /**
     * Id of the navpeII "Upcoming Meetings" SDG record, opened by the grid's Setup icon.
     * @return the record Id, or null when the user cannot read it (the icon is then hidden)
     */
    @AuraEnabled(cacheable=true)
    public static Id getSdgRecordId() {
        try {
            return JpmcHomeMeetingsSelector.getSdgRecordId(UPCOMING_MEETINGS_SDG_TAG);
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    @TestVisible
    private static final String UPCOMING_MEETINGS_SDG_TAG = 'Upcoming_Meetings';

    public class Meeting {
        @AuraEnabled public Id recordId;
        @AuraEnabled public String subject;
        @AuraEnabled public Datetime startDateTime;
        @AuraEnabled public Datetime endDateTime;
        @AuraEnabled public Boolean isAllDay;
        @AuraEnabled public Date activityDate;
        @AuraEnabled public String location;
        @AuraEnabled public String description;
        @AuraEnabled public Id organizerId;
        @AuraEnabled public String organizerName;
        @AuraEnabled public String organizerFirm;
        @AuraEnabled public Id nameId;
        @AuraEnabled public String name;
        @AuraEnabled public String nameFirm;
        @AuraEnabled public Id relatedToId;
        @AuraEnabled public String relatedToName;
        @AuraEnabled public Datetime createdDate;
        @AuraEnabled public Datetime lastModifiedDate;
        @AuraEnabled public List<Attendee> attendees = new List<Attendee>();
        @AuraEnabled public List<Tag> tags = new List<Tag>();

        public Meeting(Event meeting) {
            this.recordId = meeting.Id;
            this.subject = meeting.Subject;
            this.startDateTime = meeting.StartDateTime;
            this.endDateTime = meeting.EndDateTime;
            this.isAllDay = meeting.IsAllDayEvent;
            this.activityDate = meeting.ActivityDate;
            this.location = meeting.Location;
            this.description = meeting.Description;
            this.organizerId = meeting.OwnerId;
            this.organizerName = meeting.Owner != null ? meeting.Owner.Name : null;
            this.nameId = meeting.WhoId;
            this.name = meeting.Who != null ? meeting.Who.Name : null;
            this.relatedToId = meeting.WhatId;
            this.relatedToName = meeting.What != null ? meeting.What.Name : null;
            this.createdDate = meeting.CreatedDate;
            this.lastModifiedDate = meeting.LastModifiedDate;
        }
    }

    public class Attendee {
        @AuraEnabled public Id recordId;
        @AuraEnabled public String name;
        @AuraEnabled public String firm;
        @AuraEnabled public String response;

        public Attendee(Id recordId, String name, String firm, String response) {
            this.recordId = recordId;
            this.name = name;
            this.firm = firm;
            this.response = response;
        }
    }

    public class Tag {
        @AuraEnabled public Id recordId;
        @AuraEnabled public String name;
        /** Object API name, e.g. Account, Contact, Theme__c - the screen picks the icon. */
        @AuraEnabled public String objectName;

        public Tag(Id recordId, String name, String objectName) {
            this.recordId = recordId;
            this.name = name;
            this.objectName = objectName;
        }
    }
}
