/**
 * The door the Events note pop-up (addNoteMeetingCallEmailHomeNotificationPop) calls for
 * @mention in Notes on the JPMC Home page. Read-only.
 */
public with sharing class JpmcNoteTagController {

    @TestVisible
    private static final Integer MIN_SEARCH_LENGTH = 2;

    /**
     * Records to offer after "@" + text in Notes.
     * @param searchTerm the text typed after "@"
     * @return matching records; empty list when the term is shorter than 2 characters
     */
    @AuraEnabled(cacheable=true)
    public static List<TagOption> searchTags(String searchTerm) {
        try {
            String cleanTerm = cleanSearchTerm(searchTerm);
            List<TagOption> options = new List<TagOption>();
            if (cleanTerm.length() < MIN_SEARCH_LENGTH) {
                return options;
            }
            String lowerTerm = cleanTerm.toLowerCase();
            for (SObject record : JpmcNoteTagSelector.searchByName(cleanTerm)) {
                TagOption option = new TagOption(record);
                // name search can also match other name fields - list only names containing the text
                if (option.name != null && option.name.toLowerCase().contains(lowerTerm)) {
                    options.add(option);
                }
            }
            return options;
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    /**
     * Removes SOSL reserved characters so typed text can't break the search.
     * @param searchTerm raw text
     * @return trimmed text with letters, digits, spaces, dots and apostrophes only
     */
    @TestVisible
    private static String cleanSearchTerm(String searchTerm) {
        if (String.isBlank(searchTerm)) {
            return '';
        }
        return searchTerm.replaceAll('[^\\p{L}\\p{N} .\']', ' ').normalizeSpace();
    }

    public class TagOption {
        @AuraEnabled public Id recordId;
        @AuraEnabled public String name;
        /** Object API name - the screen picks the icon. */
        @AuraEnabled public String objectName;

        public TagOption(SObject record) {
            this.recordId = record.Id;
            this.name = (String) record.get('Name');
            this.objectName = record.getSObjectType().getDescribe().getName();
        }
    }
}
