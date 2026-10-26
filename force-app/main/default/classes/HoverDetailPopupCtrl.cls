/*********************************************************************************
** Module Name : HoverDetailPopup
** Description : This opens when hover on any lookup in Activity Timeline.
** Throws : NA
** Calls : NA
** Test Class : NA
** Organization : Navatar Group
** Revision History:-
** Project :- ActivityAssociation 
** Version Date(YYYY-MM-DD)       Author  Description of Action
** 2.0     2018-04-25             Qadir   This opens when hover on any lookup in Activity Timeline.
*********************************************************************************/
public class HoverDetailPopupCtrl {
    //This Method Call When hover on any lookup field and return map of fieldApi,FieldLabel,FieldType,TabUrl,ParentObjectName VS Values.
    @auraEnabled
    public static map<string,string> json(id recordId){
        try
        {
            list<UserRecordAccess > userrec =[SELECT RecordId FROM UserRecordAccess WHERE UserId=:UserInfo.getUserId() AND HasReadAccess = true AND RecordId  =:recordId];
             map<string,string> fldApiandTypeVsvalue = new map<string,string>();
             if(userrec.size()>0){
                String jsonstr='';
                //To get sObjectName.
                string objName = recordId.getSObjectType().getDescribe().getName();
                // Tab Icon EndPoint 
                string Endpoint= '/services/data/v41.0/tabs';
                string responce =  CommonUtility.getDescribeResponse(Endpoint);
                responce = '{"Tabs":'+responce+'}';
                TabIconwrapper wrpper1 = new TabIconwrapper();
                wrpper1=(TabIconwrapper)JSON.deserialize(responce,TabIconwrapper.class);
                list<Tabs> tabs = new list<Tabs>();
                tabs = wrpper1.Tabs;
                string strTabColor='';
                string strTabIcon = '';
                // Loop use to get TabIconUrl on the bases of sObject Name.
                for(Tabs tab:tabs)
                {
                    string objectName = tab.sobjectName;
                    if(objectName.toLowerCase() == objName.toLowerCase())
                    {
                        list<colors> tabColorInfo = tab.colors;
                        list<icons> tabIconInfo = tab.icons;
                        for(colors Tabcolor: tabColorInfo)
                        {
                            if(Tabcolor.theme =='theme4')
                                strTabColor = '#'+Tabcolor.color; 
                        }
                        for(icons tabicon:tabIconInfo)
                        {
                            if(tabIcon.theme =='theme4' && tabicon.height == 60)
                                strTabIcon = tabicon.url;
                        }
                    }
                }
                // Tab Icon End.
                map<string,string> objNameVsresponce = new map<string,string>();
                // Set of record Type Ids.
                set<id> recTypIdSet = new set<id>();
                //Map of object Name vs set of Record Type Ids.
                map<string,set<id>> objVsSetOfrecTypId = new map<string,set<id>>();
                //List to get record Types.
                List<RecordType> rts = [select Id from RecordType where SObjectType =:objName and isActive =true];
                if(rts.size() > 0){
                    String strQuery = 'SELECT id,name,recordTypeId FROM '+objName+' WHERE id=:recordId';
                    list<sObject>  acc =  Database.query(strQuery);
                    String rcdTypId = (String) acc[0].get('recordTypeId');
                    if(acc[0].get('recordTypeId') != null)
                        recTypIdSet.add(rcdTypId);
                }
                objVsSetOfrecTypId.put(objName,recTypIdSet);
                objNameVsresponce = CommonUtility.getDescribeResponseForRectype(objVsSetOfrecTypId);
                String rectype;
                if(recTypIdSet.size()==0){
                    rectype = 'primary';
                }else{
                    for (string setElement : recTypIdSet) {
                        rectype = setElement;
                        break;
                    }
                }
                //for(string strjson:objNameVsresponce.keyset()){
                    jsonstr=objNameVsresponce.get(objName+'¤'+rectype);
                //}
                integer counter =0;
                string fldApiandType = parsejson(jsonstr);
                string sObjfldApi =fieldApis(jsonstr);
                String soqlQuery ='';
                if(objName == 'user'){
                    soqlQuery = 'SELECT '+sObjfldApi+',SmallPhotoUrl  FROM '+objName+' WHERE id=:recordId';
                }
                else{
                    soqlQuery = 'SELECT '+sObjfldApi+' FROM '+objName+' WHERE id=:recordId';
                }
                Schema.SObjectType objectName = Schema.getGlobalDescribe().get(objName);
                SObject sobjLst = objectName.newSObject();
                if (Schema.getGlobalDescribe().get(objName).getDescribe().isAccessible()){
                   sobjLst =  Database.query(soqlQuery); 
                }
                string userProfilePic = '';
                if(objName == 'user'){
                    userProfilePic = string.valueOf(sobjLst.get('SmallPhotoUrl')); 
                }
                list<string> lstfldApis1 = sObjfldApi.split(',');
                list<string> lstfldApis = new list<string>();
                for(String api:lstfldApis1){
                    if(api.indexOf('.name') == -1  && api.toLowerCase() !='createddate' && api.toLowerCase() !='lastmofidieddate'){
                        lstfldApis.add(api);
                    }
                }
                for(String fldApisandType:fldApiandType.split(',')){
                    list<string> valueVslabelvsType =fldApisandType.split('<@>');
                    String address = '';
                    if(valueVslabelvsType[2] == 'address' && sobjLst.get(lstfldApis[counter]) != null){
                        Address addr =(Address) sobjLst.get(lstfldApis[counter]);
                        if(addr.street != null)
                            address += addr.street+', ';
                        if(addr.city != null)
                            address += addr.city+', ';
                         if(addr.state != null)
                            address += addr.state+', ';
                        if(addr.statecode != null)
                            address += addr.statecode+', ';
                        if(addr.countrycode !=null)
                            address += addr.countrycode+', ';
                        if(addr.geocodeaccuracy != null)
                            address += addr.geocodeaccuracy+', ';
                        if(addr.postalcode!= null)
                            address += addr.postalcode+', ';
                         if(addr.country !=null)
                            address += addr.country+', ';
                        address = address.removeEnd(', ');
                        fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,string.valueOf(address));
                    }
                    else if(objName =='user' && lstfldApis[counter] =='name'){
                        fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,sobjLst.get('name')+'<@>'+sobjLst.get('Id')+'<@>'+sobjLst.get('title'));
                    }
                    else if((valueVslabelvsType[2] == 'date' || valueVslabelvsType[2] == 'datetime') && sobjLst.get(lstfldApis[counter]) != null){
                        fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,date.valueOf(sobjLst.get(lstfldApis[counter])).format());
                    }
                    else if(valueVslabelvsType[2]== 'reference' && sobjLst.get(lstfldApis[counter]) != null){
                        if(lstfldApis[counter].indexOf('__c') > -1){
                            fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,string.valueOf(sobjLst.getsobject(lstfldApis[counter].replace('__c','__r')).get('name'))+'<@>'+sobjLst.get(lstfldApis[counter]));
                        }
                        else if(lstfldApis[counter] == 'LastModifiedById' || lstfldApis[counter] == 'CreatedById'){
                            
                            fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,string.valueOf(sobjLst.getsobject(lstfldApis[counter].replace('Id','')).get('name'))+'<@>'+sobjLst.get(lstfldApis[counter])+'<@>'+datetime.valueOf(sobjLst.get(lstfldApis[counter].replace('ById','date'))).format());
                        }
                        else if(lstfldApis[counter] == 'recordTypeId'){
                            fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,string.valueOf(sobjLst.getsobject(lstfldApis[counter].replace('Id','')).get('name')));
                        }
                        else{
                            fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,string.valueOf(sobjLst.getsobject(lstfldApis[counter].replace('Id','')).get('name'))+'<@>'+sobjLst.get(lstfldApis[counter]));
                        }
                    }
                    else if((valueVslabelvsType[2]=='number' || valueVslabelvsType[2] == 'int' || valueVslabelvsType[2] =='double' || valueVslabelvsType[2] =='decimal') && sobjLst.get(lstfldApis[counter]) != null){
                        integer num = integer.valueOf(sobjLst.get(lstfldApis[counter]));
                        fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,num.format());
                    }
                    else if(valueVslabelvsType[2]=='currency' && sobjLst.get(lstfldApis[counter]) != null){
                        integer num = integer.valueOf(sobjLst.get(lstfldApis[counter]));
                        string strCurrencySystembol = UserInfo.getDefaultCurrency();
                        string localeString=UserInfo.getLocale();
                        fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,strCurrencySystembol+'<@>'+localeString+'<@>'+num);
                    }
                    else if(sobjLst.get(lstfldApis[counter]) !=null && sobjLst.get(lstfldApis[counter]) != true &&  sobjLst.get(lstfldApis[counter]) != false){
                        fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,string.valueOf(sobjLst.get(lstfldApis[counter])));
                    }
                    else if(sobjLst.get(lstfldApis[counter]) == true ){
                        fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,'true');
                    }
                    else if(sobjLst.get(lstfldApis[counter]) == false ){
                        fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,'false');
                    }
                    else{
                        fldApiandTypeVsvalue.put(fldApisandType+'<@>'+strTabColor+'<@>'+strTabIcon+'<@>'+objName+'<@>'+userProfilePic,'');
                    }
                    counter++;
                }
            }
            else{
                fldApiandTypeVsvalue.put('error¤','<span style="color:black"><b>Looks like there\'s a problem.</b><br/>We couldn\'t find the record you\'re trying to access. It may have been deleted by another user, or there may have been a system error. Ask your administrator for help.<br/><br/></span>');
            }
            return fldApiandTypeVsvalue;
        }
        catch(Exception ex){
            Throw new AuraHandledException(ex.getMessage());    
        }
    }
    // This method returns comma seprated fieldApi,fieldLabel,FieldType from json. 
    @auraEnabled
    public static String parsejson(String jsonstr){
        fromJSON wrpper = new fromJSON();
        wrpper=(fromJSON)JSON.deserialize(jsonstr,fromJSON.class);
        list<cls_fieldItems> fldItms=new list<cls_fieldItems>();
        list<cls_layoutComponents > lstFieldApi=new list<cls_layoutComponents >();
        string fieldApilst =''; 
        fldItms =wrpper.fieldItems;
        for(cls_fieldItems fld:fldItms){ 
            lstFieldApi=fld.layoutComponents;
            for(cls_layoutComponents fieldApi:lstFieldApi){
                if(fieldApi.value !=', ' && fieldApi.value.toLowerCase() !='createddate' && fieldApi.value.toLowerCase() !='lastmodifieddate')
                {
                    fieldApilst+=fieldApi.value+'<@>'+fld.label+'<@>'+fieldApi.details.type+',';
                }
            }
        }
        fieldApilst = fieldApilst.removeEnd(',');
        return fieldApilst;
    }
    // This method returns comma seprated fieldApi from json for Query.
    @auraEnabled
    public static String fieldApis(String jsonstr){
        fromJSON wrpper = new fromJSON();
        wrpper=(fromJSON)JSON.deserialize(jsonstr,fromJSON.class);
        list<cls_fieldItems> fldItms=new list<cls_fieldItems>();
        list<cls_layoutComponents > lstFieldApi=new list<cls_layoutComponents >();
        string fieldApilst =''; 
        fldItms =wrpper.fieldItems;
        for(cls_fieldItems fld:fldItms){
            lstFieldApi=fld.layoutComponents;
            for(cls_layoutComponents fieldApi:lstFieldApi){
                if(fieldApi.value != ', ')
                {
                    if(fieldApi.details.type == 'reference'){
                        if(fieldApi.value.indexOf('__c') > -1)
                            fieldApilst+=fieldApi.value+','+fieldApi.value.replace('__c','__r')+'.name,';
                        else
                           fieldApilst+=fieldApi.value+','+fieldApi.value.replace('Id','')+'.name,';
                    }
                    else
                        fieldApilst+=fieldApi.value+',';
                }
            }
        }
        fieldApilst = fieldApilst.removeEnd(',');
        return fieldApilst;
    }
    // Wpapper class for CompactLayout
    public class fromJSON{
        public cls_fieldItems[] fieldItems;
        public String label; 
        public String name;
        public String objectType;  
    }
    class cls_fieldItems {
        public boolean editableForNew;
        public boolean editableForUpdate;
        public String label;   
        public cls_layoutComponents[] layoutComponents;
        public boolean placeholder;
        public boolean required;
    }
    class cls_layoutComponents {
        public cls_details details;
        public Integer displayLines;   
        public Integer tabOrder;  
        public String type; 
        public String value;   
    }
    class cls_details {
        public String type; 
        public String label;
    }
    //Wrapper Class for Tab Icon Url
    public class TabIconwrapper {
        public List<Tabs> Tabs;
    }
    public class Tabs{
        public List<Colors> colors;
        public Boolean custom;
        public String iconUrl;
        public List<Icons> icons;
        public String label;
        public String miniIconUrl;
        public String name;
        public String sobjectName;
        public String url;
    }
    public class Colors {
        public String color;
        public String context;
        public String theme;
    }
    public class Icons {
        public String contentType;
        public Integer height;
        public String theme;
        public String url;
        public Integer width;
    }   
}