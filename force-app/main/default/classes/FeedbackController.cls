public with sharing class FeedbackController {
    @AuraEnabled
    public static Feedback__c submitFeedback(Id volunteerId, Id projectId, String comments) {
        Feedback__c fb = new Feedback__c(
            VolunteerID__c = volunteerId,
            Project_ID__c = projectId,
            Feedbacks__c = comments
        );
        insert fb;
        return fb;
    }

    // Optionally, fetch feedback for a project
    @AuraEnabled(cacheable=true)
    public static List<Feedback__c> getFeedbackForProject(Id projectId) {
        return [
            SELECT VolunteerID__c, Project_ID__c, Feedbacks__c, CreatedDate__c
            FROM Feedback__c
            WHERE Project_ID__c = :projectId
            ORDER BY CreatedDate__c DESC
        ];
    }
}
