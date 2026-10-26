/*
@Created by : Shashank Singla
@Created on : 25-04-2020
@Used by : ConnectionsController.apxc
@Purpose: For fetching the touchpoints data to be displayed in the SDG popup modal window
*/

public with sharing class sdgpopupController {
    
    //Fetches the touchpoints data to be displayed in the SDG popup modal window
    @auraEnabled 
    public static connectionResponseWrapper.responseClass getTouchpointResults(string query){
        connectionResponseWrapper.responseClass result = new connectionResponseWrapper.responseClass();
        try{
            result.resultData = database.query(query);
            result.serverStatus = 'success';
        }catch(exception ex){
            result.serverStatus = ex.getMessage() + ' - '+ ex.getStackTraceString();
        }
        return result;
    }
}