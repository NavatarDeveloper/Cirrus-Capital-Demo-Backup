/*********************************************************************************
** @Module Name : ActivityAssociationLightning
** @Description : Controller for Custom Lookup Component
** @Organization : Navatar Group
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author                  
** 1.0     2018-04-05               Rohit Bisht   
*********************************************************************************/
public with sharing class CustomLookUpCtrl {
    
    //For multiple lookup list of object details
    public static list<LookupWrapper> multiWrpCls;
    //For single lookup object details
    public static LookupWrapper WrpCls;
    
    /*****************************************************************************************************
    * @Name         :   getObjectDetails
    * @Description  :   Method to get the object detail for contact lookup
    * @Parameter    :   objName - Object Name.
    *****************************************************************************************************/
    @AuraEnabled
    public static LookupWrapper getObjectDetails(String objName){
        String layoutResponse;
        string endpointurl ='/services/data/v41.0/tabs';
        layoutResponse = CommonUtility.getDescribeResponse(endpointurl);
        list<fromJSON> layout = (list<fromJSON>)System.JSON.deserialize(layoutResponse ,  list<fromJSON>.class);
        string objectName='';
        boolean breakParentFor = false;
        WrpCls = new LookupWrapper();
        Boolean isCreateable = Schema.getGlobalDescribe().get(objName).getDescribe().isCreateable();
        String objLabel = Schema.getGlobalDescribe().get(objName).getDescribe().getLabel();  
        for(fromJSON tab:layout) {
            if(objName == tab.sobjectName){
                for(cls_icons icn : tab.icons){
                    if(icn.height == 0 && icn.theme== 'theme4' ){
                        String objType = icn.url.split('/')[6]; //standard
                        String tempName = icn.url.split('/')[7]; // account.svg
                        objectName = tempName.split('\\.')[0]; //account
                        WrpCls.pluralLabel = tab.label;
                        WrpCls.objectLabel = objLabel;
                        WrpCls.objectName = tab.sobjectName;
                        WrpCls.isCreateableAccess = isCreateable;
                        WrpCls.IconName = objType+':'+objectName;
                        breakParentFor = true;
                        break;
                    }
                }
            }
            if(breakParentFor){
                breakParentFor = false;
                break;
            }
        }
        if(WrpCls.IconName == null){
        	String tempObjectPluralLabel = Schema.getGlobalDescribe().get(objName).getDescribe().getLabelPlural();
			String tempObjectName = Schema.getGlobalDescribe().get(objName).getDescribe().getName();
            WrpCls.pluralLabel = tempObjectPluralLabel;
            WrpCls.objectLabel = objLabel;
            WrpCls.objectName = tempObjectName;
            WrpCls.isCreateableAccess = isCreateable;
            WrpCls.IconName = '';
        }
        return WrpCls;
    }
    
    /*****************************************************************************************************
    * @Name         :   getObjects
    * @Description  :   Method to get the list of object details to be displayed on the related association field
    * @Parameter    :   objName - Object Name.
    *****************************************************************************************************/
    @AuraEnabled
    public static list<LookupWrapper> getObjects(Boolean isevent){
      /*isevent added by shashank for identifying if attendess are being used in AA3.0*/

        List <sObject> lst = new List <sObject> ();
        String strQuery = '';
        try{
            strQuery = 'SELECT Id, RAS__c FROM navpeII__Navatar_Setup__c Where navpeII__Admin_Setting__c = true';
            lst = Database.query(string.escapesinglequotes(strQuery));
        }
        catch(exception ex){
            strQuery = 'SELECT Id, RAS__c FROM Navatar_Setup__c Where Admin_Setting__c = true';
            lst = Database.query(string.escapesinglequotes(strQuery));
        }
        String RAS='';
        if(isevent == true){ //added by shashank for identifying if attendess are being used in AA3.0 */
            RAS  = '005,003';
        }else{
            RAS = String.valueOf(lst[0].get('RAS__c'));
        }
        list<String> objectAPIName = new list<String>();
        for(integer i=0;i<RAS.split(',').size();i++){
            String keyPrefix = RAS.split(',')[i];
            for( Schema.SObjectType obj : Schema.getGlobalDescribe().Values() ){
                String prefix = obj.getDescribe().getKeyPrefix();
                if(prefix!= null && prefix.equals(keyPrefix)){
                    objectAPIName.add(obj.getDescribe().getName());
                    break;
                }
            }
        }
        objectAPIName.sort();
        String layoutResponse;
        string endpointurl ='/services/data/v41.0/tabs';
        layoutResponse = CommonUtility.getDescribeResponse(endpointurl);
        list<fromJSON> layout = (list<fromJSON>)System.JSON.deserialize(layoutResponse ,  list<fromJSON>.class);
        string objectName='';
        multiWrpCls = new list <LookupWrapper> ();
        
        for(string objName: objectAPIName){
            for(fromJSON tab:layout) {
                 /*added profile label check for user by shashank in AA3.0 */
                if(objName == tab.sobjectName && tab.label!='Profile'){
                    Boolean isCreateable = Schema.getGlobalDescribe().get(objName).getDescribe().isCreateable();
                    String objLabel = Schema.getGlobalDescribe().get(objName).getDescribe().getLabel();
                    for(cls_icons icn : tab.icons){
                        if(icn.height == 0 && icn.theme== 'theme4' ){
                            String objType = icn.url.split('/')[6]; //standard
                            String tempName = icn.url.split('/')[7]; // account.svg
                            objectName = tempName.split('\\.')[0]; //account
                            LookupWrapper multiLW = new LookupWrapper();
                            multiLW.pluralLabel = tab.label;
                            multiLW.objectName = tab.sobjectName;
                            multiLW.objectLabel = objLabel;
                            multiLW.IconName = objType+':'+objectName;
                            multiLW.isCreateableAccess = isCreateable;
                            multiWrpCls.add(multiLW);
                        }
                    }
                }
            }
            
        }
        return multiWrpCls;
    }
    
    /*****************************************************************************************************
    * @Name         :   fetchLookUpValues
    * @Description  :   Method to get searched records based on the input string.
    * @Parameter    :   searchKeyWord - input keyword to be searched.
    *                   ObjectName - API Name of the Object.
    *                   ExcludeitemsList - list of ids which are already displayed on the pills
    *****************************************************************************************************/
    @AuraEnabled
    public static List <sObject> fetchLookUpValues(String searchKeyWord, String ObjectName, List<sObject> ExcludeitemsList) {
        String searchKey = searchKeyWord + '%';
        String searchKey1 = '% ' +searchKeyWord + '%';
        List <sObject> returnList = new List <sObject> ();
        List<string> lstExcludeitems = new List<string>();
		//AA v2.3 Spring 19 Fix
        if(ExcludeitemsList != null && ExcludeitemsList.size()>0){
            for(sObject item : ExcludeitemsList ){
                lstExcludeitems.add(item.id);
            }
        }
        try{
            // Create a Dynamic SOQL Query For Fetch Record List with LIMIT 5 
            string whereClause = '';
            if(ObjectName == 'user'){
                if(searchKeyWord  == ''){
                    whereClause =  'AND LastViewedDate !=null AND IsActive = true';
                }
                else{
                    whereClause =  'AND IsActive = true';
                }
            }
            else if(searchKeyWord  == '' && ObjectName != 'user'){
                whereClause = 'AND LastViewedDate !=null';
            }
            
            String sQuery = '';
            if(ObjectName == 'contact'){
                sQuery =  'select id, Name, Account.Name from ' +ObjectName + ' where (Name LIKE: searchKey OR Name LIKE: searchKey1 OR Account.Name LIKE: searchKey OR Account.Name LIKE: searchKey1) AND Id NOT IN : lstExcludeitems '+whereClause+' order by LastViewedDate DESC NULLS LAST limit 5';
            }
            else if(ObjectName == 'user'){
                sQuery =  'select id, Name, Title from ' +ObjectName + ' where (Name LIKE: searchKey OR Name LIKE: searchKey1) AND Id NOT IN : lstExcludeitems '+whereClause+' order by LastViewedDate DESC NULLS LAST limit 5';
            }else{
                sQuery =  'select id, Name from ' +ObjectName + ' where (Name LIKE: searchKey OR Name LIKE: searchKey1) AND Id NOT IN : lstExcludeitems '+whereClause+' order by LastViewedDate DESC NULLS LAST limit 5';
            }
            List <sObject> lstOfRecords = Database.query(string.escapesinglequotes(sQuery));
            for (sObject obj: lstOfRecords) {
                returnList.add(obj);
            }
            return returnList;
        }
        catch(Exception ex){
            throw new AuraHandledException(ex.getMessage());
        }
    }
    
    /*****************************************************************************************************
    * @Name         :   getRecordDetails
    * @Description  :   Method to get record details which to be displayed selected on the lookup.
    * @Parameter    :   recId - Record Id.
    *                   ObjName - Object Name
    *****************************************************************************************************/
    @AuraEnabled
    public static sobject getRecordDetails(String recId, String ObjName) {
        sobject recDetail;
        try{
            if(recId =='' && ObjName ==''){
                recDetail = [select id, name from user where Id =: UserInfo.getUserId()];
            }
            else{
                String strQuery = 'select id, name from '+ObjName+' where Id =:recId';
                recDetail = database.query(string.escapesinglequotes(strQuery));
            }
            return recDetail;
        }
        catch(Exception ex){
            throw new AuraHandledException(ex.getMessage());
        }
    }
    
    /*****************************************************************************************************
    * @Name         :   getParentRecord
    * @Description  :   Method to get the parent record details which to be displayed selected on the 
    *                   name / related association lookup.
    * @Parameter    :   recId - Record Id.
    *                   ObjName - Object Name
    *****************************************************************************************************/
    @AuraEnabled
    public static sObject getParentRecord( String recId, String objectName) {
        try{
            String strQuery = 'select id, name from '+objectName+' where Id =:recId';
            return database.query(string.escapesinglequotes(strQuery));
        }
        catch(Exception ex){
            throw new AuraHandledException(ex.getMessage());
        }
    }
    
    /*****************************************************************************************************
    * @Name         :   getRelAssoRecords
    * @Description  :   Method to get the records displayed on the related association field.
    * @Parameter    :   recIds - list of Record Ids.
    *****************************************************************************************************/
    @AuraEnabled
    public static list<selectedLookupWrapper> getRelAssoRecords( String recIds) {
        try{
            Set<String> setRelatedAssoIds = new Set<String>();
            setRelatedAssoIds.addAll(recIds.split(','));
            list<selectedLookupWrapper> lstWrp = new list<selectedLookupWrapper>();
            Map<Id, Sobject> mapRecordIdVSNameInSeq = new Map<Id, Sobject>();
            Map<Id, Sobject> mapRecordIdVSName = CommonUtility.populateObjectToSobjectMap(setRelatedAssoIds);

            for(UserRecordAccess ura : [SELECT 	RecordId, HasReadAccess 
                                        FROM	Userrecordaccess
                                        WHERE 	recordId =: mapRecordIdVSName.keySet()
                                        AND		userId = :UserInfo.getUserId()]){
                                            if(!ura.HasReadAccess){
                                                mapRecordIdVSName.remove(ura.recordId);
                                            }
                                        }
			for(string associationId : recIds.split(',')){
                mapRecordIdVSNameInSeq.put(associationId,mapRecordIdVSName.get(associationId));
            }
            
            for(sobject idstr : mapRecordIdVSNameInSeq.values()){
                if(idstr != null){
                    String tempObjName = string.valueof(idstr.getSobjectType());
                    if(Schema.getGlobalDescribe().get(tempObjName).getDescribe().isAccessible()){
                        selectedLookupWrapper sw = new selectedLookupWrapper();
                        sw.recordDetail = idstr;
                        sw.objectName = string.valueof(idstr.getSobjectType());
                        lstWrp.add(sw);
                    }
                }
            }
            return lstWrp;
        }
        catch(Exception ex){
            throw new AuraHandledException(ex.getMessage());
        }
    }
    
    /*****************************************************************************************************
    * @Name         :   getSearchResults
    * @Description  :   Method to get the record details which to be displayed ont the search popup
    * @Parameter    :   searchString - Input Search keyword.
    *                   objectName - Object Name
    *****************************************************************************************************/
    @auraenabled 
    public static finalLayoutWrapper getSearchResults(String searchString, String objectName, List<sObject> ExcludeitemsList){
        String searchKey = searchString + '%';
        String searchKey1 = '% ' +searchString + '%';
        String layoutResponse;
        String columnList = '[';
        try{
            string endpointurl ='/services/data/v41.0/search/layout?q='+objectName;
            layoutResponse = CommonUtility.getDescribeResponse(endpointurl);

            list<CommonUtility.searchLayoutWrapper> layout = (list<CommonUtility.searchLayoutWrapper>)System.JSON.deserialize(layoutResponse ,  list<CommonUtility.searchLayoutWrapper>.class);
            String fieldList = '';
            if(layout[0].searchColumns != null){
                for(CommonUtility.cls_searchColumns objSearchCol : layout[0].searchColumns){
                    String tempFieldName = objSearchCol.name;
                    Schema.DisplayType fielddataType;
                    if(tempFieldName.split('\\.').size() > 1 || tempFieldName.contains('toLabel(')){
                        fielddataType = Schema.getGlobalDescribe().get((objSearchCol.field).split('\\.')[0]).getDescribe().fields.getMap().get((objSearchCol.field).split('\\.')[1]).getDescribe().getType();
                    }else{
                        fielddataType = Schema.getGlobalDescribe().get(ObjectName).getDescribe().fields.getMap().get(objSearchCol.name).getDescribe().getType();
                    }
                    fieldList += objSearchCol.name + ',';
                    if(objSearchCol.name == 'Name'){  // Issue wrapup text and clip text dropdown is not appearing in name field of lightning datatable,Change in AA v3.0 code ,Fixed by Anirudh, Date:05-02-2020
                        columnList += '{"label": "'+objSearchCol.label+'","fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "text","typeAttributes": { "label": { "fieldName": "Name"}, "variant":"base"}},';
                    } 
                    else if(String.valueof(fielddataType) == 'STRING'){
                        columnList += '{"label": "'+objSearchCol.label+'", "fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "text"},';
                    }
                    else if(String.valueof(fielddataType) == 'BOOLEAN'){
                        columnList += '{"label": "'+objSearchCol.label+'", "fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "boolean"},';
                    }
                    else if(String.valueof(fielddataType) == 'PHONE'){
                        columnList += '{"label": "'+objSearchCol.label+'", "fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "phone"},';
                    }
                    else if(String.valueof(fielddataType) == 'email'){
                        columnList += '{"label": "'+objSearchCol.label+'", "fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "email"},';
                    }
                    else if(String.valueof(fielddataType) == 'percent'){
                        columnList += '{"label": "'+objSearchCol.label+'", "fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "percent"},';
                    }
                    else if(String.valueof(fielddataType) == 'url'){
                        columnList += '{"label": "'+objSearchCol.label+'", "fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "url"},';
                    }
                    else if(String.valueof(fielddataType) == 'number'){
                        columnList += '{"label": "'+objSearchCol.label+'", "fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "number"},';
                    }
                    else if(String.valueof(fielddataType) == 'datetime'){
                        columnList += '{"label": "'+objSearchCol.label+'", "fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "date"},';
                    }
                    else if(String.valueof(fielddataType) == 'date'){
                        columnList += '{"label": "'+objSearchCol.label+'", "fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "date-local"},';
                    }
                    else if(String.valueof(fielddataType) == 'currency'){
                        columnList += '{"label": "'+objSearchCol.label+'", "fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "currency"},';
                    }
                    else{
                        columnList += '{"label": "'+objSearchCol.label+'", "fieldName": "'+objSearchCol.name+'", "sortable": "true" ,"type": "text"},';    
                    }  
                }
                if(objectName == 'user'){
                    columnList += '{"type": "action","typeAttributes": { "rowActions": [{ "label": "No actions available", "name": "No actions available" ,"disabled":"true"}] }}';
                }else{
                    columnList += '{"type": "action","typeAttributes": {"rowActions": [{ "label": "Edit", "name": "edit" },{ "label": "Delete", "name": "delete" }]}}';
                }
            }else{
                fieldList += 'Name';
                columnList += '{"label": "Name", "fieldName": "Name", "sortable": "true" ,"type": "button","typeAttributes": { "label": { "fieldName": "Name"}, "variant":"base"}},{"type": "action","typeAttributes": { "rowActions": [{ "label": "Edit", "name": "edit" },{ "label": "Delete", "name": "delete" }] }}';
            } 
            columnList +=']';
            fieldList = fieldList.removeEnd(',');
            List<string> lstExcludeitems = new List<string>();
			//AA v2.3 Spring 19 Fix
            if(ExcludeitemsList != null && ExcludeitemsList.size()>0){
                for(sObject item : ExcludeitemsList ){
                    lstExcludeitems.add(item.id);
                }
            }
            String queryStr = '';
            if(ObjectName == 'user'){
                queryStr = 'SELECT id,'+fieldList+' FROM '+objectName+' where (Name LIKE: searchKey OR Name LIKE: searchKey1) AND  Id NOT IN : lstExcludeitems AND IsActive = true order by LastViewedDate DESC NULLS LAST';
            }
            else if(ObjectName == 'contact'){
                queryStr = 'SELECT id,'+((!fieldList.contains('Account.Name'))?(' Account.Name, '):(''))+fieldList+' FROM '+objectName+' where (Name LIKE: searchKey OR Name LIKE: searchKey1 OR Account.Name LIKE: searchKey OR Account.Name LIKE: searchKey1) AND  Id NOT IN : lstExcludeitems order by LastViewedDate DESC NULLS LAST';
            }else{
                Set<String> objectFields = Schema.getGlobalDescribe().get(ObjectName).getDescribe().fields.getMap().keySet();
                if(objectFields.contains('LastViewedDate')) {
                    queryStr = 'SELECT '+((!fieldList.contains('Id'))?(' Id, '):(''))+fieldList+' FROM '+objectName+' where (Name LIKE: searchKey OR Name LIKE: searchKey1) AND  Id NOT IN : lstExcludeitems order by LastViewedDate DESC NULLS LAST';
                }else{
                    queryStr = 'SELECT '+((!fieldList.contains('Id'))?(' Id, '):(''))+fieldList+' FROM '+objectName+' where (Name LIKE: searchKey OR Name LIKE: searchKey1) AND  Id NOT IN : lstExcludeitems';
                }
                
            }
            list <sobject> searchRecords = new list<sobject>();
            searchRecords = database.query(string.escapesinglequotes(querystr));
            String lstRecord='[';
            for(sobject sObj: searchRecords){
                lstRecord += '{"Id":"'+sObj.id+'",';
                for(string fld : fieldList.split(',')){
                    if(fld.split('\\.').size() > 1 ){
                        if(sObj.getsobject(fld.split('\\.')[0]) != null){
                            if(sObj.getsobject(fld.split('\\.')[0]).get(fld.split('\\.')[1]) == null){
                                lstRecord += '"'+fld+'":"",';
                            }else{
                                string tempStr =  String.valueOf(sObj.getsobject(fld.split('\\.')[0]).get(fld.split('\\.')[1]));
                                lstRecord += '"'+fld+'":"'+tempStr.replaceAll('\\\\','\\\\\\\\').replaceAll('\"','\\\\\"')+'",';
                            }
                        }
                    }
                    else if(fld.contains('toLabel')){
                        String tempFld = fld.replace('toLabel(', '');
                        tempFld = tempFld.removeEnd(')');
                        if(sObj.get(tempFld) == null){
                            lstRecord += '"'+fld+'":"",';
                        }else{
                            string tempStr =  String.valueOf(sObj.get(tempFld));
                            lstRecord += '"'+fld+'":"'+tempStr.replaceAll('\\\\','\\\\\\\\').replaceAll('\"','\\\\\"')+'",';
                        }
                    }
                    else{
                        if(sObj.get(fld) == null){
                            lstRecord += '"'+fld+'":"",';
                        }else{
                            string tempStr =  String.valueOf(sObj.get(fld));
                            if(tempStr == 'true' || tempStr == 'false'){
                                lstRecord += '"'+fld+'":'+boolean.valueOf(tempStr)+',';
                            }else{
                                lstRecord += '"'+fld+'":"'+tempStr.replaceAll('\\\\','\\\\\\\\').replaceAll('\"','\\\\\"')+'",';
                            }
                        }
                    }
                }
                lstRecord = lstRecord.removeEnd(',');
                lstRecord += '},';
            }
            lstRecord = lstRecord.removeEnd(',');
            lstRecord +=']';
            finalLayoutWrapper fLWrapper = new finalLayoutWrapper();
            fLWrapper.listSearchRecords = lstRecord;
            fLWrapper.searchColumns = columnList;
            return fLWrapper;
        }
        catch(Exception ex){
            throw new AuraHandledException(ex.getMessage());
        }
    }
    
    /*****************************************************************************************************
    * @Name         :   deleteSelectedRecord
    * @Description  :   Method to delete the selected record
    * @Parameter    :   recId - record id.
    *****************************************************************************************************/
    @AuraEnabled
    public static void deleteSelectedRecord(Id recId){
        CommonUtility.deleteRecord(recId);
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
    
    public class selectedLookupWrapper{
        @AuraEnabled public sobject recordDetail;
        @AuraEnabled public String objectName;  
    }    
    
    public class finalLayoutWrapper{
        @AuraEnabled public String listSearchRecords;
        @AuraEnabled public String searchColumns;  
    }
    
    public class LookupWrapper{
        @AuraEnabled public String pluralLabel;
        @AuraEnabled public String objectName;  
        @AuraEnabled public String IconName; 
        @AuraEnabled public String objectLabel; 
        @AuraEnabled public boolean isCreateableAccess;
    }     
    
    public class fromJSON{
        public cls_colors[] colors;
        public boolean custom;
        public cls_icons[] icons;
        public String label;    //DemoObjects
        public String sobjectName;  //DemoObject__c
    }

    class cls_colors {
        public String color;    //2ECBBE
        public String context;  //primary
        public String theme;    //theme4
    }
    class cls_icons {
        public String contentType;  //image/png
        public Integer height;  //32
        public String theme;    //theme3
        public String url;  //https://activityassociation-dev-ed.my.salesforce.com/img/icon/reports32.png
        public Integer width;   //32
    }
}