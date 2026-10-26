public class ResetButtonCls {
	@AuraEnabled
    public static void resetDemoData(){
        try{
            delete [SELECT id, name from navpeII__Pipeline__c WHERE name = 'Project Screen'];   
            delete [SELECT id, name from Account WHERE name = 'Project Screen'];
            delete [Select subject from task where subject='Email: Project Screen'];//Edited By Harshwardhan Karki 20220829
        }
        catch(Exception e){throw new AurahandledException(e.getMessage());}
    } 
}