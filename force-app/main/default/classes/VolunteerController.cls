public with sharing class VolunteerController {
    @AuraEnabled
    public static Volunteer__c createVolunteer(String firstName, String lastName, String email, String password) {
        Volunteer__c volunteer = new Volunteer__c(
            First_Name__c = firstName,
            Last_Name__c = lastName,
            Email__c = email,
            password__c = password // For demo only! Hash in production.
        );
        insert volunteer;
        return volunteer;
    }
}
