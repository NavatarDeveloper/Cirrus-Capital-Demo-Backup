/**
 * Name search for @mention in the JPMC Home page Events note (Notes field).
 * Searches Firms, Contacts, Funds, Deals and Themes by name, in user mode.
 */
public with sharing class JpmcNoteTagSelector {

    /** Objects offered as tags, in the order they are listed. */
    @TestVisible
    private static final List<String> TAG_OBJECTS = new List<String>{
        'Account', 'Contact', 'navpeII__Fund__c', 'navpeII__Pipeline__c', 'Theme__c'
    };

    @TestVisible
    private static final Integer ROWS_PER_OBJECT = 5;

    /**
     * Records whose name matches the search term. Objects the user cannot read are skipped.
     * @param searchTerm cleaned search text (at least 2 characters, no SOSL reserved characters)
     * @return matching records, grouped by object in TAG_OBJECTS order; empty list when none
     */
    public static List<SObject> searchByName(String searchTerm) {
        List<String> returning = new List<String>();
        Map<String, Schema.SObjectType> globalDescribe = Schema.getGlobalDescribe();
        for (String objectName : TAG_OBJECTS) {
            Schema.SObjectType objectType = globalDescribe.get(objectName);
            if (objectType != null && objectType.getDescribe().isAccessible()) {
                returning.add(objectName + '(Id, Name ORDER BY Name LIMIT ' + ROWS_PER_OBJECT + ')');
            }
        }
        List<SObject> records = new List<SObject>();
        if (returning.isEmpty()) {
            return records;
        }
        String wildcardTerm = searchTerm + '*';
        String sosl = 'FIND :wildcardTerm IN NAME FIELDS RETURNING ' + String.join(returning, ', ');
        for (List<SObject> rows : Search.query(sosl, AccessLevel.USER_MODE)) {
            records.addAll(rows);
        }
        return records;
    }
}
