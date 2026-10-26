/*
@created by : Shashank Singla
@created on : 25-04-2020
@Used by : ConnectionsComponent.cmp
@purpose: To create Related list in a way that it can accommodate to show current object's related records and Parent Object Related Records as well including parent object fields, how cool is that??
@Change Date:   20210517 Change Without sharing to with sharing.
                20210701 V1.1 Changes : 1. Scenario : Handling same contact record visible as a Connection on its own record page
                                           Modification : Added filter condition when adding subQuery IDs to exclude current page record ID
                                        2. Scenario : For Contact record, display total no. of deals, touchpoints and events which are common between record id and the related connection id
                                           Modification : Added condition to check if <<recordId>> exists in inner query & executed the last map formation loop only if it doesnt exist in inner query.
                                        3. Scenario : Image section to be removed completely from front-end if in design Image Field attribute value is blank
                                           Modification : - Added getter in connectionsComponentLwc to check for existance of Image Field design attribute.
                                                          - Passed value of getter from connectionsComponentLwc to connectionwidgetlwc & used the received value for conditional visibility of image.
                                                          - Performed necessary CSS changes to maintain CSS if image exists or, not.
*/
public with sharing class ConnectionsController {
    
    private static set<String> recordIdSet = new Set<String>();
    private static String pageRecordId;
    
    //Fetches the schema of the fields being used in the query & the response wrapper data
    @auraEnabled
    public static connectionResponseWrapper.responseClass SchemaFetcher (string mainQuery){
        connectionResponseWrapper.responseClass result = new connectionResponseWrapper.responseClass();
        try{
            ConnectionsUtility.globalSchema = Schema.getGlobalDescribe();
            ConnectionsUtility.tabSetDesc = Schema.describeTabs();
            connectionResponseWrapper.responseWrapper responseWrapper = new connectionResponseWrapper.responseWrapper();
            responseWrapper  = ConnectionsUtility.fetchObjectSchema(mainQuery);
            result.dataWrapper = new list<connectionResponseWrapper.responseWrapper>{responseWrapper};
                result.serverStatus = 'success';
        }catch(exception ex){
            result.serverStatus = ex.getMessage() + ' - '+ ex.getStackTraceString();
        }
        return result;
    }

    //Fetches the data to be displayed in the component
    @auraEnabled
    public static connectionResponseWrapper.responseClass fetchRelatedLists(string configObject,String subQueryIdsString, string recordId){
        connectionResponseWrapper.responseClass result = new connectionResponseWrapper.responseClass();
        try{
            pageRecordId = recordId;
            connectionResponseWrapper.configuration config = (connectionResponseWrapper.configuration) JSON.deserialize(configObject,connectionResponseWrapper.configuration.class);
            List<string> subQueryIds = (list<string>) JSON.deserialize(subQueryIdsString,List<string>.class);
            system.debug('configList ->'+config);
            
            fetchRelatedList(result,config.mainQuery,config.firstField,recordId,subQueryIds,config.filter,config.sortBy);
            result.recordsCount = recordIdSet.size();
            result.recordIdSet = new List<String>(recordIdSet);
        }catch(exception ex){
            result.serverStatus = Ex.getMessage()+'--'+ex.getStackTraceString();
            system.debug('Exception occured-->'+Ex.getMessage()+'--'+ex.getStackTraceString());
        }
        return result;
    }
    
    /*Main method to retrieve the list of field Structure and the record List for the Specified params.
    * objectQuery --> It has a specific format in which it works like --> Select id,name.Account.Name from Contact where  AccountId='<<AccountId>>' and Id!='<<recordId>>'
    the API name should be in this <<>> should be exact API Name including namespace if any and only for recordID field variable should be recordId and rest will be taken care by code.
    * recordId --> current Page Object's Record Id
    * sdgName  --> SDG to be queried based on name for showing.
    */
    
    public static connectionResponseWrapper.responseClass fetchRelatedList(connectionResponseWrapper.responseClass result,string objectQuery,string firstField,string recordId,List<string>subQueryIds , String filter, String sortBy){
        if(objectQuery!='' && objectQuery!=null)
        {
            objectQuery = objectQuery;
            string whereQuery ='';
            string CurrentPageObject;
            if(recordId!='' && recordId!=null){
                objectQuery = objectQuery.replaceAll('(?i)'+'<<recordid>>', recordId);
                CurrentPageObject = ((Id)recordId).getSObjectType().getDescribe().getName();
            }
            objectQuery = objectQuery.replaceAll('(?i)'+'<<userid>>',UserInfo.getUserId());
            
            if(objectQuery.contains('<<')){
                objectQuery = connectionsUtility.getRelatedfieldValue(objectQuery,CurrentPageObject,recordId);
            }
            if(subQueryIds.size()>0){
                whereQuery = ' ( ID In ('+ String.join(subQueryIds,',')+') ) ';
            }else{
                whereQuery = ' ( ID In (' +'\''+'\''+') ) ';
            }
            if(String.isNotBlank(filter)) {
                whereQuery = String.isNotBlank(whereQuery)? ( whereQuery+' AND '+ filter) : filter;
            }
            objectQuery = whereQuery!=''?objectQuery +' WHERE '+whereQuery:objectQuery;
            objectQuery = String.isNotBlank(sortBy) ? (objectQuery +' Order By '+sortBy) : objectQuery;
            objectQuery = objectQuery.replaceAll('(?i)'+'<<userid>>',UserInfo.getUserId()); 
            objectQuery = objectQuery+' LIMIT 50000';
            system.debug('objectQuery-->'+objectQuery);
            result.resultData = new list<Sobject>(Database.query(objectQuery));
            //Field List Part START
            if(result.resultData.size()>0){
                for(sobject sobj : result.resultData)
                {
                    String idValue = (string) ConnectionsUtility.getIdFieldValue(sobj,firstField);
                    if(idValue!=null)
                        recordIdSet.add(idValue);
                }
            }
            
        }
        return result;
    }
    //Fetches the IDs of records whose data is to be displayed in the component
    @auraEnabled
    public static connectionResponseWrapper.responseClass processSubQuery(String subQuery,string pageRecordId){
        connectionResponseWrapper.responseClass res = new connectionResponseWrapper.responseClass();
        try{
            string outerWhereQuery ='';        
            Set<String> outerIds = new Set<String>();
            string singleQuery = subQuery;
            Set<String> relatedIds = new Set<String>();  
            if(pageRecordId!=null && pageRecordId!=''){
                singleQuery = singleQuery.replaceAll('(?i)'+'<<recordid>>', pageRecordId);
            }
            singleQuery = singleQuery.replaceAll('(?i)'+'<<userid>>', Userinfo.getUserId());
            if(singleQuery.containsIgnoreCase('{'))
            {
                string innerQuery = singleQuery.substringBetween('{','}');
                system.debug('innerQuery->'+innerQuery);
                list<sobject> innerQResults = database.query(innerQuery);
                list<string> innerQFields = innerQuery.substring(innerQuery.indexOfIgnoreCase('select')+6,innerQuery.indexOfIgnoreCase('from')).trim().split(',');
                string innerIdField =innerQFields[0].trim();
                for(sobject sobj :innerQResults){
                    Id idValue = ConnectionsUtility.getIdFieldValue(sobj,innerIdField);
                    if(idValue!=null){
                        relatedIds.add('\''+idValue+'\'');     
                    }
                    
                }
                string ids = relatedIds.size()>0?String.join((Iterable<String>)relatedIds,','):'\''+'\'';
                singleQuery = singleQuery.substring(0,singleQuery.indexOf('{'))+'('+ids+')'+singleQuery.substring(singleQuery.indexOf('}')+1,singleQuery.length());
            }    
            system.debug('singleQuery post Id Embed -> '+singleQuery);
            list<sobject> outerqueryResults  = database.query(singleQuery);
            
            list<string> outerQFields = singleQuery.substring(singleQuery.indexOfIgnoreCase('select')+6,singleQuery.indexOfIgnoreCase('from')).trim().split(',');
            string outerIdField =outerQFields[0].trim();
            for(sobject sobj :outerqueryResults){
                Id idValue = ConnectionsUtility.getIdFieldValue(sobj,outerIdField);
                //Added '&& idValue != pageRecordId' in below if condition by Lakshya on 20210628 as per CR to remove record page ID from subQueryIds list
                if(idValue!=null && idValue != pageRecordId){
                    outerIds.add('\''+idValue+'\'');    
                }
                
            }
            system.debug('Main relatedIds ->'+outerIds);
            res.recordIdSet = new List<String>(outerIds);
        }catch(exception ex){
            system.debug('ex ==>'+ ex.getMessage()+ ex.getStackTraceString());
            res.serverStatus = 'Error Occured -> '+ex.getMessage()+ ex.getStackTraceString();
        }
        
        return (res);
    }
    
    //Fetches & prepares the data to be displayed as touchpoints in the component
    @auraEnabled
    public static connectionResponseWrapper.touchpointWrapper getTouchpoints(string touchpointWrap,string touchpoint,string recordId,list<Id> recordIdSet){
        connectionResponseWrapper.touchpointWrapper wrapper;
        Map<Id,set<Id>> conVsDealSet = new Map<Id,Set<Id>>();
        Map<Id,set<Id>> mEventVsIdSet = new Map<Id,Set<Id>>();
        Map<Id,set<Id>> conVsRelatedIds = new Map<Id,Set<Id>>();
        Set<Id> innerResults = new Set<Id>();
        //Added iqContainsRecordId by Lakshya on 20210629 as per new CR to manage Connection queries for Contact sObject
        Boolean iqContainsRecordId = touchpoint.substringBetween('{', '}').containsIgnoreCase('<<recordId>>');
        if(touchpointWrap!='' && touchpointWrap!=null){
            wrapper = (connectionResponseWrapper.touchpointWrapper) JSON.deserialize(touchpointWrap, connectionResponseWrapper.touchpointWrapper.class);    
        }else{
            wrapper = new connectionResponseWrapper.touchpointWrapper();    
        }
        try{
            conVsDealSet = wrapper.map1String!=''?(Map<Id,Set<Id>>) JSON.deserialize(wrapper.map1String, Map<Id,Set<Id>>.class):conVsDealSet;
            mEventVsIdSet = wrapper.map2String!=''?(Map<Id,Set<Id>>) JSON.deserialize(wrapper.map2String, Map<Id,Set<Id>>.class):mEventVsIdSet;
            conVsRelatedIds = wrapper.touchpointDataString!=''?(Map<Id,Set<Id>>) JSON.deserialize(wrapper.touchpointDataString, Map<Id,Set<Id>>.class):conVsRelatedIds;
            touchpoint = touchpoint;
            if(recordId!=null && recordId!=''){
                touchpoint = touchpoint.replaceAll('(?i)'+'<<recordid>>',recordId);
            }
            touchpoint = touchpoint.replaceAll('(?i)'+'<<userid>>',UserInfo.getUserId());
            //string innerQuery = touchpoint.substringBetween('{','}').trim().replaceAll('\''+'(?i)'+'<<relatedids>>'+'\'',':recordIdSet');
            //Replaced above line with below 2 line by Lakshya on 20210629 to handle <<relatedIds>> in outer query as well
            touchpoint = touchpoint.trim().replaceAll('\''+'(?i)'+'<<relatedids>>'+'\'',':recordIdSet');
            string innerQuery = touchpoint.substringBetween('{','}');
            List<string> innerQFields = innerQuery.substring(innerQuery.indexOfIgnoreCase('select')+6,innerQuery.indexOfIgnoreCase('from')).trim().split(',');
            system.debug('innerQuery -> '+innerQuery);
            list<Sobject> innerQResults = database.query(innerQuery);
            system.debug('innerQResults -> ' + innerQResults);
            if(innerQResults.size()>0){
                string innerIdField;
                string innerWhereField;
                if(innerQFields.size()==1){
                    innerIdField =innerQFields[0].trim();
                    innerWhereField =innerQFields[0].trim();
                }else if(innerQFields.size()==2){
                    innerIdField =innerQFields[0].trim();
                    innerWhereField =innerQFields[1].trim();
                }
                system.debug('inner q map ->'+innerIdField +' --> '+ innerWhereField);
                
                for(sobject sobj :innerQResults)
                {
                    Id idField = ConnectionsUtility.getIdFieldValue(sobj,innerIdField);
                    Id whereFieldVal =  ConnectionsUtility.getIdFieldValue(sobj,innerWhereField);
                    if(idField!=null){
                        if(whereFieldVal!=null && conVsDealSet.containsKey(whereFieldVal)){
                            set<Id> relIds = conVsDealSet.get(whereFieldVal);
                            relIds.add(idField);
                            conVsDealSet.put(whereFieldVal,relIds);
                        }else if(whereFieldVal!=null){
                            conVsDealSet.put(whereFieldVal,new set<Id>{idField});
                        }
                        innerResults.add(idField);
                    }
                }
                system.debug('conVsDealSet -> '+conVsDealSet);
                touchpoint = touchpoint.substring(0,touchpoint.indexOf('{'))+':innerResults'+ touchpoint.substring(touchpoint.indexOf('}')+1,touchpoint.length());
                
                system.debug('touchpoint ->'+touchpoint);
                List<string> touchpointQFields = touchpoint.substring(touchpoint.indexOfIgnoreCase('select')+6,touchpoint.indexOfIgnoreCase('from')).trim().split(',');                
                List<Sobject> finalQueryresults = database.query(touchpoint);

                string outerIdField;
                string outerWhereField;
                if(touchpointQFields.size() == 1){
                    outerIdField = touchpointQFields[0].trim();
                    outerWhereField = touchpointQFields[0].trim();
                }else if(touchpointQFields.size() == 2){
                    outerIdField = touchpointQFields[0].trim();
                    outerWhereField = touchpointQFields[1].trim();
                }
                for(sobject sobj :finalQueryresults)
                {
                    Id idFieldval = ConnectionsUtility.getIdFieldValue(sobj,outerIdField);
                    Id wherefieldVal = ConnectionsUtility.getIdFieldValue(sobj,outerWhereField);
                    
                    if( idFieldval!=null && wherefieldVal!=null && mEventVsIdSet.containsKey(wherefieldVal)){
                        set<Id> relIds = mEventVsIdSet.get(wherefieldVal);
                        relIds.add(idFieldval);
                        mEventVsIdSet.put(wherefieldVal,relIds);
                    }else if(idFieldval!=null && wherefieldVal!=null){
                        mEventVsIdSet.put(wherefieldVal,new set<Id>{idFieldval});
                    }
                }
                system.debug('mEventVsIdSet ->'+mEventVsIdSet);
                
                //Moved code inside for inside if condition by Lakshya on 20210629 as per new CR to manage Connection queries for Contact sObject
                if(!iqContainsRecordId){
                    for(Id conId : conVsDealSet.keySet()){
                        Set<Id> relIds = new Set<Id>();
                        for(Id meId : conVsDealSet.get(conId)){
                            if(mEventVsIdSet.containskey(meId)) relIds.addAll(mEventVsIdSet.get(meId));
                        }    
                        
                        relIds.remove(conId);
                        if(conVsRelatedIds.containsKey(conId)){
                            set<Id> existingIds = conVsRelatedIds.get(conId);
                            existingIds.addAll(relIds);
                            conVsRelatedIds.put(conId,existingIds);
                        }else{
                            conVsRelatedIds.put(conId,relIds);
                        }
                    }    
                }
                
            }
            wrapper.map1String = JSON.serialize(conVsDealSet);
            wrapper.map2String = JSON.serialize(mEventVsIdSet);
            //Modified below data assignment by Lakshya on 20210629 as per new CR to manage Connection queries for Contact sObject
            wrapper.touchpointDataString = iqContainsRecordId ? JSON.serialize(mEventVsIdSet) : JSON.serialize(conVsRelatedIds);
            wrapper.status = 'success';
        }catch(exception ex){
            wrapper.status = ex.getMessage()+ ' -- '+ ex.getStackTraceString();
            system.debug('Exception --> '+wrapper.status);
        }
        return wrapper;        
    }
}