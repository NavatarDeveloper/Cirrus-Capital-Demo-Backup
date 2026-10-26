/*
* Copyright (c) 2018, salesforce.com, inc.
* All rights reserved.
* SPDX-License-Identifier: BSD-3-Clause
* For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/BSD-3-Clause
*/
public class sdgNamespaceUtility2 {
    //Self referential finds the current namespace
    private static string namespace = '';
    private static boolean isloaded = false;
    public static Set<Id> userIdsForMyTeam = new Set<Id>(); 
    public static List<Id> innerFilterIds = new List<Id>();
    
    
    
    public static string GetNamespace()
    {
        if (!isloaded)
        {
	    Organization ac = [SELECT Id, NamespacePrefix FROM Organization];
            //ApexClass ac = [SELECT Id, NamespacePrefix,name FROM ApexClass where name = 'sdgNamespaceUtility2' limit 1];
            if (ac!=null)
            {
                if (String.isNotBlank(ac.NamespacePrefix))
                {
                    namespace = ac.NamespacePrefix + '__';
                }
                isloaded = true;
            }
            
        }
        return namespace;
        
    }
    
    // Added By Sameer get all the grouping query data for SDG
    public static sdgcontroller.groupingResponse prepareGroupingData(String main_Query,String groupingQuery,String sdgFieldId, String connectionid,List<String> setIdsToFilter){
        sdgcontroller.groupingResponse res = new sdgcontroller.groupingResponse();
        String fieldToCount; 
        String objectName;
        String fieldApi;  
        String fieldType;
        String Regex = '\\(+([a-zA-Z]\\w+)\\)';
        String strengthQuery;
        //To make mapping field dynamic
        String parentFieldToAggregate = 'Id'; 
        //Making URL for primary child
        String primaryid, primaryName,dateField;
        Boolean isChildQuery = false;
        Set<String> setObjId = new Set<String>();
        
        Map<String,string> mapRecordIdToData = new Map<String,string>();
        Map<String,string> mapFieldIdRecordIdToData = new Map<String,string>();
        if (main_Query.containsIgnoreCase('<<idfromcomponent>>')) {
            main_Query = main_Query.replaceAll('(?i)'+'<<idfromcomponent>>', ':setIdsToFilter');
        }
        if (main_Query.containsIgnoreCase('<<connectionid>>')) {
            main_Query = main_Query.replaceAll('(?i)'+'<<connectionid>>', connectionid);
        }
        system.debug('main_Query ->'+main_Query);
        List<Sobject> listResultData = database.query(main_Query);
        List<AggregateResult> listAggregateResult = new list<AggregateResult>();
        //groupingQuery = groupingQuery.toLowerCase();
        //Set is child query flag
        if(!groupingQuery.containsIgnoreCase(' group ')){
            isChildQuery = true;
        }
        
        if (groupingQuery.containsIgnoreCase('<<connectionid>>')) {
            groupingQuery = groupingQuery.replaceAll('(?i)'+'<<connectionid>>', connectionid);
        }
        //Get fields to count
        if(String.isNotBlank(groupingQuery) && groupingQuery.split('<<').size() > 1){
            fieldToCount = groupingQuery.split('<<')[1].split('>>')[0].trim();
            //To store field to be used for grouping (by default ID)
            mapFieldIdRecordIdToData.put(sdgFieldId+'groupBy','Id');
            if(fieldToCount.contains(',')){
                if(String.isNotBlank(fieldToCount.split(',')[1])){
                    parentFieldToAggregate = fieldToCount.split(',')[1].trim();
                    //Override field to be used for grouping 
                    mapFieldIdRecordIdToData.put(sdgFieldId+'groupBy',parentFieldToAggregate);
                }
                fieldToCount = fieldToCount.split(',')[0].trim();
            }
        }	
        
        //Prepare set of all id's to query on related objects
        for(sobject o : listResultData){
            setObjId.add(String.valueOf(o.get(parentFieldToAggregate)));
        }
        //commented by shashank for Grouping Query Approach change from ; to {;}
        /* if (groupingQuery.containsIgnoreCase(';')) {
res.groupingMap =  JSON.serialize(processMultipleQuery(groupingQuery, sdgFieldId, setObjId));
return res;
}*/
        groupingQuery = processInnerQuery(groupingQuery);
        
        //If groupingQuery is not blank(i.e. child records to be queried to get related data)
        if(String.isNotBlank(groupingQuery) && groupingQuery.split('<<').size() > 1){
            String groupedBy = groupingQuery.split('<<')[1].split('>>')[0];
            groupingQuery = groupingQuery.replace('<<'+groupedBy+'>>',' :setObjId');
            //Add limit to query if it doesn't exist
            if(!groupingQuery.containsIgnoreCase(' limit ')){
                groupingQuery += ' LIMIT 50000';
            }
            
            if(!isChildQuery){
                string tempGroupingQuery = groupingQuery.toUpperCase().split('FROM ')[0];
                objectName = groupingQuery.toUpperCase().split('FROM ')[1].split('WHERE')[0];
                Pattern regexPattern = Pattern.compile(Regex);
                Matcher regexMatcher = regexPattern.matcher(tempGroupingQuery);
                if (regexMatcher.find() && regexMatcher.groupCount() > 0) {
                    fieldApi = regexMatcher.group(1);
                }
                
                fieldType = checkFieldType(objectName,fieldApi);
                listAggregateResult = database.query(groupingQuery);
				// system.debug('fieldToCount '+fieldToCount);
				// system.debug('groupingQuery '+groupingQuery);
				// system.debug('setObjId '+setObjId);
				// system.debug('listAggregateResult '+listAggregateResult);
                for(AggregateResult ag : listAggregateResult){
                    if(String.valueOf(ag.get(fieldToCount)) != null) //Condition added for bug fixing (00028539) in v1.3 Phase-4 by Rahulk
                        mapRecordIdToData.put(String.valueOf(ag.get(fieldToCount)),STRING.valueOf(ag.get('expr0')));
                }
            }else{
                system.debug('groupingQuery -->'+groupingQuery);
                string tempGroupingQuery = groupingQuery.toUpperCase().split('FROM ')[0].split('SELECT')[1];
                system.debug('tempGroupingQuery ->'+tempGroupingQuery);
                if(tempGroupingQuery!=''){
                    if(tempGroupingQuery.split(',').size() >= 2){
                        primaryid = tempGroupingQuery.split(',')[0].trim();
                        primaryName = tempGroupingQuery.split(',')[1].trim(); 
                        dateField = tempGroupingQuery.split(',').size()==3?tempGroupingQuery.split(',')[2].trim():dateField;
                    }
                }
                
                List<Sobject> listChildRecords = database.query(groupingQuery);
                for(sobject sobj : listChildRecords){
                    if(mapRecordIdToData.containskey(String.valueOf(sobj.get(fieldToCount)))){
                        string existingNames = mapRecordIdToData.get(String.valueOf(sobj.get(fieldToCount)))+','+ getDataValueFromSobj(sobj,primaryName);
                        mapRecordIdToData.put(String.valueOf(sobj.get(fieldToCount)),existingNames);
                    }else{
                        mapRecordIdToData.put(String.valueOf(sobj.get(fieldToCount)),getDataValueFromSobj(sobj,primaryName));    
                    }
                }
            }
            
            for(Sobject so : listResultData){
                if(so.get(parentFieldToAggregate)!=null){
                    string keyFieldVal = (string)so.get(parentFieldToAggregate);
                    if(mapRecordIdToData.containskey(keyFieldVal) && mapRecordIdToData.get(keyFieldVal) != null && mapRecordIdToData.get(keyFieldVal) != '&nbsp;'){
                        mapFieldIdRecordIdToData.put(sdgFieldId+keyFieldVal,mapRecordIdToData.get(keyFieldVal));
                    }
                    else{
                        //Check if result of GroupingQuery is date then display reslut otherwise blank for bugfixing(00028140)
                        if(fieldType=='DATE'|| fieldType=='DATETIME'){
                            mapFieldIdRecordIdToData.put(sdgFieldId+keyFieldVal,'');
                        }else{
                            mapFieldIdRecordIdToData.put(sdgFieldId+keyFieldVal,(!isChildQuery?'0':''));
                        }
                    }
                }else{
                    mapFieldIdRecordIdToData.put(sdgFieldId+'noData',(!isChildQuery?'0':''));
                }
            }
        }
        system.debug('mapFieldIdRecordIdToData '+mapFieldIdRecordIdToData);
        res.groupingMap = JSON.serialize(mapFieldIdRecordIdToData);
        return res; 
    }
    
    //Get related data by parsing sobject
    public static string getDataValueFromSobj(Sobject sobj, string fieldToGet){
        String fieldValue;
        list<String> fieldPath = fieldToGet.split('\\.');
        for(Integer i=0;i<fieldPath.size()-1;i++){
            sobj = sobj.getSObject(fieldPath[i]);
        }
        fieldValue = String.valueOf(sobj.get(fieldPath.get(fieldPath.size()-1)));
        return fieldValue;
    }
    
    // used to get Record Id and record name after passing related Associations record Ids Set.
    public static Map<Id, Sobject> populateObjectToSobjectMap(set<String> relatedAssociations){
        try{
            
            Map<String, Schema.SObjectType> gd;
            Map<String,string> PrefixToObjNameMap = new Map<String,String>(); //Variable to store prefix ids to avoid describe calls for same object
            map<String,Set<Id>> ObjectnametoSetRecIdsMap = new map<String,Set<Id>>();
            map<Id,Sobject> mapIdtosobjectName = new map<Id,Sobject>();
            if(gd==null){
                gd =  Schema.getGlobalDescribe(); 
            }
            for(String relatedRecordId : relatedAssociations){
                //Get prefix to get object name
                String prefix = relatedRecordId.substring(0,3);
                String objectName = '';
                
                //Check if map already contains prefix object
                if(PrefixToObjNameMap.containsKey(prefix)){
                    //Store object name
                    objectName = PrefixToObjNameMap.get(prefix);
                    if(gd.get(objectName).getDescribe().isAccessible()){
                        //Check if objectToSetId contains object
                        if(ObjectnametoSetRecIdsMap.containsKey(objectName)){
                            Set<Id> tempSet = ObjectnametoSetRecIdsMap.get(objectName);
                            tempSet.add(relatedRecordId);
                            ObjectnametoSetRecIdsMap.put(objectName,tempSet);
                        }else{
                            ObjectnametoSetRecIdsMap.put(objectName,new Set<Id>{relatedRecordId});
                        }
                    }
                }
                //Else make describe call and add to map
                else{
                    objectName = findObjectNameFromRecordIdPrefix(prefix,gd);
                    if(gd.get(objectName).getDescribe().isAccessible()){
                        //Add object name and related id to map
                        ObjectnametoSetRecIdsMap.put(objectName, new Set<Id>{relatedRecordId});
                        //add prefix and object name value to map
                        PrefixToObjNameMap.put(prefix,objectName);
                    }
                }
                
                
            }
            
            if(ObjectnametoSetRecIdsMap != null){
                mapIdtosobjectName =  getSobjectRecords(ObjectnametoSetRecIdsMap);
            }
            
            return mapIdtosobjectName ;
        }
        catch(Exception ex){
            system.debug('Exception::'+ex.getLineNumber()+':'+ex);
            return null ;
        }
    }
    
    /***************************************************************************************************** 
* @Description  : Returns mapofId to sobject to get name of particluar record
* @Parameter    : Map of object name vs record ids for that object
*                
*****************************************************************************************************/
    public static Map<Id, Sobject> getSobjectRecords(Map<String, Set<id>> objNamevsRecIds){
        
        Map<Id, Sobject> recIDvsRecord = new Map<Id, Sobject>();
        try{
            for(String objName :objNamevsRecIds.keyset()){
                Set<id> recIds = objNamevsRecIds.get(objName);
                Map<Id, Sobject> tempRecIDvsRecord = new Map<Id, Sobject>(Database.query('SELECT Id, Name FROM '+objName+' WHERE Id IN '+':recIds'));
                if(tempRecIDvsRecord.size() > 0)
                    recIDvsRecord.putAll(tempRecIDvsRecord);
            }
            return recIDvsRecord;
        }catch(Exception ex){
            return null;
        }
    }
    
    
    /*****************************************************************************************************
* @Name         :   findObjectNameFromRecordIdPrefix
* @Description  :   Method to Get record name based on record id prefix
* @Param        :   idPrefix - id or prefix of record id
*                   gd  -   global describe from schema
*****************************************************************************************************/
    public static String findObjectNameFromRecordIdPrefix(String idPrefix, Map<String, Schema.SObjectType> gd){
        String objectName = '';
        try{
            //Get prefix from record ID assuming that at least 3 characters are passed
            //String myIdPrefix = String.valueOf(recordIdOrPrefix).substring(0,3);
            
            //Loop through all the sObject types returned by Schema
            for(Schema.SObjectType stype : gd.values()){
                Schema.DescribeSObjectResult r = stype.getDescribe();
                String prefix = r.getKeyPrefix();
                
                //Check if the prefix matches with requested prefix
                if(prefix!=null && prefix.equals(idPrefix)){
                    objectName = r.getName();
                    break;
                }
            }
        }catch(Exception e){
            System.debug(e);
        }
        return objectName;
    }
    
    /*****************************************************************************************************
* @Name         :   checkFieldType 
* @Description  :   Method to return type of field
* @Param        :   Get ObjectName and field Api and method return type of field  
*****************************************************************************************************/
    public static String checkFieldType(String objectName, String fieldName){
        String fieldType = '';
        try{
            SObjectType r = ((SObject)(Type.forName('Schema.'+objectName.trim()).newInstance())).getSObjectType();
            DescribeSObjectResult d = r.getDescribe();
            fieldType = String.valueOf(d.fields.getMap().get(fieldName).getDescribe().getType());
        }Catch(Exception e ){
            System.debug(e);          
        }
        return fieldType;
    }
    //modified by shashank for making getInnerQueryResults a generic method to be used by sdgQueryEngine
    public static String processInnerQuery(String query) {
        String groupingFilterRegex = '\\{(.+)\\}';
        innerFilterIds = getInnerQueryResults(query);
        query = query.replaceAll(groupingFilterRegex, ':innerFilterIds');    
        system.debug('query '+query);
        return query;
    }
    //created by shashank for processing subquery in Grouping Query
    public static list<id> getInnerQueryResults(String query){
        Set<Id> innerFilterIds = new Set<Id>();
        String groupingFilterRegex = '\\{(.+)\\}';
        
        if (String.isNotBlank(query)) {
            Pattern regexPattern = Pattern.compile(groupingFilterRegex);
            Matcher regexMatcher = regexPattern.matcher(query);
            if (regexMatcher.find() && regexMatcher.groupCount() > 0) {
                String innerQuery = regexMatcher.group(1);
                for(string subQuery : innerQuery.trim().split(';')){
                    if(String.isNotBlank(subQuery)){
                        String fieldName = subQuery.toLowerCase().split('from')[0].replace('select', '').trim();
                        System.debug(subQuery);
                        for (sObject record : (List<SObject>) Database.query(subQuery)) {
                            if(record.get(fieldName)!=null){
                                innerFilterIds.add((Id) record.get(fieldName));    
                            }
                            
                        }    
                    }
                }
            }
        }
        return new List<Id>(innerFilterIds);
    }
    
    public static Map<String, String> processMultipleQuery(String groupingQuery, String sdgFieldId, Set<String> setObjId) {
        Map<String, Set<String>> keyIdToSetId = new Map<String, Set<String>>();
        Map<String, String> returnMap = new Map<String, String>();
        Integer i = 0;
        for (String query : groupingQuery.split(';')) {
            innerFilterIds = new List<Id>();
            query = processInnerQuery(query);
            
            List<String> fromSplit = query.toLowerCase().split('from');
            String fieldsString = fromSplit[0].toLowerCase().replace('select', '');
            List<String> fields = fieldsString.trim().replace(' ', '').split(',');
            String firstField = fields[0];
            String secondField = fields[1];
            
            if (query.containsIgnoreCase('<<')) {
                String groupedBy = query.split('<<')[1].split('>>')[0];
                query = query.replace('<<'+groupedBy+'>>',' :setObjId');
            }
            //Add limit to query if it doesn't exist
            if(!query.containsIgnoreCase(' limit ')){
                query += ' LIMIT 50000';
            }
            
            for (SObject record : Database.query(query)) {
                String firstFieldValue = getDataValueFromSobj(record,firstField);
                String secondFieldValue = getDataValueFromSobj(record,secondField);
                if (!keyIdToSetId.containsKey(firstFieldValue)) {
                    keyIdToSetId.put(firstFieldValue, new Set<String>());
                }
                keyIdToSetId.get(firstFieldValue).add(secondFieldValue);
            }
        }
        
        returnMap.put(sdgFieldId+'groupBy','Id');
        for (String key : keyIdToSetId.keySet()) {
            returnMap.put(sdgFieldId + key, String.valueOf(keyIdToSetId.get(key)));
        }
        
        System.debug(returnMap);
        return returnMap;
    }
}