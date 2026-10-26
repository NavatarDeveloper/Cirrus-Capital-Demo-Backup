public class NewRecordPopupCtrl {
    @AuraEnabled
    public static string getDefaultValues(string actionName){
        string Endpoint= '/services/data/v41.0/quickActions/'+actionName+'/defaultValues';
        string responce =  CommonUtility.getDescribeResponse(Endpoint);
        Map<String,Object> responsemap = (Map<String,Object>)JSON.deserializeUntyped(responce);
        
        string defaultValues = '{';
        if(actionName == 'LogACall' && !responsemap.containskey('ActivityDate')){
            defaultValues +='"ActivityDate":"'+String.valueOf(Date.today())+'",';
        }
        for(string str : responsemap.keyset())
        {
            
            if(str !='attributes' && responsemap.get(str) != null && str !='OwnerId' && !str.contains('__DefaultFormula') ){
                    defaultValues +='"'+str+'":"'+String.valueOf(responsemap.get(str)).replace('\\','\\\\').replace('\"','\\"')+'",';
            }
        }
        defaultValues = defaultValues.removeEnd(',');
        defaultValues +='}';
        return defaultValues;
    }
    @AuraEnabled
    public static string getDefaultValuesforCft(string recordId){
        string fieldApis = '';
        // Get the object type of the SObject.
        //Changes start by Shashank for Event Associations in AA3.0//
        Schema.sObjectType objType = ((Id)recordId).getSObjectType();
        
        // Describe the SObject using its object type.
        Schema.DescribeSObjectResult objDescribe = objType.getDescribe();
         string sobjectName =objDescribe.getName();
        //Changes End by Shashank for Event Associations in AA3.0//
        // List<String> str = new List<string>();
        map < String, Schema.SObjectField > fieldMap = objDescribe.fields.getMap();
        for(String field:fieldMap.keyset()){
            fieldApis +=fieldMap.get(field)+',';
        }
        fieldApis = fieldApis.removeEnd(',');
        String qurey ='Select '+fieldApis+' from '+sobjectName+' Where id =:recordId'; //changed hardcode Task to sobjectName by shashank in AA3.0
        system.debug('qurey===='+qurey);
        sobject tsk = Database.query(qurey);
        system.debug('tsk===='+tsk);
        map<string,object> fldvsValue=new map<string,object>(); 
        for(String fldApi:fieldApis.split(',')){
            fldvsValue.put(fldApi,tsk.get(fldApi));
        }
        string defaultValues = '{';
        for(string str:fldvsValue.keyset()){
            if(fldvsValue.get(str) != null && (str =='OwnerId'  || str =='Subject' || str=='whoId' || str=='whatId') ){
                 defaultValues +='"'+str+'":"'+string.valueof(fldvsValue.get(str)).replace('\\','\\\\').replace('\"','\\"')+'",';
            }
        }
        defaultValues = defaultValues.removeEnd(',');
        defaultValues +='}';
        system.debug('defaultValues===='+defaultValues);
        return defaultValues;
    }
    
    /*****************************************************************************************************
    * @Name         :   checkEditAccess
    * @Description  :   Method to check if user has edit access on selected record
    * @Param        :   recordId: id of record to check access
    *****************************************************************************************************/ 
    @AuraEnabled
    public static boolean checkEditAccess(Id recordId){
        boolean hasEditAccess = [SELECT HasEditAccess, HasDeleteAccess, recordId 
                                FROM    UserRecordAccess 
                                WHERE   userID = :userInfo.getUserId() 
                                AND     recordId = :recordId].HasEditAccess;
        return hasEditAccess;
    }
    
    /*****************************************************************************************************
    * @Name         :   getRecordTypeList
    * @Description  :   Method to return all active recordtypes for selected record
    * @Param        :   objectName: name of object to check recordtypes
    *****************************************************************************************************/ 
    @AuraEnabled
    public static List<String> getRecordTypeList(String objectName){
        List<String> listRecordTypes = new List<String>();
        
        if(!String.isBlank(objectName)){
            Schema.DescribeSObjectResult sobjectResult = Schema.getGlobalDescribe().get(objectName).getDescribe();
            
            List<Schema.RecordTypeInfo> recordTypeInfo = sobjectResult.getRecordTypeInfos();
            
            set<id> recordTypeIdToQuery = new Set<id>();
            
            String defaultRecordType = '';
            
            for(Schema.RecordTypeInfo info : recordTypeInfo){
                if(info.isAvailable() && ! info.isMaster()){
                    if(info.isDefaultRecordTypeMapping()){
                        defaultRecordType = info.getRecordTypeId();
                        listRecordTypes.add(info.getName()+'¤'+info.getRecordTypeId());
                    }
                    recordTypeIdToQuery.add(info.getRecordTypeId());
                }
                
            }
            for(RecordType objRt : [SELECT Id, SobjectType, IsActive, Name, description 
                                    FROM RecordType 
                                    WHERE isActive = true 
                                    AND sobjecttype =: objectName
                                    AND id IN :recordTypeIdToQuery ORDER BY Name]){
                                        if(objRt.id == defaultRecordType){
                                            listRecordTypes[0] = objRt.name+'¤'+objRt.id+'¤'+objRt.description;
                                        }else{
                                            listRecordTypes.add(objRt.name+'¤'+objRt.id+'¤'+objRt.description);
                                        }
                                    }
            
        }
        return listRecordTypes;                     
    }
    
    /*****************************************************************************************************
    * @Name         :   getObjectName
    * @Description  :   Method to return record name based on id
    * @Param        :   recordId: id of record to get object name
    *****************************************************************************************************/ 
    @AuraEnabled
    public static String getObjectName(Id recordId){
        return string.valueOf(recordId.getsobjecttype());
    }
}