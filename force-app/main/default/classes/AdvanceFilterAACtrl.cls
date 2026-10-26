/*********************************************************************************
** Project: ActivityAssociation Version 2.0
** Module Name : Advance Filter
** Description : Create query for Search Activity and attachment
** Revision History:-
**  Date        Author        WO#   Description of Action
    9/11/2017   Jyoti tyagi         Create query for SearchActivityAttachment functionality and save default fields to queried.

    10/05/2018  Swati Sharma   do changes for removing box login checkbox check functionality
    
*********************************************************************************/
global without sharing class AdvanceFilterAACtrl {
    
    public List <SObject>  lstNavSetup;//Get Navatar set up data
    public Map<string, string> FieldLabelVsApi{get;set;}        //Store sbject fields api and Label.
    public String strWarningMessage{get;set;}                   //Show error message on page. 
    public Map<String ,String> sObjNameVsIconURL{get;set;}      //It hold the IconURL of sobject.   
    public string locale_info{get;set;}                         // used in OneHub_SearchOption component.  
    public boolean isEnableBoxSearch{get;set;}                  //used to check is boxs earch enable
    public boolean accessTokenToCheck{get;set;}                     // Used to check the is accesstoken available or not
    public List<String> lstDefaultField{get;set;}               //Used to store default field api.
    public Map<String, String> mapApiVsFieldLabel{get;set;}     //Store sbject fields api and Label.
    public string strFieldApiName{get;set;} // To show API name
    public Boolean isAuthorizeUser{get;set;}                    //Used to check if login user is system admin. 
    public list<leftSideWrapper> arryActLeftSideApiName{get;set;}  // To show Left side data 
    public list<rightSideWrapper> arryActRightSideApiName{get;set;} // To show Right side data 
    public string fieldL {get;set;} //Left side field for Repeater
    public string fieldR {get;set;} //Right side field for Repeater
    public list<String> arryReadOnlyFields{get; set;} // For Read Only fields
    public String[] arrayTempOne = new List < String > ();
    public String[] arrayTempTwo = new List < String > ();
    public String[] arrayActivityFieldsAPI = new List < String > ();
    public Map < String, Schema.SObjectField > mapActivityFields {get; set;} // Map to store the FieldAPI
    public set<string> taskFields{get;set;} // To store Task fields
    public set<string> eventFields {get;set;} // To store the Events Fi
    public boolean isPE;
    string QueryExecute; 
    public Task taskData{get;set;} // To store Task data
    public Event eventData{get;set;} // To store the Event data
    public string nmSpace{get;set;} // Handle NAmespace
    public string showerrormsgonpg {get;set;} //for show error msg in page
    public boolean forrender {get;set;} // To handle Rerender
    public String errormsgget {get;set;} // To show error message
    public string accesstokenVal{get;set;}
    public static string strNameSpacePrefix = getorgnamespace();
    public string navSetUpObName;
    public string adminSettingApiNAme;
    public string boxSettingApiNAme;
    public string activitysearchApiNAme;
    public string isAccesstokenApiName;
    
    // Variable declarition complete
    
    
    // Constructor
    public AdvanceFilterAACtrl()
    {
        showerrormsgonpg = '';
        errormsgget = '';
        forrender= false;
        try{
            isPE= false;
            isEnableBoxSearch= true;
            showerrormsgonpg = '';
            errormsgget = '' ;
            navSetUpObName='';
            adminSettingApiNAme='';
            accesstokenVal= '';
            forrender = false;
            accessTokenToCheck= false;
            fieldL = '{}';
            fieldR = '{}';
            strFieldApiName = '{}';
            lstNavSetup = new List<SObject>();
            QueryExecute = '';
            arryActLeftSideApiName = new list<leftSideWrapper>();
            arryActRightSideApiName = new list<rightSideWrapper>();
            mapApiVsFieldLabel = new Map<String, String>();
            FieldLabelVsApi = new Map<String, String>();
            taskData= new Task();
            eventData = new Event();
            locale_info = UserInfo.getLocale();
            Set<String> stObjName= new Set<String>();
            for(Schema.SObjectType o: Schema.getGlobalDescribe().values()){
                stObjName.add(o.getDescribe().getName());
                if(o.getDescribe().getName().contains('Navatar_Setup__c')){                   
                    navSetUpObName= o.getDescribe().getName();
                }
            }
            
            if(Schema.getGlobalDescribe().containsKey('navpeII__Navatar_Setup__c'))
            {
                isPE= true;
                nmSpace = 'navpeII__';
            }
            else
            {
                nmSpace = [SELECT NamespacePrefix FROM Organization].NamespacePrefix;
                if(nmSpace!= null)
                    nmSpace = nmSpace+'__';
                else
                    nmSpace='';
               
            }
            
            
            
            string fieldnames= getFieldName(false);
            QueryExecute = 'SELECT '+fieldnames +' from '+navSetUpObName+' where '+adminSettingApiNAme+' = true limit 1';          
           
            lstNavSetup = Database.query(QueryExecute); 
            
            Profile usrProfile = [Select Name from Profile where Id =: userinfo.getProfileid()];
            
            if(usrProfile!=null)
            {
                if(usrProfile.name=='System Administrator')
                { 
                    isAuthorizeUser = true; 
                }
            }
        }
        catch(Exception ex){
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'getFieldName()';
        }
        
    }
    
    // get namespace as per the PE or not
    public string getFieldName(Boolean isPe)
    {
        Map<String, Schema.SObjectField> objectFields ;
        showerrormsgonpg = '';
        errormsgget = '';
        forrender= false;
        string fldnames='';
        try
        {
            objectFields = Schema.getGlobalDescribe().get(navSetUpObName).getDescribe().fields.getMap();
            
            for(String s : objectFields.keySet()) 
            {                           
                s = objectFields.get(s).getDescribe().getName();                             
                fldnames+=s+','; 
                if(s.contains('Admin_Setting__c')){
                    adminSettingApiNAme= s;
                }
                /*if(s.contains('Box_Access_Token__c')){
                    isAccesstokenApiName= s;
                }
                else if(s.contains('Box_Setting__c')){
                    boxSettingApiNAme= s;
                } */
                else if(s.contains('ASF_History__c')){
                    activitysearchApiNAme= s;
                }
            }
            fldnames= fldnames.substring(0,fldnames.length()-1);  
            
        }
        catch(Exception ex)
        {
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'getFieldName()';
        }
        return fldnames;
    }
    /*
@Description: This Method return NameSpace of the current org dynamically.
*/
    public static string getOrgNamespace()
    {
        String TOKEN_SOBJECT_NAME = 'Navatar_Setup__c';
        integer indexOfToken = -1;
        String namespsacePrefix = null;
        
        try
        {
            for( Schema.SObjectType typ : Schema.getGlobalDescribe().values() )
            {
                String sobjName = String.valueOf(typ);
                if(sobjName != null)
                {
                    indexOfToken = sobjName.indexOf(TOKEN_SOBJECT_NAME);
                }
                if(indexOfToken != -1)
                {
                    namespsacePrefix = sobjName.substring(0, indexOfToken);
                    break;
                }
            }
        }
        Catch(Exception ex)
        {
            system.debug('Exception in getOrgNamespace function of Class CommonUtilityGlobalSearch'+ex);
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            
        }
        return namespsacePrefix;
    } 
    
    // Load the data on first click of Advance Filter
    public void SetData()
    { 
        showerrormsgonpg = '';
        errormsgget = '';
        forrender= false;
        try{
            describeSObjectSample(); 
            
            searchfunctionality();  
        }catch(Exception ex){
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'getFieldName()';        
        }
        
        
    }
    
    // Execute query to get the data
    public void searchfunctionality()
    { 
        showerrormsgonpg = '';
        errormsgget = '';
        forrender= false;
        try
        {   
            string fnsName= getFieldName(true);
            QueryExecute = 'SELECT '+fnsName +' from '+navSetUpObName+' where '+adminSettingApiNAme+' = true limit 1';                 
            
            lstNavSetup= Database.query(QueryExecute);
            
            mapApiVsFieldLabel = new Map<String, String>();   
            lstDefaultField = new List<String> {'Activity:ownerid','Activity:istask','Activity:status'};
            
            
            for(String sfield: lstDefaultField)
            {
                mapApiVsFieldLabel.put(sfield.toLowerCase(),'');
            }   
            
            if(lstNavSetup.Size()==0)
            {                  
                strWarningMessage ='Code: 12355. Please contact Navatar Support. System setup improperly.';             
            }
            else
            {                 
               // isEnableBoxSearch = boolean.valueof(lstNavSetup[0].get(boxSettingApiNAme)); 
                strFieldApiName=(string)lstNavSetup[0].get(activitysearchApiNAme);  
                //accesstokenVal = (string)lstNavSetup[0].get(isAccesstokenApiName); 
            
            
               /* if(accesstokenVal!= null && accesstokenVal!='')
                {
                    accessTokenToCheck= true;
                }
                else{
                    accessTokenToCheck= false;
                }
                */
               
                Set<String> setMapKeset= new Set<String>(); 
                for(String strapi: FieldLabelVsApi.keySet())
                {
                    strapi = strapi.toLowerCase();
                    setMapKeset.add(strapi);
                }
                if(strFieldApiName!= null)
                {
                    getDataOnload();
                }
            }
        }
        catch(Exception ex)
        {
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'searchfunctionality()';
        }
    }
    
    // Get the data as per the stored fields
    public void getDataOnload()
    {
        showerrormsgonpg = '';
        errormsgget = '';
        forrender= false;
        try
        {
            Map < String, Schema.SObjectField > mapOfFields = new Map < String, Schema.SObjectField > ();
            list<string> fieldListL = new list<string>();
            list<string> fieldListR = new list<string>();
            
            arryActLeftSideApiName = new list<leftSideWrapper>();
            arryActRightSideApiName = new list<rightSideWrapper>();
            mapOfFields.putAll(mapActivityFields);
            
            String[] ActivityLabelArrayOne = strFieldApiName.split(';');
            
            if(ActivityLabelArrayOne.size() > 0) 
            {   
                String[] activityLabelleftSide = ActivityLabelArrayOne[0].split(',');
                for (Integer j = 0; j < activityLabelleftSide.size(); j++) 
                {
                    if(mapOfFields.get(activityLabelleftSide[j].split(':')[1]) != null)
                    {
                        if(mapOfFields.get(activityLabelleftSide[j].split(':')[1]).getDescribe().isAccessible()){
            
                            leftSideWrapper lsWrap = new leftSideWrapper();
                            if(taskFields.contains(activityLabelleftSide[j].split(':')[1])){
                                lsWrap.apiName=activityLabelleftSide[j].split(':')[1];
                                lsWrap.flagTask=true;
                                lsWrap.dataType = mapOfFields.get(activityLabelleftSide[j].split(':')[1]).getDescribe().getType().name();
                                lsWrap.labelName = mapOfFields.get(activityLabelleftSide[j].split(':')[1]).getDescribe().getLabel();
                                arryActLeftSideApiName.add(lsWrap);
                            }
                            else if(eventFields.contains(activityLabelleftSide[j].split(':')[1])){
                                lsWrap.apiName=activityLabelleftSide[j].split(':')[1];
                                lsWrap.flagTask=false;
                                lsWrap.dataType = mapOfFields.get(activityLabelleftSide[j].split(':')[1]).getDescribe().getType().name();
                                lsWrap.labelName = mapOfFields.get(activityLabelleftSide[j].split(':')[1]).getDescribe().getLabel();
                                arryActLeftSideApiName.add(lsWrap);
                            }
                            fieldListL.add(activityLabelleftSide[j].split(':')[1]);
                        }
                    }
                }
                arryActLeftSideApiName.remove(0);
                fieldL = JSON.serialize(arryActLeftSideApiName);
                
                
            
                if (ActivityLabelArrayOne.size() > 1)
                {
                    String[] activityLabelRightSide = ActivityLabelArrayOne[1].split(',');
            
                    for (Integer j = 0; j < activityLabelRightSide.size(); j++) 
                    {
                        
                        if(mapOfFields.get(activityLabelRightSide[j].split(':')[1]) != null)
                        {   
                            if(mapOfFields.get(activityLabelRightSide[j].split(':')[1]).getDescribe().isAccessible()){
                                if(taskFields.contains(activityLabelRightSide[j].split(':')[1])){
                                    rightSideWrapper rightWrap = new rightSideWrapper();
                                    rightWrap.apiName=activityLabelRightSide[j].split(':')[1];
                                    rightWrap.flagTask=true;
                                    rightWrap.dataType = mapOfFields.get(activityLabelRightSide[j].split(':')[1]).getDescribe().getType().name();
                                    rightWrap.labelName = mapOfFields.get(activityLabelRightSide[j].split(':')[1]).getDescribe().getLabel();
                                    arryActRightSideApiName.add(rightWrap);
                                }
                                else if(eventFields.contains(activityLabelRightSide[j].split(':')[1])){
                                    rightSideWrapper rightWrap = new rightSideWrapper();
                                    rightWrap.apiName=activityLabelRightSide[j].split(':')[1];
                                    rightWrap.flagTask=false;
                                    rightWrap.dataType = mapOfFields.get(activityLabelRightSide[j].split(':')[1]).getDescribe().getType().name();
                                    rightWrap.labelName = mapOfFields.get(activityLabelRightSide[j].split(':')[1]).getDescribe().getLabel();
                                    arryActRightSideApiName.add(rightWrap);
                                }
                                fieldListR.add(activityLabelRightSide[j].split(':')[1]);
                            }
                        }
                        
                    }
                    arryActRightSideApiName.remove(0);
                    fieldListR.remove(0);                       
                }
            
                fieldR = JSON.serialize(arryActRightSideApiName);
            }
            
        }
        catch(Exception ex)
        {
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'getDataOnload()';
       
        }
        
    }
    /*
    @Description: Method called on click Save Navatar Setup.
    @Parameter1: variable strFieldApiName value is coming from page 
    */  
    public void onSaveCommitmentSetup()
    { 
        showerrormsgonpg = '';
        errormsgget = '';
        forrender= false;
        try 
        {  
            strFieldApiName= strFieldApiName.replaceAll('fixxed','');
            string fnsName= getFieldName(true);
            QueryExecute = 'SELECT '+fnsName +' from '+navSetUpObName+' where '+adminSettingApiNAme+' = true limit 1';                 
            
            lstNavSetup= Database.query(QueryExecute);
            if(lstNavSetup.Size()>0)
            {
                sObject fObj = Schema.getGlobalDescribe().get(navSetUpObName).newSObject();
                fObj.put('id',lstNavSetup[0].id);
                //fObj.put(boxSettingApiNAme,isEnableBoxSearch);
                fObj.put(activitysearchApiNAme,strFieldApiName);
                update fObj;
                
            } 
            else
            {
                sObject fObj = Schema.getGlobalDescribe().get(navSetUpObName).newSObject();
                //fObj.put(boxSettingApiNAme,isEnableBoxSearch);
                fObj.put(activitysearchApiNAme,strFieldApiName);
                fObj.put(adminSettingApiNAme,true);
                insert fObj;
            
            }
            
            searchfunctionality();
        }        
        catch (Exception ex) 
        {
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'onSaveCommitmentSetup()';
        }        
        
    }
    
    /*
    @Description: Method is Used Reset Default Value.
    @Parameter1: variable strNameSpace used to get name space 
    */ 
    public void resetDefaultValue()
    {
        showerrormsgonpg = '';
        errormsgget = '';
        forrender= false;
        try{
            if(lstNavSetup.Size()>0){
                sObject fObj = Schema.getGlobalDescribe().get(navSetUpObName).newSObject();
                fObj.put('id',lstNavSetup[0].id);
                fObj.put(activitysearchApiNAme,'Activity:ownerid,Activity:istask;Activity:status');
                update fObj;
                
                searchfunctionality();
            }  
            
            
        }catch(Exception ex){
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'resetDefaultValue()';
        }
    }
    
    /*
    @Description: Method is Used on Page Load.
    @Parameter1: variable FieldLabelVsApi ,sObjNameVsIconURL is used on page to map field api with label and object with icon 
    */ 
    public void describeSObjectSample()
    {
        showerrormsgonpg = '';
        errormsgget = '';
        forrender= false;
        try 
        {
            list<string> lstObject = new list<string>();
            sObjNameVsIconURL = new Map<string, string>();
            lstObject.add('ActivityHistory');
            FieldLabelVsApi = describeSObject(lstObject);
            lstObject.clear();  
            
            mapActivityFields = Schema.getGlobalDescribe().get('ActivityHistory').getDescribe().fields.getMap();
            
            taskFields = Schema.getGlobalDescribe().get('Task').getDescribe().fields.getMap().keySet();
            eventFields = Schema.getGlobalDescribe().get('Event').getDescribe().fields.getMap().keySet();
            
        } 
        catch (Exception ex) {
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'describeSObjectSample()';
        }
    }
    
    //Code Updated For advance Filter Logic
    @RemoteAction
    global static string executequery1(string getqueryjson, string getqueryjson_task,string getqueryjson_event,string pageName,string FilterString,string FilterString_task,string FilterString_event)  // this method is create the query on the basis of custom criteria.
    {   
        
        try{
            string returnthis = createQuery_cmn(getqueryjson,FilterString)+'<Break>'+createQuery_cmn(getqueryjson_task,FilterString_task)+'<Break>'+createQuery_cmn(getqueryjson_event,FilterString_event);
            return returnthis;

        }
        catch(Exception ex){
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            
            return null;
        }
        
    }
    
    
    // Common function to create where clause
    public static string createQuery_cmn(string getqueryjson, string FilterString){
        
        try{
            list<selectioncriteria> selection1=new list<selectioncriteria>();
            string fnlquery='';
            System.JSONParser parser = JSON.createParser(getqueryjson);
            selection1=(list<selectioncriteria>)parser.readValueAs(list<selectioncriteria>.class);  // Read the value and create a wrapper class list
            map<string,string> Criterialst=new map<string,string>();
            ClsOnefilterAACtrl clsactivityobj=new ClsOnefilterAACtrl();
            string getrowContact='';
            string getrowContactSRN='';
            String fields='';
            
            for(selectioncriteria criteria1: selection1)
            {
            
                string fieldvalue= criteria1.field;
                list<string> fldlist= fieldvalue.split(':');
                
                /********Added this line to replace comma with semicolon in multipicklist value********/ 
                if(fldlist[3].toUpperCase()=='MULTIPICKLIST')
                {
                    string fieldvaluereplace= criteria1.Value;
                    criteria1.Value = fieldvaluereplace.replace(',',';');                
                }
                 /********Added this line to replace comma with semicolon in multipicklist value********/ 
                 
                if(fldlist[0]=='Activity')
                {
                    fields=fldlist[1];     
                    
                }
                
                if(criteria1.Value==null)
                {
                    criteria1.Value='';
                }
                
                string getrow='';
                
                if(fldlist[3].toUpperCase()=='REFERENCE')
                    getrow = clsactivityobj.operatorOperation(fields,fldlist[3].toUpperCase(),criteria1.Operator,criteria1.Value,string.valueof(UserInfo.getLocale()));
                else
                    getrow = clsactivityobj.operatorOperation(fields,fldlist[3].toUpperCase(),criteria1.Operator,criteria1.Value,string.valueof(UserInfo.getLocale()));
                system.debug('getrow--'+getrow);
                Boolean isTaskApp=false;
                if(!isTaskApp)
                {
                    Criterialst.put(criteria1.serialnumber,getrow);
                }
            }
            
            if(FilterString !='')
            {
                set<string> num=new set<String>();
                for(integer i= 1; i<= selection1.size();i++)
                {
                    num.add(string.valueOf(i));
            
                }
                list<string> filterlogiclist = FilterString.split(',');
            
                
                for(integer i=0;i<filterlogiclist.size();i++)
                {   
                    if(num.contains(filterlogiclist[i]))
                    {
                        if(fnlquery.length()>0 && fnlquery!='')
                        {
                            fnlquery=fnlquery+' '+Criterialst.get(filterlogiclist[i]);
                        }
                        else
                        {
                            fnlquery = Criterialst.get(filterlogiclist[i]);                    
                        }
                    }
                    else
                    {
                        fnlquery=fnlquery+' '+filterlogiclist[i];
                    
                    }                               
                    
                }
            }
            return fnlquery;
        }
        catch(Exception ex){
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            return null;    
        }
        
    }
    
    /*
@Description: This Method takes list of sObject as a parameter, & return MAP of FieldApiVsFieldName.
@Parameter1: List of String type (sObject API Name), which contains name of sObject.
*/
    public static Map<string, string> describeSObject(List<String> lstsObject)
    {
        
        try{
            Map<string, string> FieldLabelVsApi = new Map<string, string>();
            for(string objName : lstsObject)
            {
                
                List<Schema.DescribeSObjectResult> describeSobjectsResult = Schema.describeSObjects(new List<String>{objName }); // this can accept list of strings, we describe only one object here
                
                String objectLabel = describeSobjectsResult[0].getLabel();
                
                Map <String, Schema.SObjectField> fieldMap = new Map <String, Schema.SObjectField>();
                fieldMap = Schema.getGlobalDescribe().get(objName).getDescribe().fields.getMap();
                for(Schema.SObjectField sField : fieldMap.Values()) 
                {
                    schema.DescribeFieldResult dField = sField.getDescribe();
                
                
                    if(dField.isAccessible())
                    {
                
                        String fieldApiNameLower = dfield.getName(); //Code added by Sachin Kumar 28-Sept-2016
                        fieldApiNameLower = fieldApiNameLower.toLowerCase();
                        
                        if(dField.isHtmlFormatted() !=true)
                            FieldLabelVsApi.put(objName+':'+fieldApiNameLower, objectLabel +':'+dfield.getLabel());
                    }                       
                }
            }
            return FieldLabelVsApi;
        }
        catch(Exception ex){
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            
            return null;            
        }
    }
   
    @RemoteAction
    WebService static string convertdate(string getqueryjson)  // convert the date in salesforce format
    {
        try 
        {
            date mydate = date.parse(getqueryjson);
            string ret=string.valueof(mydate);
            return ret;
        }
        catch(exception e)
        {
            date mydate = date.parse(getqueryjson);
            datetime d1=mydate;
            system.debug(d1);
            system.debug('mydate '+mydate );
            string ret=string.valueof(mydate);            
            return ret;
        }
    }
    
    @RemoteAction
    WebService static string convertdatetime(string getqueryjson)  // convert the datetime in salesforce format
    {
        try {
            datetime mydate = datetime.parse(getqueryjson);
            string ret=string.valueof(mydate);
            
            return ret;
        }
        catch(exception e)
        {
            date mydate = date.parse(getqueryjson);
            datetime d1=mydate;
            system.debug(d1);
            system.debug('mydate '+mydate );
            string ret=string.valueof(mydate);
            ret=ret.substring(0,10)+' 00:00:00';
            system.debug('ret'+ret);
            return ret;
        }
    }
    
  // Wrapper classes
    WebService static boolean checkDate(String strCallDate, string strDueDate) {
        
        try{ 
            system.debug(Date.parse(strCallDate) > Date.parse(strDueDate));    
            return (Date.parse(strCallDate) > Date.parse(strDueDate)); 
        }
        catch(Exception objExcp){
        
            return false;
        }
    }
    

    WebService static boolean getValidDate(String strDate) {
        try{
            Date checkDate = Date.parse(strDate);   
            return true; 
        }
        catch(Exception objExcp){
            return false;
        }
    }   
    
    class selectioncriteria // class for selection criteria
    {
        public string serialnumber{get;set;}
        public string field{get;set;}
        public string Operator{get;set;}
        public string Value{get;set;}
        
    }
    
    
    public class leftSideWrapper
    {
        public string apiName{get;set;}
        public boolean flagTask{get;set;}
        public string dataType{get;set;}
        public string labelName{get;set;}
        public leftSideWrapper(){
            
        }
    }
    
    public class rightSideWrapper
    {
        public string apiName{get;set;}
        public boolean flagTask{get;set;}
        public string dataType{get;set;}
        public string labelName{get;set;}
        public rightSideWrapper(){
            
        }
        
    }
    
    WebService static string Specialchar(string getqueryjson)  // Handle the special character for location fields
    {
        string rtn=String.escapeSingleQuotes(getqueryjson.trim());
        return  rtn;
    }
  
    
    
    WebService static string convertdateGMT(string getqueryjson)   // convert the datetime in GMT salesforce format
    {
        date mydate =  date.parse(getqueryjson);
        system.debug('_mydate '+mydate );
        string ret=string.valueof(mydate);
        system.debug('ret'+ret);
        datetime mydate2=datetime.valueOfGmt(ret+' '+'00:00:00');
        string ret1=mydate2.format('yyyy-MM-dd\'T\'HH:mm:ss\'Z\'', 'GMT' );
        system.debug('ret1'+ret1);
        return ret1;
    }
    
    
    WebService static string convertdatetimeGMT(string getqueryjson)  // convert the datetime in salesforce format
    {
        datetime mydate = datetime.parse(getqueryjson);
        string ret=string.valueof(mydate);
        datetime mydate2=datetime.valueOfGmt(ret);
        string ret1=mydate2.format('yyyy-MM-dd\'T\'HH:mm:ss\'Z\'', 'GMT' );
        return ret1;
    }
    
}