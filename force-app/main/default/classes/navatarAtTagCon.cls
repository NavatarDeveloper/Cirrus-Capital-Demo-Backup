public with sharing class navatarAtTagCon {
    @AuraEnabled
    public static String getRelatedData(String searchString, String searchObjects, String allTaggedRecords){
        try {

            //List<RecordWrapper> allTaggedRecordsList = (List<RecordWrapper>)Json.deserialize(allTaggedRecords, (List<RecordWrapper>.class));
            List<RecordWrapper> allTaggedRecordsList = new List<RecordWrapper>();
            // get ids of already tagged records.
            List<String> taggedRecordIds = new List<String>();
            For(RecordWrapper recWrap : allTaggedRecordsList){
                if(recWrap.Id != null){
                    taggedRecordIds.add(recWrap.Id.substring(0,15));
                }
            }

            system.debug('taggedRecordIds=='+taggedRecordIds);
            // make searchString 
            string soqlSearch = string.escapesinglequotes(searchString);
            searchString = '%' +searchString + '%';

            list<LookupWrapper> multiWrpCls = (list<LookupWrapper>)JSON.deserialize(searchObjects, list<LookupWrapper>.class);
            List<RecordWrapper> recordList = new List<RecordWrapper>();
            system.debug('multiWrpCls=='+multiWrpCls);

            List<string> soslObjList = new List<string>();
            Map<String, String> objNameVsObjIcon = new Map<String, String>();

            //generate dynamic sosl based on set-up objects of AA.
            For(LookupWrapper obj : multiWrpCls){
                objNameVsObjIcon.put(obj.objectName, obj.IconName);
                boolean isObjAccess = Schema.getGlobalDescribe().get(obj.objectName).getDescribe().isAccessible();
                if(isObjAccess){
                    string str = string.escapesinglequotes(obj.objectName)+' ( ID, Name Where name like \''+searchString +'\')';
                    soslObjList.add(str);
                }
            }
            system.debug('soslObjList=='+soslObjList);
            string soslQry = 'FIND \''+ soqlSearch + '\'  IN ALL FIELDS RETURNING ' +  string.join(soslObjList,',');
            system.debug('soslQry=='+soslQry);
            List<List <sObject>> myQuery = search.query(soslQry);

            //get data from sosl result and store it on wrapperList
            For(List <sObject> sobjlist : myQuery){
                For(SObject sObj : sObjList){
                    //if(!taggedRecordIds.contains(((String)sObj.get('ID')).substring(0,15))){
                        RecordWrapper recWrap = new RecordWrapper();
                        recWrap.Name = (String)sObj.get('Name');
                        recWrap.Id = (String)sObj.get('Id');
    
                        Id recId = (String)sObj.get('Id');
                        String sObjName = recId.getSObjectType().getDescribe().getName();
    
                        recWrap.iconName = objNameVsObjIcon.get(sObjName);
                        recordList.add(recWrap);
                    //}
                    
                }
            }
            system.debug('recordList=='+recordList);

            return JSON.serialize(recordList);

        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    @AuraEnabled
    public static string getSearchableObjName(){
        try {
            List <sObject> lst = new List <sObject> ();
            String strQuery = '';
            try{
                strQuery = 'SELECT Id, RAS__c FROM navpeII__Navatar_Setup__c Where navpeII__Admin_Setting__c = true';
                lst = Database.query(string.escapesinglequotes(strQuery));
            }
            catch(exception ex){
                strQuery = 'SELECT Id, RAS__c, FROM Navatar_Setup__c Where Admin_Setting__c = true';
                lst = Database.query(string.escapesinglequotes(strQuery));
            }
            String RAS='003,';  //005,
            RAS = RAS + String.valueOf(lst[0].get('RAS__c'));
            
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
            system.debug('objectAPIName=='+objectAPIName);
            String layoutResponse;
            string endpointurl ='/services/data/v41.0/tabs';
            layoutResponse = CommonUtility.getDescribeResponse(endpointurl);
            list<FromJSON> layout = (list<FromJSON>)System.JSON.deserialize(layoutResponse ,  list<FromJSON>.class);
            string objectName='';
            list<LookupWrapper> multiWrpCls = new list<LookupWrapper>();
            
            for(string objName: objectAPIName){

                Boolean isCreateable = Schema.getGlobalDescribe().get(objName).getDescribe().isCreateable();
                String objLabel = Schema.getGlobalDescribe().get(objName).getDescribe().getLabel();
                    
                LookupWrapper multiLW = new LookupWrapper();
                multiLW.objectName = objName;
                multiLW.objectLabel = objLabel;
                multiLW.isCreateableAccess = isCreateable;
                multiWrpCls.add(multiLW);
            }

            for(LookupWrapper lookupWrap : multiWrpCls){
                for(FromJSON tab:layout) {
                    /*added profile label check for user by shashank in AA3.0 */
                    if(lookupWrap.objectName == tab.sobjectName && tab.label!='Profile'){
                        for(cls_icons icn : tab.icons){
                            if(icn.height == 0 && icn.theme== 'theme4' ){
                                String objType = icn.url.split('/')[6]; //standard
                                String tempName = icn.url.split('/')[7]; // account.svg
                                objectName = tempName.split('\\.')[0]; //account
                                lookupWrap.pluralLabel = tab.label;
                                lookupWrap.IconName = objType+':'+objectName;
                            }
                        }
                    }
                    else{
                        if(lookupWrap.objectName == 'User'){
                            lookupWrap.IconName = 'standard:user';
                        }
                    }
                }
            }


            return JSON.serialize(multiWrpCls);
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    // to store setup object info
    public class LookupWrapper{
        @AuraEnabled public String pluralLabel;
        @AuraEnabled public String objectName;  
        @AuraEnabled public String IconName; 
        @AuraEnabled public String objectLabel; 
        @AuraEnabled public boolean isCreateableAccess;
    }

    // to store api response
    public class FromJSON{
        public cls_colors[] colors;
        public boolean custom;
        public cls_icons[] icons;
        public String label;    //DemoObjects
        public String sobjectName;  //DemoObject__c
    }
    class Cls_colors {
        public String color;    //2ECBBE
        public String context;  //primary
        public String theme;    //theme4
    }
    class Cls_icons {
        public String contentType;  //image/png
        public Integer height;  //32
        public String theme;    //theme3
        public String url;  //https://activityassociation-dev-ed.my.salesforce.com/img/icon/reports32.png
        public Integer width;   //32
    }

    public class RecordWrapper{
        @AuraEnabled public string Name;
        @AuraEnabled public string Id;
        @AuraEnabled public string iconName;
        @AuraEnabled public string objectName;
        @AuraEnabled public boolean isUser;
    }

}