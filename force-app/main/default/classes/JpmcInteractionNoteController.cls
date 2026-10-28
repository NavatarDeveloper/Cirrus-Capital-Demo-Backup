/**
 * The door the Events note pop-up (addNoteMeetingCallEmailHomeNotificationPop) calls to save
 * and reload the JPMC notes (Citadel meeting note and reference-call note) on the Home page.
 */
public with sharing class JpmcInteractionNoteController {

    /**
     * Saved notes of an interaction. Not cacheable: the screen needs the latest save.
     * @param eventId the Event, or null to find the user's own Event by subject and date
     * @param subject note subject
     * @param activityDate note date
     * @return Event Id, formatted notes and plain-text notes (nulls when nothing is saved)
     */
    @AuraEnabled
    public static SavedNote getNote(Id eventId, String subject, Date activityDate) {
        try {
            return JpmcInteractionNoteService.loadNote(eventId, subject, activityDate);
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    /**
     * Saves the notes on the interaction (creates it when needed).
     * @param eventId the Event, or null to find or create the user's Event by subject and date
     * @param subject note subject
     * @param activityDate note date
     * @param relatedToName firm to relate a new Event to (optional)
     * @param richNotes formatted notes (HTML)
     * @return the Event Id the notes were saved on
     */
    @AuraEnabled
    public static Id saveNote(Id eventId, String subject, Date activityDate, String relatedToName, String richNotes) {
        try {
            NoteInput input = new NoteInput();
            input.eventId = eventId;
            input.subject = subject;
            input.activityDate = activityDate;
            input.relatedToName = relatedToName;
            input.richNotes = richNotes;
            return JpmcInteractionNoteService.saveNote(input);
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    public class NoteInput {
        public Id eventId;
        public String subject;
        public Date activityDate;
        public String relatedToName;
        public String richNotes;
    }

    public class SavedNote {
        @AuraEnabled public Id eventId;
        @AuraEnabled public String richNotes;
        @AuraEnabled public String plainNotes;
    }
}
