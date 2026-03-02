public with sharing class ProjectController {
    @AuraEnabled(cacheable=true)
    public static List<Project__c> getProjects(
        Id ngoId,
        String searchEvent,
        String location,
        String category,
        Date eventDate
    ) {
        // Start with a list of conditions
        List<String> conditions = new List<String>();
        if (ngoId != null) {
            conditions.add('NGO__c = \'' + String.escapeSingleQuotes(ngoId) + '\'');
        }
        if (!String.isBlank(searchEvent)) {
            conditions.add('Project_Name__c LIKE \'%' + String.escapeSingleQuotes(searchEvent) + '%\'');
        }
        if (!String.isBlank(location)) {
            conditions.add('location__c LIKE \'%' + String.escapeSingleQuotes(location) + '%\'');
        }
        if (!String.isBlank(category)) {
            conditions.add('Category__c LIKE \'%' + String.escapeSingleQuotes(category) + '%\'');
        }
        if (eventDate != null) {
            conditions.add('Date__c = ' + eventDate.format());
        }

        String query = 'SELECT Project_Name__c, Category__c, Location__c, Date__c FROM Project__c';
        if (!conditions.isEmpty()) {
            query += ' WHERE ' + String.join(conditions, ' AND ');
        }
        query += ' ORDER BY Date__c DESC';

        return Database.query(query);
    }

    @AuraEnabled(cacheable=true)
    public static Project__c getProjectById(Id projectId) {
        // Use a standard SOQL query with a bind variable
        return [
            SELECT Project_Name__c, Category__c, Location__c, Date__c
            FROM Project__c
            WHERE Id = :projectId
            LIMIT 1
        ];
    }

}





