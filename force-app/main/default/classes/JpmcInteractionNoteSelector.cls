/**
 * SOQL for saving and reloading Events note text on the JPMC Home page.
 * Every query runs in user mode.
 */
public with sharing class JpmcInteractionNoteSelector {

    /**
     * The user's own interaction with this subject on this date (the reference-call note).
     * @param ownerId the current user
     * @param subject the note subject
     * @param activityDate the note date
     * @return the oldest matching Event, or null when there is none
     */
    public static Event findOwnedEvent(Id ownerId, String subject, Date activityDate) {
        List<Event> events = [
            SELECT Id, Description
            FROM Event
            WHERE OwnerId = :ownerId
                AND Subject = :subject
                AND ActivityDate = :activityDate
                AND IsChild = false
            WITH USER_MODE
            ORDER BY CreatedDate ASC
            LIMIT 1
        ];
        return events.isEmpty() ? null : events[0];
    }

    /**
     * One Event by Id.
     * @param eventId the Event
     * @return the Event, or null when it doesn't exist or the user cannot read it
     */
    public static Event getEvent(Id eventId) {
        List<Event> events = [
            SELECT Id, Description
            FROM Event
            WHERE Id = :eventId
            WITH USER_MODE
            LIMIT 1
        ];
        return events.isEmpty() ? null : events[0];
    }

    /**
     * The formatted notes saved for an Event.
     * @param eventId the Event
     * @return the note, or null when none has been saved
     */
    public static Interaction_Note__c getNoteForEvent(Id eventId) {
        String eventIdText = String.valueOf(eventId);
        List<Interaction_Note__c> notes = [
            SELECT Id, Notes__c
            FROM Interaction_Note__c
            WHERE Event_Id__c = :eventIdText
            WITH USER_MODE
            LIMIT 1
        ];
        return notes.isEmpty() ? null : notes[0];
    }

    /**
     * A firm by exact name (Related To of a new interaction).
     * @param name the firm name
     * @return the oldest matching Account Id, or null
     */
    public static Id findAccountIdByName(String name) {
        List<Account> accounts = [
            SELECT Id
            FROM Account
            WHERE Name = :name
            WITH USER_MODE
            ORDER BY CreatedDate ASC
            LIMIT 1
        ];
        return accounts.isEmpty() ? null : accounts[0].Id;
    }
}
