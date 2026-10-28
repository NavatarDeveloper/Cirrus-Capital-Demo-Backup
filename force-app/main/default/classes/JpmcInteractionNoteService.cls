/**
 * Saves and reloads Events note text for the JPMC Home page (change request v2a, item 8):
 * formatted notes go to Interaction_Note__c (one per Event, keyed by Event Id) and a
 * plain-text copy goes to the Event's Description for search, summaries and card previews.
 */
public with sharing class JpmcInteractionNoteService {

    @TestVisible
    private static final Integer DESCRIPTION_MAX_LENGTH = 32000;

    /**
     * Saved notes of an interaction.
     * @param eventId the Event, or null to look the user's own Event up by subject and date
     * @param subject note subject (used when eventId is null)
     * @param activityDate note date (used when eventId is null)
     * @return the Event Id and its notes; all values null when nothing is saved yet
     */
    public static JpmcInteractionNoteController.SavedNote loadNote(Id eventId, String subject, Date activityDate) {
        JpmcInteractionNoteController.SavedNote result = new JpmcInteractionNoteController.SavedNote();
        Event interaction = eventId != null
            ? JpmcInteractionNoteSelector.getEvent(eventId)
            : JpmcInteractionNoteSelector.findOwnedEvent(UserInfo.getUserId(), subject, activityDate);
        if (interaction == null) {
            return result;
        }
        result.eventId = interaction.Id;
        result.plainNotes = interaction.Description;
        Interaction_Note__c note = JpmcInteractionNoteSelector.getNoteForEvent(interaction.Id);
        result.richNotes = note != null ? note.Notes__c : null;
        return result;
    }

    /**
     * Saves the notes: creates the Event when needed (all-day, owned by the user, related to
     * the named firm), writes the plain-text copy to Description and the formatted notes to
     * the Event's Interaction Note.
     * @param input the note to save
     * @return the Event Id the notes were saved on
     */
    public static Id saveNote(JpmcInteractionNoteController.NoteInput input) {
        Id eventId = input.eventId;
        if (eventId == null) {
            Event existing = JpmcInteractionNoteSelector.findOwnedEvent(UserInfo.getUserId(), input.subject, input.activityDate);
            eventId = existing != null ? existing.Id : createEvent(input);
        }

        if (!Schema.sObjectType.Event.isUpdateable()) {
            throw new NoteException('You do not have access to update interactions.');
        }
        update as user new Event(Id = eventId, Description = toPlainText(input.richNotes).left(DESCRIPTION_MAX_LENGTH));

        Interaction_Note__c note = JpmcInteractionNoteSelector.getNoteForEvent(eventId);
        if (note == null) {
            if (!Schema.sObjectType.Interaction_Note__c.isCreateable()) {
                throw new NoteException('You do not have access to save formatted notes.');
            }
            insert as user new Interaction_Note__c(Event_Id__c = String.valueOf(eventId), Notes__c = input.richNotes);
        } else {
            if (!Schema.sObjectType.Interaction_Note__c.isUpdateable()) {
                throw new NoteException('You do not have access to save formatted notes.');
            }
            update as user new Interaction_Note__c(Id = note.Id, Notes__c = input.richNotes);
        }
        return eventId;
    }

    private static Id createEvent(JpmcInteractionNoteController.NoteInput input) {
        if (!Schema.sObjectType.Event.isCreateable()) {
            throw new NoteException('You do not have access to create interactions.');
        }
        Event interaction = new Event(
            Subject = input.subject,
            ActivityDate = input.activityDate,
            IsAllDayEvent = true,
            OwnerId = UserInfo.getUserId()
        );
        if (String.isNotBlank(input.relatedToName)) {
            interaction.WhatId = JpmcInteractionNoteSelector.findAccountIdByName(input.relatedToName);
        }
        insert as user interaction;
        return interaction.Id;
    }

    /**
     * Plain-text copy of rich text: list items become "- " lines, blocks become lines,
     * tags are removed and HTML entities decoded.
     * @param html rich text
     * @return plain text; empty string when blank
     */
    @TestVisible
    private static String toPlainText(String html) {
        if (String.isBlank(html)) {
            return '';
        }
        String text = html
            .replaceAll('(?i)<li[^>]*>', '- ')
            .replaceAll('(?i)</(p|h[1-6]|li|div|tr)>', '\n')
            .replaceAll('(?i)<br\\s*/?>', '\n')
            .replaceAll('<[^>]*>', '')
            .replace('&nbsp;', ' ')
            .replace('&lt;', '<')
            .replace('&gt;', '>')
            .replace('&quot;', '"')
            .replace('&#39;', '\'')
            .replace('&amp;', '&')
            .replaceAll('\n{3,}', '\n\n');
        return text.trim();
    }

    public class NoteException extends Exception {}
}
