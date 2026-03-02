public with sharing class NGOController {
   @AuraEnabled(cacheable=true)
    public static List<NGO__c> getNGORecords() {
        return [SELECT Id, Name FROM NGO__c];
    }
}
