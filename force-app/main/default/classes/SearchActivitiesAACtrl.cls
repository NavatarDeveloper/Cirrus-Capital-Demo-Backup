/*********************************************************************************
** Project: ActivityAssociation Version 2.0
** Module Name : ActivitySearch
** Start:        20-April-2018
** Description : Create query for SearchActivities_Attachments_AA visualforce page
** Revision History:-
**  Date        Author        WO#   Description of Action
19/4/2018   Swati Sharma        To show all past Activities on load and after applying filters in search grid.Also search Activites                       and Attachments.
*********************************************************************************/
Global class SearchActivitiesAACtrl {
    
    public string nameSpacePrefix{get;set;}
    public Id RecordId {get;set;}     //get record Id from detail page button
    public String RecordName {get;set;}
    public String sobjectName {get;set;}
    public String objectNameLabel {get;set;}
    public boolean isCurrency{get;set;}
    public string strCurrencySystembol{get;set;}/*variable  to check default currency of the user  */
    public string localeString{get;set;}  /*variable  to check locale of the user  */
    public string UserTimeZoneinfo{get;set;} //TO store locale information
    public string locale_info {get;set;} // To get locale value
    public boolean NavatarSetupobjcheck{get;set;}  //check if Navatar_Setup__c Sobject exist in org or not
    public String passNameOfPage{get;set;}
    public String objectForWrench{get;set;}
    public boolean isPE{get;set;}
    public Static string showerrormsgonpg {get;set;} //for show error msg in page
    public Static boolean forrender {get;set;}
    public boolean errorStatusSufficient{get;set;}
    public Static String errormsgget {get;set;}
    public String relatedassociationfieldname {get;set;}
    public boolean RelatedAssociationfieldAccess {get;set;}
    public boolean InstiFieldAccess {get;set;}
    public String Institutionfieldname{get;set;}
    public string returnURL{get;set;}
    public String taskonloadstr{get;set;}
    public string navSetUpObName;
    public boolean isonload{get;set;} //use to hold on load activitymap values
    public boolean issharedenable{get;set;}  // to check for shared activites enable 
    public string objurlparam{get;set;} // used to get obj parameter from url 
    public String activityRecId{get;set;}
    public Task objcommtsk {get;set;}    // used to show task comment 
    public Event objcommevent {get;set;}   // used to show event comment 
    public String recordType {get;set;}   //used to identify whether task or event for comment popup
    public String CurrentActivityRecId {get;set;} // Related contact names to show in popup
    public String PrimaryContactIdStr {get;set;}   // Related contact Ids to show in popup
    public List<String> contactnameList {get;set;}
    public List<String> contactIdsList {get;set;}
    public map<String,String> relatedcontactVSnameMap{get;set;}
    public String RAnameArray {get;set;} // Related Associations names to show in popup
    public String RAidsArray {get;set;}
    public List<String>RelatedAssIdsList {get;set;}
    public List<String>RelatedAssNameList {get;set;}
    public map<String,String> relatedAssociationIdsVSnameMap{get;set;}
    public String RAttendeesArray{get;set;}
    public String RAttendeesNames{get;set;} // Attendee names to show in popup 
    public List<String>AttendeeIdsList {get;set;}
    public List<String>AttendeeNameList {get;set;}
    public map<String,String> AttendeeIdsVsnameMap{get;set;}
    public String ObjIconcolorSrcArray{get;set;}
    public String ObjPrefixArray{get;set;}
    public map<String,String> finalimagebackgroundmap {get;set;}
    public map<String,String> finalimageSRCmap {get;set;}
    public map<String,String> finalimageTitlemap {get;set;}
    public String Uithemecolor {get;set;}
    public String UithemeURL {get;set;}
    public boolean contactObjectaccess{get;set;}
    public String RecordLimitVar{get;set;}
    public String JSONRelatedcontactMap{get;set;}
    public String JSonRAList{get;set;}
    public String JSonAttendeeList{get;set;}
    public String isWhatFieldinEventrelation{get;set;}
    public SearchActivitiesAACtrl(){
        try{
            Uithemecolor = '';
            UithemeURL = '';
            ObjIconcolorSrcArray = '';
            ObjPrefixArray = '';
            recordType = '' ;
            objectNameLabel = '';
            navSetUpObName='';
            RecordLimitVar = '';
            isPE= false;
            isonload = true;
            showerrormsgonpg = '';
            forrender = false;
            errormsgget = '' ;
            errorStatusSufficient = false;
            passNameOfPage = 'ActivitySearchpage';
            objectForWrench = 'OpenActivity';
            taskonloadstr = 'Task';
            NavatarSetupobjcheck = false;
            issharedenable = false ;
            RelatedAssociationfieldAccess = false;
            InstiFieldAccess = false;
            relatedassociationfieldname = '';
            Institutionfieldname = '';
            CurrentActivityRecId = '';
            PrimaryContactIdStr = '';
            contactnameList = new List<String>();
            contactIdsList = new List<String>();
            relatedcontactVSnameMap = new map<String,String>();
            RAnameArray = '';
            RAidsArray = '';            
            relatedAssociationIdsVSnameMap = new map<String ,String>();
            RAttendeesArray = '';            
            RAttendeesNames ='';
            AttendeeIdsVsnameMap = new Map<string,string>();
            finalimagebackgroundmap = new map<String,String>();
            finalimageSRCmap = new map<String,String>();
            finalimageTitlemap = new map<String,String>();
            RelatedAssIdsList = new List<String>();
            RelatedAssNameList = new List<String>();
            AttendeeIdsList = new List<string>();
            AttendeeNameList = new List<string>();
            JSONRelatedcontactMap = '';
            JSonRAList = '';
            isWhatFieldinEventrelation = '';
            RecordId = ApexPages.currentPage().getParameters().get('recid');
            
            RecordLimitVar = ApexPages.currentPage().getParameters().get('RecLimit');
            nameSpacePrefix= [SELECT NamespacePrefix FROM Organization limit 1].NamespacePrefix;
            
            if(nameSpacePrefix != '' && nameSpacePrefix != null){
                nameSpacePrefix = nameSpacePrefix + '__';
            }
            else{
                nameSpacePrefix = '';
            }
            Set<String> stObjName= new Set<String>();
            for(Schema.SObjectType o: Schema.getGlobalDescribe().values()){
                stObjName.add(o.getDescribe().getName());
                if(o.getDescribe().getName().contains('Navatar_Setup__c')){
                    NavatarSetupobjcheck = true;
                    navSetUpObName= o.getDescribe().getName();
                }
            }
            
            isCurrency= Schema.getGlobalDescribe().containsKey('CurrencyType');
            strCurrencySystembol = UserInfo.getDefaultCurrency();
            localeString = UserInfo.getLocale(); 
            UserTimeZoneinfo = String.valueOf(UserInfo.getTimeZone()) ;
            //Change for hide background and remove color ~Raghvendra Dated:17-Oct-2019
            if(ApexPages.currentPage().getParameters().get('type') == null)
                UIbrandingthemeActive();
            if(RecordId!= null){
                
                returnURL =  '/'+RecordId;
                sobjectName = RecordId.getSObjectType().getDescribe().getName();
                objectNameLabel = RecordId.getSObjectType().getDescribe().getLabel();
                string qr = 'select id, Name from '+sobjectName+' where id= :RecordId limit 1';
                SObject obj= Database.query(qr) ;
                RecordName = (string)obj.get('Name');
                
                //do fix  for bug 00024555 in activity association 2.0
                if(Schema.sObjectType.Contact.isAccessible()){
                    contactObjectaccess = true;
                    
                }
                else{
                    contactObjectaccess = false;
                }
                
                if (Schema.getGlobalDescribe().containsKey('TaskRelation')){
                    issharedenable = true ;
                    isWhatFieldinEventrelation = ' where isWhat = false ';
                }
                
                if(Schema.sObjectType.Task.isAccessible() && Schema.sObjectType.Task.Fields.ActivityDate.isAccessible() && Schema.sObjectType.Task.Fields.Subject.isAccessible() && Schema.sObjectType.Task.Fields.WhatId.isAccessible() && Schema.sObjectType.Task.Fields.OwnerId.isAccessible()){
                    errorStatusSufficient = true;
                }
                else{
                    errorStatusSufficient = false;
                }           
                
                if(stObjName.contains('navpeII__Navatar_Setup__c')){
                    isPE= true;
                }
                
                
                
                Map<String, Schema.SObjectField> TaskObjectfields = Schema.getGlobalDescribe().get('Task').getDescribe().fields.getMap(); 
                
                for(String s : TaskObjectfields.keySet()) 
                {                           
                    s = TaskObjectfields.get(s).getDescribe().getName(); 
                    if(s.contains('Related_Associations__c')){                            
                        relatedassociationfieldname = s ;
                        
                        if(TaskObjectfields.get(s).getDescribe().isAccessible()){
                            RelatedAssociationfieldAccess = true;
                        }
                    }
                    if( s.contains('Institution__c') && TaskObjectfields.get(s).getDescribe().getType() == Schema.DisplayType.REFERENCE ){
                        Institutionfieldname = s ;
                        if(TaskObjectfields.get(s).getDescribe().isAccessible()){
                            InstiFieldAccess = true;  
                        }
                    }
                    
                }
                
            }
            
        }
        catch(Exception ex) {
            system.debug(ex.getLineNumber()+' : '+ ex.getMessage());
            forrender = true;
            errormsgget = ex.getMessage();
            //showerrormsgonpg = 'Search_Activities_and_Documents_Ctrl():'+ex.getLineNumber();
        }    
    }
    
    
    //used to bind all Activites ,Tasks and attachments records
    
    @RemoteAction
    global static ActivityWrapper getOpenActivityRecords(String getCommonList,String CurrentRecId,String currentObjectName ,String HeaderNameSort,String whereClauseForActivity,String WhereClauseForAttachment,String searchtext,List<String> searchAPInames,String taskRangevalue,String OAfilterwhrClause,String AHfilterwhrClause,String taskfilterwhrClause,String eventfilterwhrClause,List<String>numberindex ,List<String> MultipicklistIndex,boolean isActivityCheck , boolean isAttchmentCheck ,String taskonload,boolean Issharedenable,boolean RAfieldaccess ,String RAfield ,boolean Institutionfieldaccess , String Institutionfield ,String ExceptionRecordsLimit,boolean isShowAll,boolean isonLoad,string selectedType){
        //Added by shashank for Type Task Only 
        forrender = false;
        errormsgget = '';
        showerrormsgonpg = ''; 
        //String tempInput = CurrentRecId.substring(0,15);
        String tempInput = CurrentRecId;
        String finalTaskFields = '' ;
        String taskWhereClause = '';
        String finalEventFields = '' ;
        String eventWhereClause = '';
        String strTskRelQuery = '';
        String strEventRelQuery = '';
        String taskqueryString = getCommonList.substring(6).trim();
        List<String> lst_ActivitesFields = taskqueryString.split(',');
        set<String> ActivitesFields = new set<String>();
        set<String> taskSearchfields = new set<String>();
        set<String> tasknumberfields = new set<String>();
        set<String> taskmultipicklistfields = new set<String>();
        Set<Id> uniqueRecords = new Set<Id>();
        Map<Id,Set<Id>>activityVsAttendee = new Map<Id,Set<Id>>();
        map<Id,String> TskrelationIdmap = new map<Id,String>(); // map used to maintaion tskrelationId and retaion name
        try{
            ActivityWrapper  objActivitywrap ;
            map<Id,Sobject> relatedassociationIdNameMap = new map<Id,Sobject>();
            map<Id,Sobject> attendeeIdNameMap = new map<Id,sobject>();
            map<Id,String> relatedAssIdvsObjectNameMap = new map<Id,String>();
            List<AllActivity> lstOfAA = new List<AllActivity>();
            List<ActivityHistory> aHistory= new List<ActivityHistory>();
            List<Task> RelatedAssociationsTasks = new List<Task>();
            List<Event> RelatedAssociationsEvents = new List<Event>();
            List<Attachment> getAllAttchmentsList = new List<Attachment>();
            Set<Id> getActivitesId = new Set<Id>();
            List<OpenActivity> openActivitylist = new List<OpenActivity>();
            List<SObject> objectList = new List<SObject>();
            map<Id,OpenActivity> mapallOpenActivityIds= new map<Id,OpenActivity>(); 
            // used to get Attachment parent object name in Related To column in Grid
            map<Id,ActivityHistory> mapallActivityIds= new map<Id,ActivityHistory>();
            map<Id,Task> mapctivityIdOfTask = new map<Id,Task>();
            List<Task> objectListMainTask = new List<Task>();
            List<Sobject> searchactivitesobjectList = new List<Sobject>();
            List<Task> searchTaskobjectList = new List<Task>();
            List<OpenActivity>searchOA_list = new List<OpenActivity>();
            List<ActivityHistory>searchAH_list = new List<ActivityHistory>();
            List<Account> accRelatedobjlist = new List<Account>();
            String primaryWhoIdstr = '';
            String IsWhatfield = '';
            String conquery = '';
            Set<Id> setOfID = new Set<Id>();
            Integer setLimitForActivity=0;
            Integer setLimitForAttach=0;
            Integer setLimitForAA=0; 
            String tskquery = '';
            String eventquery  = ''; 
            String mainQueryForRA = '';
            List<Task> tskresult = new List<Task>();
            List<Event> Eventresult = new List<Event>();
            List<Event> eventsRAList = new List<Event>();
            Set<String> OpenActivityIdForSearch = new Set<String>();
            Set<Id> reccrtaskIds = new Set<Id>();
            Set<Id>activityIdsOfTask = new Set<Id>(); //used to maintain all task having Related Association 
            List<SObject> objectListMain = new List<SObject>();
            List<ActivityHistory> lstAH= new List<ActivityHistory>();
            List<OpenActivity> lstOA= new List<OpenActivity>();
            String statusstr = '';
            String completeEventCondition='';
            String startdatetimeStr = '';
            Set<Id> taskcommentIds = new Set<Id>();
            Set<Id> EventcommentIds = new Set<Id>();
            map<Id,Integer> countTaskRelationVsTaskIdmap = new map<Id,Integer>();
            String RecordsLimit = ''; //to set record limit
            boolean IsshowAllbtnvisible = false;
            Integer totalonloadRecords = 0;
            Integer SearchResultRecords = 0 ;
            Set<String> RelatedAssociationIdsSet = new Set<String>(); // used to maintain ReltedAssociations comma seperated Ids
            if(getCommonList!= null && getCommonList!='' && !string.Isblank(CurrentRecId)){
                String RAfieldnew = '';
                String RAstr = '';
                String tskReltedass = '';
                String descriptionfield = '' ;
                String finalQuery ='' ;
                String FinalQuery1 ='' ;
                String FinalQuery2 = '';
                String queryForAttachment = '' ;
                totalonloadRecords = 0;
                String raEventQuery;
                String finalEventQuery;
                
                if(Issharedenable == true){
                    primaryWhoIdstr = ',PrimaryWhoId ,PrimaryWho.name'; 
                    IsWhatfield = '(isWhat = false AND IsParent = true) AND ' ;
                }
                
                if(taskonload == 'Task'){
                    String stastr = 'Completed';
                    statusstr = 'AND (Status Like \'%' +stastr+ '%\')' ;
                    completeEventCondition = ' AND EndDateTime<TODAY ' ;
                    startdatetimeStr = 'AND (StartDateTime < Today)';
                    
                }
                
                if(RAfieldaccess == true){
                    RAfieldnew = ','+RAfield+'';
                }
                
                if(getCommonList.contains('Description')){
                    
                    getCommonList = getCommonList.remove('Description,');
                }    
                
                if(isShowAll == true){
                    RecordsLimit = '';
                }
                else if(ExceptionRecordsLimit != null && ExceptionRecordsLimit != ''){
                    RecordsLimit = ExceptionRecordsLimit ;
                }
                else{
                    RecordsLimit = ' Limit 201'; 
                    
                }
                boolean alternateFieldAvailable = Schema.getGlobalDescribe().containsKey('EmailMessage');
                String AlternateDetailField = alternateFieldAvailable ?' ,AlternateDetailId ' :'' ;
                
                if(whereClauseForActivity == '' && OAfilterwhrClause == '' && AHfilterwhrClause == ''){
                    finalQuery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories order by '+HeaderNameSort+' '+RecordsLimit+' ) from ' +currentObjectName+' where Id = : CurrentRecId ';
                }
                else if(whereClauseForActivity == '' && OAfilterwhrClause != '' && AHfilterwhrClause != ''){
                    finalQuery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities where '+OAfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+'),(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories where '+AHfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                }
                else if(whereClauseForActivity == '' && OAfilterwhrClause != '' && AHfilterwhrClause == ''){
                    finalQuery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities where '+OAfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                }
                else if(whereClauseForActivity == '' && OAfilterwhrClause == '' && AHfilterwhrClause != ''){
                    finalQuery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories where '+AHfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                }
                else if(whereClauseForActivity != '' && OAfilterwhrClause == '' && AHfilterwhrClause == ''){
                    finalQuery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories '+whereClauseForActivity+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                    
                }
                else{
                    if(OAfilterwhrClause == '' && AHfilterwhrClause != ''){
                        finalQuery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories '+whereClauseForActivity+' and '+AHfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                    }
                    else if(AHfilterwhrClause == ''){
                        finalQuery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities '+whereClauseForActivity+' and '+OAfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                    }
                    else{
                        finalQuery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities '+whereClauseForActivity+' and '+OAfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+') ,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+'  from ActivityHistories '+whereClauseForActivity+' and '+AHfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                    }   
                }
                
                /*@changed date: 13 july 2020 (PE Einstein Code v1.)
* @changed by: rakshit segwal
* @bug id: 00029037 (bulk data more than 50k task records issue.)
* @change desc: As observed in visualforce page on click of ok we call a JS method that sets limmit to 2000. hence added that limit here in query string.
* 				 Earlier it was only set in vf but not applied in apex for this specific query now we have added it. In case of exception now it would load data with limit otherwise complete data.
* */
                string mainQuery = 'select id,name,( select id,subject,IsTask,WhoId'+primaryWhoIdstr+AlternateDetailField+' from OpenActivities'+(alternateFieldAvailable == true?' where AlternateDetailId=null ':'') +ExceptionRecordsLimit+'),(select id,subject,IsTask , WhoId'+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories'+(alternateFieldAvailable == true?' where AlternateDetailId=null ':'') +ExceptionRecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId';
                system.debug('ExceptionRecordsLimit-->' + ExceptionRecordsLimit +'mainQuery ->'+mainQuery);
                objectListMain= Database.query(mainQuery) ;  
                system.debug('after exception');
                if(objectListMain.size() > 0){
                    for(SObject obj2 : objectListMain){
                        if(mainQuery.containsIgnoreCase('OpenActivities')){
                            lstOA = obj2.getSObjects('OpenActivities');
                            if(lstOA!= null){
                                mapallOpenActivityIds = new map<Id,OpenActivity>(lstOA);
                                getActivitesId.addAll(mapallOpenActivityIds.keySet());  	//bug no: 00028109 AA 2.5, uncommented this line
                            }
                        }  
                        if(mainQuery.contains('ActivityHistories')){
                            lstAH= obj2.getSObjects('ActivityHistories');
                            if(lstAH!= null){
                                
                                mapallActivityIds = new map<Id,ActivityHistory>(lstAH);
                                getActivitesId.addAll(mapallActivityIds.keySet());      	//bug no: 00028109 AA 2.5, uncommented this line
                            }                            
                        }
                    } 
                    
                    
                }
                
                /* code for getting AlernativedetailId tasks records Ids Start------ */
                string mainQueryFOrAlternateDID = 'select id,name,( select id,subject,IsTask ,WhoId '+primaryWhoIdstr+AlternateDetailField+' from OpenActivities' +(alternateFieldAvailable == true?' where AlternateDetailId!=null ':'') +'),(select id,subject,IsTask , WhoId'+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories ' +(alternateFieldAvailable == true?' where AlternateDetailId!=null ':'') +' ) from ' +currentObjectName+' where Id = : CurrentRecId ';
                
                List<Sobject> objectListMainFOrAlternateDID= Database.query(mainQueryFOrAlternateDID) ;  
                if(objectListMainFOrAlternateDID.size() > 0){
                    List<OpenActivity> lstOAA = new List<OpenActivity>();
                    List<ActivityHistory> lstAHH= new List<ActivityHistory>();
                    for(SObject obj2 : objectListMainFOrAlternateDID){
                        if(mainQueryFOrAlternateDID.containsIgnoreCase('OpenActivities')){
                            lstOAA = obj2.getSObjects('OpenActivities');
                            
                        }
                        if(mainQueryFOrAlternateDID.contains('ActivityHistories')){
                            lstAHH= obj2.getSObjects('ActivityHistories');
                            
                        }
                    }
                    if(lstOAA!= null){
                        for(OpenActivity oA : lstOAA ){
                            if(alternateFieldAvailable){
                                mapallOpenActivityIds.put(oA.AlternateDetailId,oA);
                                getActivitesId.add(oA.AlternateDetailId);   
                            }
                        }
                    }
                    
                    if(lstAHH!= null){
                        for(ActivityHistory aHH : lstAHH ){
                            if(alternateFieldAvailable){
                                mapallActivityIds.put(aHH.AlternateDetailId,aHH);
                                getActivitesId.add(aHH.AlternateDetailId);
                            }
                        }
                    }
                    
                } 
                system.debug('getActivitesId --> '+getActivitesId);
                
                /* code for getting AlernativedetailId tasks records Ids End------ */
                
                /* ====code for onload related Association and institutuion records Ids Start====== */
                if((selectedType=='all' || selectedType=='Task')){
                    
                    
                    if(RAfieldaccess == true && Institutionfieldaccess == true){ 
                        mainQueryForRA = 'Select id,subject '+RAfieldnew+' from Task where ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId )'+RecordsLimit+'' ; 
                    }
                    if(RAfieldaccess ==true && Institutionfieldaccess == false){                            
                        mainQueryForRA = 'Select id,subject '+RAfieldnew+' from Task where ('+RAfield+' Like \'%' + tempInput + '%\' )'+RecordsLimit+'' ; 
                    }
                    if(Institutionfieldaccess == true && RAfieldaccess == false){
                        mainQueryForRA = 'Select id,subject from Task where ('+Institutionfield+' = : CurrentRecId )'+RecordsLimit+'' ; 
                    }
                    
                    if(mainQueryForRA != null && mainQueryForRA != ''){
                        objectListMainTask = Database.query(mainQueryForRA) ; 
                        
                        mapctivityIdOfTask = new map<Id,Task>(objectListMainTask);
                        activityIdsOfTask.addAll(mapctivityIdOfTask.keySet());
                        
                        if(objectListMainTask != null){
                            /* ===== Code for getting Related Association comma seperated Ids into set for passing into common utility to get 
RecordIds V/S record Name map Start === */
                            for(Task t : objectListMainTask){
                                if(RAfieldaccess == true && t.get('Related_Associations__c') != null){
                                    RelatedAssociationIdsSet.addall((String.valueof(t.get('Related_Associations__c'))).split(','));
                                }
                            }
                            /* ===== Code for getting Related Association comma seperated Ids and creating RecordIds V/S record Name map End ==== */                                
                            
                        }
                    }
                }
                //Added by shashank for Type Task Only 
                if ((RAfieldaccess || Institutionfieldaccess) && (selectedType=='all' || selectedType=='Event')) {
                    String reEventQuery = 'SELECT Id, Subject,EndDateTime '+ (RAfieldaccess ? ', ' + RAfield : ' ') + ' FROM Event WHERE ' 
                        + (RAfieldaccess ? RAfield + ' Like \'%' + tempInput + '%\' ' : ' ') 
                        + (RAfieldaccess && Institutionfieldaccess ? ' OR ' : ' ') 
                        + (Institutionfieldaccess ? Institutionfield + ' = :CurrentRecId ' : '') + RecordsLimit;
                    
                    eventsRAList = Database.query(reEventQuery);
                    
                    if (!eventsRAList.isEmpty()) {
                        for (Event event : eventsRAList) {
                            if (RAfieldaccess && event.get('Related_Associations__c') != null) {
                                RelatedAssociationIdsSet.addAll(String.valueOf(event.get('Related_Associations__c')).split(','));
                            }
                        }
                    }
                }
                
                if(isActivityCheck == true){                    
                    /**********For recurrence Activity Start*************/
                    if(currentObjectName == 'Account'){
                        setOfID = new set<Id>();
                        setOfID = getRecordsID(currentObjectName,CurrentRecId);
                        tskquery = 'select id ,ActivityDate, WhoId ,IsRecurrence,RecurrenceEndDateOnly, RecurrenceActivityId  from Task where (WhatId = : CurrentRecId OR WhoId IN : setOfID) and ActivityDate = null and RecurrenceActivityId != '+ null +' ';
                        
                        eventquery = 'select id ,ActivityDate , WhoId ,IsRecurrence,RecurrenceEndDateOnly, RecurrenceActivityId from Event where (WhatId = : CurrentRecId OR WhoId IN : setOfID) and IsRecurrence = true and RecurrenceActivityId != '+ null +' ';
                        
                    } 
                    else if(currentObjectName == 'Contact' ){
                        tskquery = 'select id ,ActivityDate, WhoId ,IsRecurrence,RecurrenceEndDateOnly, RecurrenceActivityId  from Task where WhoId = : CurrentRecId and ActivityDate = null and RecurrenceActivityId != '+ null +' ';
                        
                        eventquery = 'select id ,ActivityDate , WhoId ,IsRecurrence,RecurrenceEndDateOnly, RecurrenceActivityId from Event where WhoId = : CurrentRecId and IsRecurrence = true and RecurrenceActivityId != '+ null +' ';
                        
                    }
                    else{
                        tskquery = 'select id ,ActivityDate, WhoId ,IsRecurrence,RecurrenceEndDateOnly, RecurrenceActivityId  from Task where WhatId = : CurrentRecId and ActivityDate = null and RecurrenceActivityId != '+ null +' ';
                        
                        eventquery = 'select id ,ActivityDate , WhoId ,IsRecurrence,RecurrenceEndDateOnly, RecurrenceActivityId from Event where WhatId = : CurrentRecId and IsRecurrence = true and RecurrenceActivityId != '+ null +' ';
                        
                        
                    }
                    if (selectedType =='all' || selectedType == 'Task'){
                        tskresult = Database.query(tskquery) ; 
                    }
                    //Added by shashank for Type Task Only
                    if(selectedType =='all' || selectedType == 'Event'){
                        Eventresult = Database.query(eventquery) ;    
                    }
                    
                    if(tskresult != null){
                        for(Task tss : tskresult){
                            if(RAfieldaccess == true && RAfield != null){
                                if(tss.RecurrenceActivityId!= null){
                                    reccrtaskIds.add(tss.id);
                                }
                            }
                            else
                            {
                                reccrtaskIds.add(tss.id);
                            }                                    
                        }
                        
                    }
                    
                    if(Eventresult != null){
                        map<Id,Event> recrreventmap = new map<Id,Event>(Eventresult);
                        if(RAfieldaccess == false){ 
                            reccrtaskIds.addAll(recrreventmap.keySet());  
                            
                        }
                        
                    }
                    integer countOA = 0;
                    integer countAH = 0;
                    
                    /*********For recurrence Activity End*************/
                    system.debug('finalQuery --> '+finalQuery);
                    objectList = Database.query(finalQuery) ;
                    if(objectList.size()> 0){
                        for(SObject obj : objectList){                               
                            if(finalQuery.containsIgnoreCase('ActivityHistories') && obj.getSObjects('ActivityHistories') != null){
                                aHistory = obj.getSObjects('ActivityHistories'); 
                                if(aHistory != null){
                                    countOA = aHistory.size();
                                    
                                }
                                
                            }
                            if(finalQuery.containsIgnoreCase('OpenActivities') && obj.getSObjects('OpenActivities') != null){
                                openActivitylist = obj.getSObjects('OpenActivities');
                                if(openActivitylist != null){
                                    countAH  = openActivitylist.size();
                                    
                                }
                            }  
                        }
                    }
                    
                    
                    setLimitForActivity= countOA + countAH ;
                    if((isonLoad == true) && isShowAll == false && (ExceptionRecordsLimit == null || ExceptionRecordsLimit == '')&& setLimitForActivity > 200){
                        setLimitForActivity = 200 ;
                        IsshowAllbtnvisible = true;
                    }
                    if(openActivitylist != null){ 
                        Integer checkLimitOA = 0;
                        for(OpenActivity openActy :  openActivitylist){
                            if(openActy.Istask == true){
                                taskcommentIds.add(openActy.id); 
                            }
                            else{
                                EventcommentIds.add(openActy.id);
                            }
                            
                            checkLimitOA++;
                            if(checkLimitOA <= setLimitForActivity){
                                if(RAfieldaccess == true && RAfield != null && openActy.get('Related_Associations__c') != null){
                                    RelatedAssociationIdsSet.addall((String.valueof(openActy.get('Related_Associations__c'))).split(','));
                                }
                                if(RAfieldaccess == true && RAfield != null && !reccrtaskIds.contains(openActy.id)){ 
                                    // added reccrtaskIds by shashank
                                    if(!uniqueRecords.contains(openActy.Id)){
                                        lstOfAA.add(new AllActivity(openActy,new ActivityHistory(),new Attachment(), new Task(),null,new Event()));
                                        uniqueRecords.add(openActy.Id);
                                    }
                                }
                                else{        
                                    // added reccrtaskIds by shashank
                                    if(!uniqueRecords.contains(openActy.id)){
                                        lstOfAA.add(new AllActivity(openActy,new ActivityHistory(),new Attachment(), new Task(),null,new Event()));
                                        uniqueRecords.add(openActy.Id);
                                    }
                                }     
                                OpenActivityIdForSearch.add(openActy.id);
                                if(alternateFieldAvailable && openActy.AlternateDetailId != null){
                                    OpenActivityIdForSearch.add(openActy.AlternateDetailId);
                                }
                            } 
                            else{
                                break;
                            }
                            
                        }
                        
                        
                        
                    } 
                    if(aHistory != null){ 
                        Integer checkLimitAH=0;
                        for(ActivityHistory acthistory :  aHistory){ 
                            checkLimitAH++;
                            if(acthistory.Istask == true){
                                taskcommentIds.add(acthistory.id); 
                            }
                            else{
                                EventcommentIds.add(acthistory.id);
                            }
                            if(checkLimitAH <= setLimitForActivity){
                                if(RAfieldaccess == true && RAfield != null && acthistory.get('Related_Associations__c') != null){
                                    RelatedAssociationIdsSet.addall((String.valueof(acthistory.get('Related_Associations__c'))).split(','));
                                }
                                if(RAfieldaccess == true && RAfield != null && !reccrtaskIds.contains(acthistory.id) && !uniqueRecords.contains(acthistory.id)){
                                    lstOfAA.add(new AllActivity(new OpenActivity(),acthistory,new Attachment(),new Task(),null,new Event())); 
                                    uniqueRecords.add(acthistory.id);
                                }
                                else{
                                    if(!reccrtaskIds.contains(acthistory.id) && !uniqueRecords.contains(acthistory.id)){
                                        lstOfAA.add(new AllActivity(new OpenActivity(),acthistory,new Attachment(),new Task(),null,new Event()));
                                        uniqueRecords.add(acthistory.id); 
                                    }
                                }   
                                OpenActivityIdForSearch.add(acthistory.id);
                                if(alternateFieldAvailable && acthistory.AlternateDetailId != null){
                                    OpenActivityIdForSearch.add(acthistory.AlternateDetailId);
                                }
                                
                            }
                            else{
                                break;
                            }
                            
                        }
                    }
                    if((isonLoad == true) && isShowAll == false && (ExceptionRecordsLimit == null || ExceptionRecordsLimit == '') && (openActivitylist != null || aHistory != null)){
                        if(lstOfAA != null && lstOfAA.size() > 200){
                            totalonloadRecords = 200 ;
                        }else{
                            totalonloadRecords = totalonloadRecords + lstOfAA.size() ;
                        }
                        
                    }
                    else{
                        totalonloadRecords = 0;
                        totalonloadRecords = totalonloadRecords + lstOfAA.size() ;
                        
                    }
                    /* --- code for relatedassociation task Start -- */
                    taskSearchfields.addAll(searchAPInames);
                    tasknumberfields.addAll(numberindex);
                    taskmultipicklistfields.addAll(MultipicklistIndex);
                    ActivitesFields.addAll(lst_ActivitesFields);
                    String taskTypeField = '';
                    string eventTypeField = '';
                    if (selectedType =='all' || selectedType == 'Task'){
                        InternalWrapper taskWrapper = getProcessingData('Task', ActivitesFields, searchtext, taskmultipicklistfields, taskSearchfields, tasknumberfields);
                        finalTaskFields = taskWrapper.finalFields;
                        taskTypeField = taskWrapper.activityTypeField;
                        taskWhereClause = taskWrapper.filters;
                    }
                    if (selectedType =='all' || selectedType == 'Event'){
                        InternalWrapper eventWrapper = getProcessingData('Event', ActivitesFields, searchtext, taskmultipicklistfields, taskSearchfields, tasknumberfields);
                        finalEventFields = eventWrapper.finalFields;
                        eventTypeField = eventWrapper.activityTypeField;
                        eventWhereClause = eventWrapper.filters;
                    }
                    /*changes by shashank End here*/
                    if(RAfieldaccess == true || Institutionfieldaccess == true){  
                        if(taskTypeField != '' && taskTypeField != null){
                            finalTaskFields = finalTaskFields + taskTypeField +',';
                        }
                        if (String.isNotBlank(eventTypeField)) {
                            finalEventFields += eventTypeField + ',';
                        }
                        
                        if (finalTaskFields.endsWith(',')){
                            finalTaskFields = finalTaskFields.substring(0, finalTaskFields.length() - 1);
                        }
                        if (finalEventFields.endsWith(',')) {
                            finalEventFields = finalEventFields.substring(0, finalEventFields.length()-1);
                        }
                        
                        if(finalTaskFields.contains('Description')){
                            finalTaskFields = finalTaskFields.remove('Description,');
                        }
                        if (finalEventFields.contains('Description')) {
                            finalEventFields = finalEventFields.remove('Description,');
                        }
                        
                        if(taskonload == 'Task'){  
                            if(RAfield != '' && Institutionfield != ''){
                                if(taskWhereClause == '' && taskRangevalue == ''){
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId ) '+statusstr+' AND Id NOT IN : getActivitesId ' ;  //'+RecordsLimit+'
                                }
                                else if(taskWhereClause == '' && taskRangevalue !=''){
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskRangevalue+' AND ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId )) '+statusstr+' AND Id NOT IN : getActivitesId ' ;
                                }
                                
                                else if(taskWhereClause != '' && taskRangevalue == '' ){
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskWhereClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId )) '+statusstr+' AND Id NOT IN : getActivitesId ' ;
                                }
                                else{
                                    finalQuery1 = 'Select ' +finalTaskFields+'  from Task where ('+taskWhereClause+' AND ('+taskRangevalue+' AND ('+RAfield+' Like \'%' + tempInput + '%\'  OR '+Institutionfield+' = : CurrentRecId )) '+statusstr+' AND Id NOT IN : getActivitesId ';
                                }
                                if(eventWhereClause == '' && taskRangevalue == ''){
                                    finalEventQuery = 'Select ' + finalEventFields +' from Event where (('+ RAfield +' Like \'%' 
                                        + tempInput + '%\' OR '+ Institutionfield+' = : CurrentRecId )  AND Id NOT IN : getActivitesId '+ completeEventCondition+') ' ;
                                }
                                else if(eventWhereClause == '' && taskRangevalue !=''){
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+taskRangevalue+' AND ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId )) '+completeEventCondition+'  AND Id NOT IN : getActivitesId ' ;                                    
                                }
                                
                                else if(eventWhereClause != '' && taskRangevalue == '' ){
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+eventWhereClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId )) '+ completeEventCondition +'  AND Id NOT IN : getActivitesId ' ;
                                }
                                else{
                                    finalEventQuery = 'Select ' +finalEventFields+'  from Event where ('+eventWhereClause+' AND ('+taskRangevalue+' AND ('+RAfield+' Like \'%' + tempInput + '%\'  OR '+Institutionfield+' = : CurrentRecId )) '+ completeEventCondition +'  AND Id NOT IN : getActivitesId ';
                                } 
                            }
                            if(RAfield != '' && Institutionfield == ''){
                                if(taskWhereClause == '' && taskRangevalue == ''){
                                    
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+RAfield+' Like \'%' + tempInput + '%\' ) '+statusstr+' AND Id NOT IN : getActivitesId ' ;
                                }
                                else if(taskWhereClause == '' && taskRangevalue !=''){
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskRangevalue+' AND ('+RAfield+' Like \'%' + tempInput + '%\' )) '+statusstr+' AND Id NOT IN : getActivitesId ' ;
                                }
                                else if(taskWhereClause != '' && taskRangevalue == '' ){
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskWhereClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' )) '+statusstr+' AND Id NOT IN : getActivitesId ' ;
                                }
                                else{
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where '+taskWhereClause+' AND ('+taskRangevalue+' AND ('+RAfield+' Like \'%' + tempInput + '%\'  )) '+statusstr+' AND Id NOT IN : getActivitesId ';
                                } 
                                if(eventWhereClause == '' && taskRangevalue == ''){
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+RAfield+' Like \'%' + tempInput + '%\' ) '+ completeEventCondition+'  AND Id NOT IN : getActivitesId ' ;
                                }
                                else if(eventWhereClause == '' && taskRangevalue !=''){
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+taskRangevalue+' AND ('+RAfield+' Like \'%' + tempInput + '%\' )) '+completeEventCondition+'  AND Id NOT IN : getActivitesId ' ;
                                }
                                else if(eventWhereClause != '' && taskRangevalue == '' ){
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+eventWhereClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' ))'+ completeEventCondition+'  AND Id NOT IN : getActivitesId ' ;
                                }
                                else{
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where '+eventWhereClause+' AND ('+taskRangevalue+' AND ('+RAfield+' Like \'%' + tempInput + '%\'  )) '+completeEventCondition+'  AND Id NOT IN : getActivitesId ';
                                }
                            }
                            if(RAfield == '' && Institutionfield != ''){
                                if(taskWhereClause == '' && taskRangevalue == ''){
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+Institutionfield+' = : CurrentRecId ) '+statusstr+' AND Id NOT IN : getActivitesId ' ;
                                }
                                else if(taskWhereClause == '' && taskRangevalue !=''){
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskRangevalue+' AND ('+Institutionfield+' = : CurrentRecId )) '+statusstr+' AND Id NOT IN : getActivitesId ' ;
                                }
                                else if(taskWhereClause != '' && taskRangevalue == '' ){
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskWhereClause+' AND ('+Institutionfield+' = : CurrentRecId )) '+statusstr+' AND Id NOT IN : getActivitesId ' ;
                                }
                                else{
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where '+taskWhereClause+' AND ('+taskRangevalue+' AND ('+Institutionfield+' = : CurrentRecId )) '+statusstr+' AND Id NOT IN : getActivitesId ';
                                }
                                if(eventWhereClause == '' && taskRangevalue == ''){
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+Institutionfield+' = : CurrentRecId ) '+completeEventCondition+'  AND Id NOT IN : getActivitesId ' ;
                                }
                                else if(eventWhereClause == '' && taskRangevalue !=''){
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+taskRangevalue+' AND ('+Institutionfield+' = : CurrentRecId ))'+completeEventCondition+'  AND Id NOT IN : getActivitesId ' ;
                                }
                                else if(eventWhereClause != '' && taskRangevalue == '' ){
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+eventWhereClause+' AND ('+Institutionfield+' = : CurrentRecId ))'+completeEventCondition+'  AND Id NOT IN : getActivitesId ' ;
                                }
                                else{
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where '+eventWhereClause+' AND ('+taskRangevalue+' AND ('+Institutionfield+' = : CurrentRecId ))'+completeEventCondition+'  AND Id NOT IN : getActivitesId ';                    
                                }   
                            }
                        }   
                        else if(taskonload == taskfilterwhrClause || taskonload == eventfilterwhrClause){
                            if(RAfield != '' && Institutionfield != ''){
                                if(taskfilterwhrClause != null && taskfilterwhrClause != ''){
                                    if(taskWhereClause == '' && taskRangevalue == '' && taskfilterwhrClause != ''){
                                        finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else if(taskWhereClause == '' && taskRangevalue != '' && taskfilterwhrClause != ''){
                                        finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskRangevalue+' AND '+taskfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else if(taskWhereClause != '' && taskRangevalue == '' && taskfilterwhrClause != ''){
                                        finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskWhereClause+' AND '+taskfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else{
                                        finalQuery1 = 'Select ' +finalTaskFields+' from Task where '+taskWhereClause+' AND ('+taskRangevalue+' AND '+taskfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\'  OR '+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ';
                                    }
                                }
                                if(eventfilterwhrClause != null && eventfilterwhrClause != ''){
                                    if(eventWhereClause == '' && taskRangevalue == '' && eventfilterwhrClause != ''){
                                        finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+/*eventWhereClause*/eventfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else if(eventWhereClause == '' && taskRangevalue != '' && eventfilterwhrClause != ''){
                                        finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+taskRangevalue+' AND '+/*eventWhereClause*/eventfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else if(eventWhereClause != '' && taskRangevalue == '' && eventfilterwhrClause != ''){
                                        finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+eventWhereClause+' AND '+eventfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' OR '+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else{
                                        finalEventQuery = 'Select ' +finalEventFields+' from Event where '+eventWhereClause+' AND ('+taskRangevalue+' AND '+eventfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\'  OR '+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ';
                                    } 
                                }
                                
                            }
                            if(RAfield != '' && Institutionfield == ''){
                                if(taskWhereClause == '' && taskRangevalue == '' && taskfilterwhrClause != ''){
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where (('+taskfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' )) AND Id NOT IN : getActivitesId ) ' ;
                                }
                                else if(taskWhereClause == '' && taskRangevalue != '' && taskfilterwhrClause != ''){
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskRangevalue+' AND '+taskfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' )) AND Id NOT IN : getActivitesId ' ;
                                }
                                else if(taskWhereClause != '' && taskRangevalue == '' && taskfilterwhrClause != ''){
                                    finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskWhereClause+' AND '+taskfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\')) AND Id NOT IN : getActivitesId ' ;
                                }
                                else{
                                    finalQuery1 = 'Select ' +finalTaskFields+'  from Task where '+taskWhereClause+' AND ('+taskRangevalue+' AND '+taskfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' )) AND Id NOT IN : getActivitesId ';
                                }
                                if(eventWhereClause == '' && taskRangevalue == '' && eventfilterwhrClause != ''){
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where (('+/*eventWhereClause*/eventfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' )) AND Id NOT IN : getActivitesId )' ;
                                }
                                else if(eventWhereClause == '' && taskRangevalue != '' && eventfilterwhrClause != ''){
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+taskRangevalue+' AND '+/*eventWhereClause*/eventfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' )) AND Id NOT IN : getActivitesId ' ;
                                }
                                else if(eventWhereClause != '' && taskRangevalue == '' && eventfilterwhrClause != ''){
                                    finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+eventWhereClause+' AND '+eventfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\')) AND Id NOT IN : getActivitesId ' ;
                                }
                                else{
                                    finalEventQuery = 'Select ' +finalEventFields+'  from Event where '+eventWhereClause+' AND ('+taskRangevalue+' AND '+eventfilterwhrClause+' AND ('+RAfield+' Like \'%' + tempInput + '%\' )) AND Id NOT IN : getActivitesId ';
                                } 
                            }
                            if(RAfield == '' && Institutionfield != ''){
                                if(taskfilterwhrClause != null && taskfilterwhrClause != ''){
                                    if(taskWhereClause == '' && taskRangevalue == '' && taskfilterwhrClause != ''){
                                        finalQuery1 = 'Select ' +finalTaskFields+'  from Task where ('+taskfilterwhrClause+' AND ('+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else if(taskWhereClause == '' && taskRangevalue != '' && taskfilterwhrClause != ''){
                                        finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskRangevalue+' AND '+taskfilterwhrClause+' AND ('+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else if(taskWhereClause != '' && taskRangevalue == '' && taskfilterwhrClause != ''){
                                        finalQuery1 = 'Select ' +finalTaskFields+' from Task where ('+taskWhereClause+' AND '+taskfilterwhrClause+' AND ('+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else{
                                        finalQuery1 = 'Select ' +finalTaskFields+' from Task where '+taskWhereClause+' AND ('+taskRangevalue+' AND '+taskfilterwhrClause+' AND ('+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ';
                                    }
                                }
                                if(eventfilterwhrClause != null && eventfilterwhrClause != ''){
                                    if(eventWhereClause == '' && taskRangevalue == '' && eventfilterwhrClause != ''){
                                        finalEventQuery = 'Select ' +finalEventFields+'  from Event where ('+/*eventWhereClause*/eventfilterwhrClause+' AND ('+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else if(eventWhereClause == '' && taskRangevalue != '' && eventfilterwhrClause != ''){
                                        finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+taskRangevalue+' AND '+/*eventWhereClause*/eventfilterwhrClause+' AND ('+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else if(eventWhereClause != '' && taskRangevalue == '' && eventfilterwhrClause != ''){
                                        finalEventQuery = 'Select ' +finalEventFields+' from Event where ('+eventWhereClause+' AND '+eventfilterwhrClause+' AND ('+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ' ;
                                    }
                                    else{
                                        finalEventQuery = 'Select ' +finalEventFields+' from Event where '+eventWhereClause+' AND ('+taskRangevalue+' AND '+eventfilterwhrClause+' AND ('+Institutionfield+' = : CurrentRecId )) AND Id NOT IN : getActivitesId ';
                                    }
                                }
                            }
                            
                        } 
                        else{
                            finalQuery1 = '';
                            finalEventQuery = '';
                        }
                        if(finalQuery1 != '' && finalQuery1 != null && (selectedType =='all' || selectedType == 'Task')){
                            finalQuery1 = finalQuery1 +' order by '+HeaderNameSort+' '+ RecordsLimit ;
                            RelatedAssociationsTasks = Database.query(finalQuery1) ;
                            
                            
                            if(RelatedAssociationsTasks.size()>0 || RelatedAssociationsTasks != null){
                                setLimitForAA = RelatedAssociationsTasks.size();
                                if((isonLoad == true) && isShowAll == false && (ExceptionRecordsLimit == null || ExceptionRecordsLimit == '')){
                                    if(setLimitForAA > 200){
                                        setLimitForAA = 200 ;
                                        totalonloadRecords = totalonloadRecords + 200 ;
                                        IsshowAllbtnvisible = true;
                                    }else{
                                        
                                        totalonloadRecords = totalonloadRecords + setLimitForAA ;
                                    }
                                    
                                }
                                else{
                                    totalonloadRecords = totalonloadRecords + setLimitForAA ;
                                    
                                }
                                Integer checkForAA=0;
                                for(Task t : RelatedAssociationsTasks){
                                    taskcommentIds.add(t.id);
                                    if(RAfieldaccess == true && RAfield != null && t.get('Related_Associations__c') != null){
                                        RelatedAssociationIdsSet.addall((String.valueof(t.get('Related_Associations__c'))).split(','));
                                    }
                                    if(!getActivitesId.contains(t.id)){
                                        OpenActivityIdForSearch.add(t.id);
                                    }   
                                    checkForAA++;
                                    if(checkForAA<= setLimitForAA){
                                        if(!reccrtaskIds.contains(t.Id) && !uniqueRecords.contains(t.Id)){
                                            lstOfAA.add(new AllActivity(new OpenActivity(),new ActivityHistory(),new Attachment(),t,null, new Event())); 
                                            uniqueRecords.add(t.Id);   
                                        }
                                        
                                    } 
                                    
                                }
                            }
                        }
                        //Added by shashank for Type Task Only
                        if (String.isNotBlank(finalEventQuery) && (selectedType =='all' || selectedType == 'Event')) {
                            finalEventQuery = finalEventQuery +' order by '+HeaderNameSort+' '+ RecordsLimit;
                            system.debug('finalEventQuery ->' +finalEventQuery);
                            RelatedAssociationsEvents = Database.query(finalEventQuery);
                            
                            if (!RelatedAssociationsEvents.isEmpty()) {
                                setLimitForAA = RelatedAssociationsEvents.size();
                                if (isonLoad && !isShowAll && String.isBlank(ExceptionRecordsLimit)) {
                                    if(setLimitForAA > 200){
                                        setLimitForAA = 200 ;
                                        totalonloadRecords = totalonloadRecords + 200 ;
                                        IsshowAllbtnvisible = true;
                                    } else{
                                        totalonloadRecords = totalonloadRecords + setLimitForAA ;
                                    }
                                } else{
                                    totalonloadRecords = totalonloadRecords + setLimitForAA ;
                                }
                            }
                            
                            Integer checkForAA=0;
                            for (Event event : RelatedAssociationsEvents) {
                                EventcommentIds.add(event.id);
                                if (RAfieldaccess && RAfield != null && event.get('Related_Associations__c') != null) {
                                    RelatedAssociationIdsSet.addall((String.valueof(event.get('Related_Associations__c'))).split(','));
                                }
                                if (!getActivitesId.contains(event.id)) {
                                    OpenActivityIdForSearch.add(event.id);
                                }
                                checkForAA++;
                                if (checkForAA <= setLimitForAA && !uniqueRecords.contains(event.id)) {
                                    lstOfAA.add(new AllActivity(new OpenActivity(),new ActivityHistory(),new Attachment(),new Task(),null,event)); 
                                    uniqueRecords.add(event.id);
                                } else {
                                    break;
                                }
                            }
                        }
                    }   
                }
                /* --- code for relatedassociation task End -- */
                
                /* -- code for getting all attachments Related to current record , All activities and related Sobjects of Account Start --*/ 
                
                if(isAttchmentCheck == true){
                    integer checkAtt=0;                                    
                    
                    if(currentObjectName == 'Account'){
                        setOfID= getRecordsID(currentObjectName,CurrentRecId);
                        getActivitesId.addAll(setOfID);   
                    } 
                    /*Start: Bug no: 00028109 for AA 2.5 fixed by Jonson
If(AHfilterwhrClause.contains('IsTask =') || OAfilterwhrClause.contains('IsTask =')){
Set<Id> tempActId = new Set<id>();
tempActId = getActivitesId;
getActivitesId = new Set<id>();
for(Id tempId : tempActId){
If(AHfilterwhrClause.contains('IsTask = false') || OAfilterwhrClause.contains('IsTask = false')){
if(String.valueOf(tempId).startsWith('00U')){
getActivitesId.add(tempId);	
}
}else{
if(String.valueOf(tempId).startsWith('00T')){
getActivitesId.add(tempId);	
}
}

}
}
End*/
                    if(WhereClauseForAttachment == ''){
                        //bug no: 00028044 Added EventcommentIds and taskcommentIds in query for AA 2.5 
                        queryForAttachment = 'select CreatedDate, Name ,Parent.Name ,Owner.Name,Id From Attachment where parentId In :EventcommentIds OR parentId IN : getActivitesId OR parentId In :EventcommentIds OR parentId IN : taskcommentIds OR parentId = : CurrentRecId order by CreatedDate desc NULLS LAST '; 
                    }
                    else{
                        queryForAttachment = 'select CreatedDate, Name ,Parent.Name ,Owner.Name,Id From Attachment WHERE '+WhereClauseForAttachment+' AND (parentId IN : getActivitesId OR parentId In :EventcommentIds OR parentId IN : taskcommentIds OR parentId = : CurrentRecId) order by CreatedDate desc NULLS LAST '; 
                    }
                    
                    if(queryForAttachment != '' && queryForAttachment != null ){
                        queryForAttachment = queryForAttachment + RecordsLimit ;
                        getAllAttchmentsList = Database.query(queryForAttachment) ;
                    }
                    
                    setLimitForAttach= getAllAttchmentsList.size();
                    if(getAllAttchmentsList.size() > 0 || getAllAttchmentsList != null){
                        if((isonLoad == true) && isShowAll == false && (ExceptionRecordsLimit == null || ExceptionRecordsLimit == '')){
                            if(setLimitForAttach > 200){
                                setLimitForAttach = 200 ;
                                totalonloadRecords = totalonloadRecords + 200 ;
                                IsshowAllbtnvisible = true;
                            }else{
                                totalonloadRecords = totalonloadRecords + setLimitForAttach ;
                            }
                            
                        }
                        else{
                            totalonloadRecords = totalonloadRecords + setLimitForAttach ;
                            
                        }
                        for(Attachment objattach : getAllAttchmentsList){
                            checkAtt++; 
                            if(checkAtt<= setLimitForAttach){
                                if(!uniqueRecords.contains(objattach.id)){
                                    
                                    if(mapallOpenActivityIds.keySet().contains(objattach.parentId)){                              
                                        lstOfAA.add(new AllActivity(new OpenActivity(),new ActivityHistory(),objattach,new Task(),mapallOpenActivityIds.get(objattach.parentId).subject,new Event() ));
                                    }
                                    else if(mapallActivityIds.keySet().contains(objattach.parentId)){
                                        lstOfAA.add(new AllActivity(new OpenActivity(),new ActivityHistory(),objattach,new Task(),mapallActivityIds.get(objattach.parentId).subject,new Event() ));
                                    }                               
                                    else if(mapctivityIdOfTask.keySet().contains(objattach.parentId)){
                                        lstOfAA.add(new AllActivity(new OpenActivity(),new ActivityHistory(),objattach,new Task(),mapctivityIdOfTask.get(objattach.parentId).subject,new Event() ));
                                    }
                                    else{
                                        lstOfAA.add(new AllActivity(new OpenActivity(),new ActivityHistory(),objattach,new Task(),objattach.parent.Name,new Event()));
                                    }
                                    uniqueRecords.add(objattach.id);
                                }
                            }
                            else{
                                break;
                            }                           
                        }  
                        
                    } 
                }
                
                /* -- code for getting all attachments Related to current record , All activities and related Sobjects of Account End --*/    
                
                /*************************  code for search in comment fields for all activites Start *********************************/
                if(searchtext != null && searchtext != '' && isActivityCheck == true){
                    /***** Checking for Comments field in StandAlone ORG through SOSL******/ 
                    
                    set<String> Activity_Id = new set<String>();                    
                    set<String> Task_Ids = new set<String>();
                    set<String> Event_Ids = new set<String>();
                    List<Event> evnt = new list<Event>();
                    List<Task> tsk = new list<Task>();
                    String searchquery = '';
                    String searchtaskquery = '';
                    String searchEventquery ='';
                    if(currentObjectName == 'Account'){ //added to search commnet into account related list activities
                        setOfID = getRecordsID(currentObjectName,CurrentRecId);
                        
                    }
                    
                    if(RAfieldaccess == true && Institutionfieldaccess == true && RAfield!= '' && Institutionfield!= ''){
                        searchquery='FIND\''+SearchText+'*\'IN ALL FIELDS RETURNING Task(Id WHERE (WhatId = \''+CurrentRecId+'\' OR WhoId = \''+CurrentRecId+'\' OR WhatId IN :setOfID OR WhoId IN : setOfID OR '+Institutionfield+' = \''+CurrentRecId+'\' OR '+RAfield+' Like \'%' + tempInput + '%\') '+statusstr+' order by '+HeaderNameSort+') , Event(Id WHERE (WhatId = \''+CurrentRecId+'\' OR WhoId = \''+CurrentRecId+'\' OR WhatId IN :setOfID OR WhoId IN : setOfID )'+startdatetimeStr+' order by '+HeaderNameSort+')';
                        
                    }
                    else if (RAfieldaccess == true && Institutionfieldaccess == false && RAfield!= ''){
                        searchquery='FIND\''+SearchText+'*\'IN ALL FIELDS RETURNING Task(Id WHERE (WhatId = \''+CurrentRecId+'\' OR WhoId = \''+CurrentRecId+'\' OR WhatId IN :setOfID OR WhoId IN : setOfID OR '+RAfield+' Like \'%' + tempInput + '%\') '+statusstr+' order by '+HeaderNameSort+') , Event(Id WHERE (WhatId = \''+CurrentRecId+'\' OR WhoId = \''+CurrentRecId+'\' OR WhatId IN :setOfID OR WhoId IN : setOfID )'+startdatetimeStr+' order by '+HeaderNameSort+')';
                        
                    }
                    else if(RAfieldaccess == false && Institutionfieldaccess == true && Institutionfield!= ''){
                        searchquery='FIND\''+SearchText+'*\'IN ALL FIELDS RETURNING Task(Id WHERE (WhatId = \''+CurrentRecId+'\' OR WhoId = \''+CurrentRecId+'\' OR WhatId IN :setOfID OR WhoId IN : setOfID OR '+Institutionfield+' = \''+CurrentRecId+'\' )'+statusstr+' order by '+HeaderNameSort+') , Event(Id WHERE (WhatId = \''+CurrentRecId+'\' OR WhoId = \''+CurrentRecId+'\' OR WhatId IN :setOfID OR WhoId IN : setOfID )'+startdatetimeStr+' order by '+HeaderNameSort+')';
                        
                    }
                    else{
                        searchquery='FIND\''+SearchText+'*\'IN ALL FIELDS RETURNING Task(Id WHERE (WhatId = \''+CurrentRecId+'\' OR WhoId = \''+CurrentRecId+'\' OR WhatId IN :setOfID OR WhoId IN : setOfID )'+statusstr+' order by '+HeaderNameSort+') , Event(Id WHERE (WhatId = \''+CurrentRecId+'\' OR WhoId = \''+CurrentRecId+'\' OR WhatId IN :setOfID OR WhoId IN : setOfID )'+startdatetimeStr+' order by '+HeaderNameSort+')';
                        
                    }
                    
                    List<List<SObject>> searchList = search.query(searchquery);
                    
                    
                    if(searchList != null && searchList.size() > 0){ 
                        for(task tt : ((List<Task>)searchList[0]))
                            Activity_Id.add(tt.Id);
                        
                        for(Event ee : ((List<Event>)searchList[1]))
                            Activity_Id.add(ee.Id);
                        
                        String searchfinalquery = '';
                        String rangevalue = taskRangevalue ;
                        if(OAfilterwhrClause == '' && AHfilterwhrClause == '' && rangevalue == ''){
                            searchfinalquery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities where Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch order by '+HeaderNameSort+' '+RecordsLimit+'),(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories where Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                            
                        }
                        else if(OAfilterwhrClause != '' && AHfilterwhrClause != '' && rangevalue == ''){
                            searchfinalquery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities where Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch  and '+OAfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+'),(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories where Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch and '+AHfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                            
                        }
                        else if(OAfilterwhrClause == '' && AHfilterwhrClause == '' && rangevalue != ''){
                            searchfinalquery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch and '+rangevalue+' order by '+HeaderNameSort+' '+RecordsLimit+'),(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch  and '+rangevalue+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                            
                        }                         
                        else{
                            if(OAfilterwhrClause != '' && AHfilterwhrClause == '' && rangevalue == ''){
                                searchfinalquery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch  and '+OAfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+'),(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch order by '+HeaderNameSort+' LIMIT 0) from ' +currentObjectName+' where Id = : CurrentRecId ';
                                
                            }
                            else if(OAfilterwhrClause != '' && AHfilterwhrClause == '' && rangevalue != ''){
                                searchfinalquery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch  and '+OAfilterwhrClause+' and '+rangevalue+' order by '+HeaderNameSort+''+RecordsLimit+'),(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch order by '+HeaderNameSort+' LIMIT 0) from ' +currentObjectName+' where Id = : CurrentRecId ';
                                
                            }
                            else if(OAfilterwhrClause == '' && AHfilterwhrClause != '' && rangevalue == ''){
                                
                                searchfinalquery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch order by '+HeaderNameSort+' LIMIT 0),(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch and '+AHfilterwhrClause+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                                
                                
                            }
                            else if(OAfilterwhrClause == '' && AHfilterwhrClause != '' && rangevalue != ''){
                                searchfinalquery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch and '+rangevalue+' order by '+HeaderNameSort+' LIMIT 0),(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch and '+AHfilterwhrClause+' and '+rangevalue+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                                
                                
                            }
                            else{
                                searchfinalquery = 'select id,name,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from OpenActivities '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch  and '+OAfilterwhrClause+' and '+rangevalue+' order by '+HeaderNameSort+' '+RecordsLimit+') ,(' +getCommonList+primaryWhoIdstr+AlternateDetailField+' from ActivityHistories '+whereClauseForActivity+' and Id IN : Activity_Id and Id NOT IN : OpenActivityIdForSearch and '+AHfilterwhrClause+' and '+rangevalue+' order by '+HeaderNameSort+' '+RecordsLimit+') from ' +currentObjectName+' where Id = : CurrentRecId ';
                                
                            }
                            
                        }
                        if(searchfinalquery != '' && searchfinalquery != null){
                            searchactivitesobjectList = Database.query(searchfinalquery) ;
                        }
                        if(searchactivitesobjectList.size()>0 && searchactivitesobjectList != null){
                            for(SObject obj : searchactivitesobjectList){
                                searchAH_list = obj.getSObjects('ActivityHistories');   
                                searchOA_list = obj.getSObjects('OpenActivities');                         
                            }
                            if(searchOA_list != null){ 
                                SearchResultRecords = SearchResultRecords + searchOA_list.size();
                                for(OpenActivity openActy :  searchOA_list){
                                    Task_Ids.add(openActy.id);
                                    Event_Ids.add(openActy.id);
                                    taskcommentIds.add(openActy.id);
                                    EventcommentIds.add(openActy.id);
                                    if(!OpenActivityIdForSearch.contains(openActy.id)){
                                        if(RAfieldaccess == true && RAfield != null && openActy.get('Related_Associations__c') != null){
                                            RelatedAssociationIdsSet.addall((String.valueof(openActy.get('Related_Associations__c'))).split(','));
                                        }
                                        //added reccrtaskIds by Shashank
                                        if(!uniqueRecords.contains(openActy.Id)){
                                            lstOfAA.add(new AllActivity(openActy,new ActivityHistory(),new Attachment(), new Task(),null,new Event()));    
                                            uniqueRecords.add(openActy.Id);
                                            
                                        }
                                        
                                        
                                    }
                                }
                            } 
                            if(searchAH_list != null){
                                SearchResultRecords = SearchResultRecords + searchAH_list.size();
                                for(ActivityHistory acthistory :  searchAH_list){
                                    Task_Ids.add(acthistory.id);
                                    Event_Ids.add(acthistory.id);
                                    if(!OpenActivityIdForSearch.contains(acthistory.id)){
                                        taskcommentIds.add(acthistory.id);
                                        if(RAfieldaccess == true && RAfield != null && acthistory.get('Related_Associations__c') != null){
                                            RelatedAssociationIdsSet.addall((String.valueof(acthistory.get('Related_Associations__c'))).split(','));
                                        }
                                        // added reccrtaskIds by shashank
                                        if(!uniqueRecords.contains(acthistory.Id)){
                                            lstOfAA.add(new AllActivity(new OpenActivity(),acthistory,new Attachment(),new Task(),null,new Event() )); 
                                            uniqueRecords.add(acthistory.id);
                                        }
                                    }
                                }
                            }
                        }
                        
                        if (finalTaskFields.endsWith(',')){
                            finalTaskFields = finalTaskFields.substring(0, finalTaskFields.length() - 1);
                        }
                        
                        boolean event_flag= false;
                        If(AHfilterwhrClause.contains('IsTask = false') || OAfilterwhrClause.contains('IsTask = false')){
                            event_flag = true;
                        }
                        if(event_flag == false){
                            if(taskRangevalue == '' && taskfilterwhrClause != ''){
                                searchtaskquery = 'Select ' +finalTaskFields+'  from Task where '+taskfilterwhrClause+' AND Id IN : Activity_Id AND Id NOT IN : Task_Ids AND Id NOT IN : OpenActivityIdForSearch' ;
                                
                            }
                            else if(taskRangevalue != '' && taskfilterwhrClause == ''){
                                searchtaskquery = 'Select ' +finalTaskFields+'  from Task where '+taskRangevalue+' AND Id IN : Activity_Id AND Id NOT IN : Task_Ids AND Id NOT IN : OpenActivityIdForSearch ' ;
                                
                            }
                            else if(taskRangevalue == '' && taskfilterwhrClause == ''){
                                searchtaskquery = 'Select ' +finalTaskFields+'  from Task where Id IN : Activity_Id AND Id NOT IN : Task_Ids AND Id NOT IN : OpenActivityIdForSearch ' ;
                                
                            }
                            else{
                                searchtaskquery = 'Select ' +finalTaskFields+'  from Task where '+taskRangevalue+' AND '+taskfilterwhrClause+' AND Id IN : Activity_Id AND Id NOT IN : Task_Ids AND Id NOT IN : OpenActivityIdForSearch' ;
                                
                            }
                        }else{
                            if(taskRangevalue == '' && eventfilterwhrClause != ''){
                                searchEventquery = 'Select ' +finalTaskFields+'  from Event where '+eventfilterwhrClause+' AND Id IN : Activity_Id AND Id NOT IN : Event_Ids AND Id NOT IN : OpenActivityIdForSearch' ;
                                
                            }
                            else if(taskRangevalue != '' && eventfilterwhrClause == ''){
                                searchEventquery = 'Select ' +finalTaskFields+'  from Event where '+taskRangevalue+' AND Id IN : Activity_Id AND Id NOT IN : Event_Ids AND Id NOT IN : OpenActivityIdForSearch ' ;
                                
                            }
                            else if(taskRangevalue == '' && eventfilterwhrClause == ''){
                                searchEventquery = 'Select ' +finalTaskFields+'  from Event where Id IN : Activity_Id AND Id NOT IN : Event_Ids AND Id NOT IN : OpenActivityIdForSearch ' ;
                                
                            }
                            else{
                                searchEventquery = 'Select ' +finalTaskFields+'  from Event where '+taskRangevalue+' AND '+eventfilterwhrClause+' AND Id IN : Activity_Id AND Id NOT IN : Event_Ids AND Id NOT IN : OpenActivityIdForSearch' ;
                                
                            }
                        }
                        if(searchtaskquery != '' && searchtaskquery != null ){
                            searchtaskquery = searchtaskquery +' order by '+HeaderNameSort+' '+ RecordsLimit ;
                            tsk = Database.query(searchtaskquery) ;
                        }
                        if(searchEventquery != '' && searchEventquery != null ){
                            searchEventquery = searchEventquery +' order by '+HeaderNameSort+' '+ RecordsLimit ;
                            evnt = Database.query(searchEventquery) ;
                        }
                        if(tsk != null){
                            SearchResultRecords = SearchResultRecords + tsk.size();
                        }
                        if(evnt != null){
                            SearchResultRecords = SearchResultRecords + evnt.size();
                        }
                        
                        for(Task tk : tsk){
                            taskcommentIds.add(tk.id);
                            if(RAfieldaccess == true && RAfield != null && tk.get('Related_Associations__c') != null){
                                RelatedAssociationIdsSet.addall((String.valueof(tk.get('Related_Associations__c'))).split(','));
                            }
                            // added reccrtaskIds by Shashank
                            if(!uniqueRecords.contains(tk.Id)){
                                lstOfAA.add(new AllActivity(new OpenActivity(),new ActivityHistory(),new Attachment(),tk , null,new Event() ));
                                uniqueRecords.add(tk.Id);              
                            }
                        }   
                        for(Event evt : evnt){
                            EventcommentIds.add(evt.id);
                            if(RAfieldaccess == true && RAfield != null && evt.get('Related_Associations__c') != null){
                                RelatedAssociationIdsSet.addall((String.valueof(evt.get('Related_Associations__c'))).split(','));
                            }
                            // added reccrtaskIds by Shashank
                            if(!uniqueRecords.contains(evt.Id)){
                                lstOfAA.add(new AllActivity(new OpenActivity(),new ActivityHistory(),new Attachment(),new Task() , null,evt ));
                                uniqueRecords.add(evt.Id);              
                            }
                        }
                        if((isonLoad == true) && isShowAll == false && (ExceptionRecordsLimit == null || ExceptionRecordsLimit == '')){
                            if(SearchResultRecords > 200){
                                totalonloadRecords = totalonloadRecords + 200 ;
                            }else{
                                totalonloadRecords = totalonloadRecords + SearchResultRecords ;
                            }
                            
                        }
                        else{
                            totalonloadRecords = totalonloadRecords + SearchResultRecords ;
                        }
                    }
                    
                }   
                /***** Checking for Comments field in StandAlone ORG through SOSL******/
                if(RelatedAssociationIdsSet.size()>0){
                    relatedassociationIdNameMap.putAll(CommonUtility.populateObjectToSobjectMap(RelatedAssociationIdsSet)) ;
                }
                /* ====code for Related Contacts Getting from Task and Event Relation for Task And Event start ============*/
                List<AggregateResult> RelationCountList = new List<AggregateResult>();
                if(Issharedenable == true && (selectedType =='all' || selectedType == 'Task') ){
                    strTskRelQuery = 'SELECT TaskId , COUNT(RelationId) FROM TaskRelation Where isWhat = false AND (TaskId IN : taskcommentIds) GROUP BY TaskId LIMIT 10000';
                    RelationCountList = Database.query(strTskRelQuery);
                    
                    for(AggregateResult ar : RelationCountList){
                        Integer TaskRelatedContactCount = 0;
                        TaskRelatedContactCount = (Integer)ar.get('expr0');
                        TaskRelatedContactCount = TaskRelatedContactCount - 1 ;
                        countTaskRelationVsTaskIdmap.put((Id)ar.get('TaskId'),TaskRelatedContactCount);
                    } 
                    
                }
                //Added by shashank for Type Task Only 
                if(selectedType =='all' || selectedType == 'Event'){
                    strEventRelQuery =  'SELECT EventId , COUNT(RelationId) FROM EventRelation Where '+IsWhatfield+' ( EventId IN : EventcommentIds) GROUP BY EventId ';
                    RelationCountList = new List<AggregateResult>();
                    RelationCountList = Database.query(strEventRelQuery);
                    for(AggregateResult arr : RelationCountList){
                        Integer EventRelatedContactCount = 0;
                        EventRelatedContactCount = (Integer)arr.get('expr0');
                        EventRelatedContactCount = EventRelatedContactCount - 1 ;
                        countTaskRelationVsTaskIdmap.put((Id)arr.get('EventId'),EventRelatedContactCount);
                    }
                    
                }
                /* ====code for Related Contacts Getting from Task and Event Relation for Task And Event start ============*/
            }  
            if((isonLoad == true) && SearchResultRecords > 200){
                IsshowAllbtnvisible = true;
                
            }
            //added by shashank for making sure total records size are same after unique record truncate
            totalonloadRecords   = lstOfAA.size();
            Set<String> attendeeIdSet = new Set<String>();
            for(Eventrelation evtrelation: [select id,relationId,eventId,relation.recordTypeId from eventrelation where isInvitee=true and eventid in : uniqueRecords]){
                attendeeIdSet.add(evtrelation.relationId);
                if(activityVsAttendee.containskey(evtrelation.eventId)){
                    
                    Set<Id> existingIds = activityVsAttendee.get(evtrelation.eventId);
                    existingIds.add(evtrelation.relationId);
                    activityVsAttendee.put(evtrelation.eventId,existingIds);
                }else{
                    activityVsAttendee.put(evtrelation.eventId,new Set<Id>{evtrelation.relationId});
                }
            }
            /***** Checking for Comments field in StandAlone ORG through SOSL******/
            if(attendeeIdSet.size()>0){
                attendeeIdNameMap.putAll(CommonUtility.populateObjectToSobjectMap(attendeeIdSet)) ;
            }
            objActivitywrap = new ActivityWrapper(lstOfAA , relatedassociationIdNameMap,countTaskRelationVsTaskIdmap,IsshowAllbtnvisible,totalonloadRecords,activityVsAttendee,attendeeIdNameMap);            
            
            return  objActivitywrap;
        }
        catch(Exception ex){
            system.debug('Exception::'+ex.getLineNumber()+':'+ex);
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'getOpenActivityRecords():'+ex;
            return null;            
        }
    }
    
    // this method is used to call record detail page in search grid and archived Activity popup for Archive Activity record.   
    @RemoteAction
    global static boolean isArchiveActivity(String ActivityQuery){
        Boolean isArchiveActivity = false ;
        if(ActivityQuery != null && ActivityQuery != ''){
            List<Sobject> activityInfoList = Database.query(ActivityQuery);
            //added activityInfoList null check by shashank
            if(activityInfoList!=null && activityInfoList.size()>0){
                isArchiveActivity = (boolean)activityInfoList[0].get('IsArchived');    
            }
            
            
        }
        
        return isArchiveActivity ;
    }   
    
    //used to get Attachments of related objects of Account or recurrence Activities 
    public static Set<Id> getRecordsID(String currentObjectName ,String CurrentRecId){
        try{
            forrender = false;
            errormsgget = '';
            showerrormsgonpg = '';
            Set<Id> setOfId= new Set<Id>();
            string conquery = 'select id ,(select id ,name from Contacts),(select id ,name from Opportunities),(select id ,Subject from Cases) from ' +currentObjectName+' where Id = : CurrentRecId ';
            List<Account> accRelatedobjlist = Database.query(conquery) ;
            
            if(accRelatedobjlist[0].Contacts != null ){
                for(Contact con : accRelatedobjlist[0].Contacts){
                    setOfId.add(con.id);
                }               
            }
            if(accRelatedobjlist[0].Opportunities != null ){
                for(Opportunity op : accRelatedobjlist[0].Opportunities){
                    setOfId.add(op.id);
                }
            }
            if(accRelatedobjlist[0].Cases != null ){
                for(Case cas : accRelatedobjlist[0].Cases){
                    setOfId.add(cas.id);
                }
            }
            return setOfId;
        }
        catch(Exception ex){
            system.debug('Exception::'+ex.getLineNumber()+':'+ex);
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'getRecordsID():'+ex;
            return null ;
        }
    }
    
    
    
    /*--- Method Used to Show Comments on click popup in page ---*/
    public void getComment(){
        try{
            forrender = false;
            errormsgget = '';
            showerrormsgonpg = '';
            if(activityRecId != '' && activityRecId != null){
                recordType = '';
                if(activityRecId.contains('00T')){
                    objcommtsk = new Task();
                    objcommtsk = [select id ,Description from Task where id =: activityRecId] ;
                    
                    if(objcommtsk.Description != null && String.valueof(objcommtsk.Description).split('--------------------------------------------------------------------------------').size() > 1){
                        objcommtsk.Description = (String.valueof(objcommtsk.Description).split('--------------------------------------------------------------------------------')[1]).trim();
                    }
                    else{
                        
                        if( String.isNotBlank(String.valueof(objcommtsk.Description)) && String.valueof(objcommtsk.Description).endsWith('---------------------------------------') )
                        {  
                            objcommtsk.Description = '';
                        }
                        
                    }
                    recordType = 'Task' ;
                    
                }
                if(activityRecId.contains('00U')){
                    objcommevent = new Event();
                    objcommevent = [select id ,Description from Event where id =: activityRecId] ;
                    if(objcommevent.Description != null && String.valueof(objcommevent.Description).split('--------------------------------------------------------------------------------').size() > 1){
                        objcommevent.Description = (String.valueof(objcommevent.Description).split('--------------------------------------------------------------------------------')[1]).trim();
                    }
                    else{
                        
                        if( String.isNotBlank(String.valueof(objcommevent.Description)) && String.valueof(objcommevent.Description).endsWith('---------------------------------------') )
                        {  
                            objcommevent.Description = '';
                        }
                        
                    }
                    recordType = 'Event';
                    
                }
                
            }
        }
        catch(Exception ex){
            system.debug('Exception::'+ex.getLineNumber()+':'+ex);
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'getComment():'+ex;
            
            
        }
        
    }
    
    /*--- Method Used to Show Related Contacts on click popup in page ---*/  
    public void getRelatedContacts(){
        try{ 
            JSONRelatedcontactMap='';
            forrender = false;
            errormsgget = '';
            showerrormsgonpg = '';
            List<Task>lstOfTask = new List<Task>();
            List<Event>lstOfEvent = new List<Event>();
            contactIdsList = new List<String>();
            finalimagebackgroundmap = new map<String,String>();
            finalimageSRCmap = new map<String,String>();
            finalimageTitlemap = new map<String,String>();
            map<String,String> finalobjectIconImagemap = new map<String,String>();
            String RelationQuery = '';
            if(CurrentActivityRecId != '' && CurrentActivityRecId != null && issharedenable == true){
                String objprefixcode = '003';
                finalobjectIconImagemap.putAll(getobjectIconImagemap());
                if(finalobjectIconImagemap != null){
                    String ImageIcon = finalobjectIconImagemap.get(objprefixcode) ;
                    if(ImageIcon != null && ImageIcon != ''){  
                        finalimageTitlemap.put('ContactLabel',ImageIcon.split('¤')[0]);
                        finalimagebackgroundmap.put('ContactIcon',ImageIcon.split('¤')[1]);
                        finalimageSRCmap.put('ContactIconSRc',ImageIcon.split('¤')[2]);
                    }
                    else{
                        String backgroundcolor = '#747E96';
                        finalimageTitlemap.put('ContactLabel','Contact');
                        finalimagebackgroundmap.put('ContactIcon',backgroundcolor);
                        finalimageSRCmap.put('ContactIconSRc','/img/icon/t4v35/standard/custom_120.png');
                    }     
                    
                }
                if(CurrentActivityRecId.contains('00T')){
                    RelationQuery = 'select id , WhoId ,(SELECT Id, RelationId ,Relation.Name ,TaskId , AccountId , IsWhat FROM TaskRelations where isWhat = false order by Relation.Name) From Task where id = : CurrentActivityRecId LIMIT 1 ALL ROWS ' ;
                    lstOfTask = Database.query(RelationQuery) ;
                    
                    contactIdsList = new List<String>();
                    for(Sobject tr : lstOfTask[0].getSObjects('TaskRelations')){
                        if(tr.get('RelationId') != null && String.valueof(tr.get('RelationId')).startsWith('003') && (String.valueof(tr.get('RelationId')) != PrimaryContactIdStr)){
                            contactIdsList.add(String.valueof(tr.get('RelationId'))); 
                            JSONRelatedcontactMap +=String.valueof(tr.getSObject('Relation').get('Name'))+', ';
                            relatedcontactVSnameMap.put(String.valueof(tr.get('RelationId')) ,String.valueof(tr.getSObject('Relation').get('Name')));
                        }
                    }
                    
                }
                if(CurrentActivityRecId.contains('00U')){
                    RelationQuery = 'select id , WhoId ,(SELECT Id, RelationId ,Relation.Name ,EventId , AccountId FROM EventRelations '+isWhatFieldinEventrelation+' order by Relation.Name) From Event where id = : CurrentActivityRecId Limit 1 ALL ROWS ' ;
                    contactIdsList = new List<String>();
                    lstOfEvent = Database.query(RelationQuery) ;
                    for(Sobject er : lstOfEvent[0].getSObjects('EventRelations')){
                        if(er.get('RelationId') != null && String.valueof(er.get('RelationId')).startsWith('003') && (String.valueof(er.get('RelationId')) != PrimaryContactIdStr)){
                            contactIdsList.add(String.valueof(er.get('RelationId'))); 
                            JSONRelatedcontactMap +=String.valueof(er.getSObject('Relation').get('Name'))+', ';
                            relatedcontactVSnameMap.put(String.valueof(er.get('RelationId')) ,String.valueof(er.getSObject('Relation').get('Name')));
                        }
                    }
                }
                
                JSONRelatedcontactMap = JSONRelatedcontactMap.removeEnd(', ');
                
            }
            
        }
        catch(Exception ex){
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'getRelatedContacts():'+ex;
            
            
        }
        
    }
    
    /*--- Method Used to Show Multiple Associated Records on click popup in page ---*/   
    public void getmultipleAssociations(){
        try{ 
            forrender = false;
            errormsgget = '';
            showerrormsgonpg = ''; 
            JSonRAList = '';
            RelatedAssIdsList = new List<String>();
            RelatedAssNameList = new List<String>();
            finalimagebackgroundmap = new map<String,String>();
            finalimageSRCmap = new map<String,String>();
            finalimageTitlemap = new map<String,String>();
            map<String,String> ObjectImageIconfinalmap = new map<String,String>();
            if(RAidsArray != '' && RAidsArray != null){
                RelatedAssIdsList.addAll(RAidsArray.split(','));
            }
            
            
            if(RAnameArray!= null){
                RelatedAssNameList.addAll(RAnameArray.split('¤'));
            }
            
            if(RelatedAssIdsList.size() > 0){
                ObjectImageIconfinalmap.putAll(getobjectIconImagemap());
                
                for(Integer i = 0 ; i < RelatedAssIdsList.size() ; i++){
                    String objectprefixcode = RelatedAssIdsList[i].substring(0,RelatedAssIdsList[i].length() - 15);
                    if(ObjectImageIconfinalmap != null){
                        String ImageIcon = ObjectImageIconfinalmap.get(objectprefixcode) ;
                        if(ImageIcon != null && ImageIcon != ''){  
                            finalimageTitlemap.put(RelatedAssIdsList[i] ,ImageIcon.split('¤')[0]);
                            finalimagebackgroundmap.put(RelatedAssIdsList[i] ,ImageIcon.split('¤')[1]);
                            finalimageSRCmap.put(RelatedAssIdsList[i] ,ImageIcon.split('¤')[2]);
                        }else{
                            String backgroundcolor = '#747E96';
                            Id recId = Id.valueOf(RelatedAssIdsList[i]);
                            finalimageTitlemap.put(RelatedAssIdsList[i] ,recId.getSObjectType().getDescribe().getLabel());
                            finalimagebackgroundmap.put(RelatedAssIdsList[i] ,backgroundcolor);
                            finalimageSRCmap.put(RelatedAssIdsList[i] ,'/img/icon/t4v35/standard/custom_120.png');
                        }  
                        
                    }
                    JSonRAList += String.valueof(RelatedAssNameList[i])+', ';
                    relatedAssociationIdsVSnameMap.put(RelatedAssIdsList[i],RelatedAssNameList[i]);
                    
                }               
                JSonRAList = JSonRAList.removeEnd(', ');
            }
        }
        catch(Exception ex){
            system.debug('Exception::'+ex.getLineNumber()+':'+ex);
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'getmultipleAssociations():'+ex;
            
            
        }
    }
    
    /*--- Method Used to Show Multiple Associated Records on click popup in page ---*/   
    public void getmultipleAttendees(){
        try{ 
            forrender = false;
            errormsgget = '';
            showerrormsgonpg = ''; 
            JSonAttendeeList = '';
            AttendeeIdsList = new List<String>();
            AttendeeNameList = new List<String>();
            finalimagebackgroundmap = new map<String,String>();
            finalimageSRCmap = new map<String,String>();
            finalimageTitlemap = new map<String,String>();
            map<String,String> ObjectImageIconfinalmap = new map<String,String>();
            if(RAttendeesArray != '' && RAttendeesArray != null){
                AttendeeIdsList.addAll(RAttendeesArray.split(','));
            }
            
            
            if(RAttendeesNames!= null){
                AttendeeNameList.addAll(RAttendeesNames.split('¤'));
            }
            
            if(AttendeeIdsList.size() > 0){
                ObjectImageIconfinalmap.putAll(getobjectIconImagemap());
                
                for(Integer i = 0 ; i < AttendeeIdsList.size() ; i++){
                    String objectprefixcode = AttendeeIdsList[i].substring(0,AttendeeIdsList[i].length() - 15);
                    if(ObjectImageIconfinalmap != null){
                        String ImageIcon = ObjectImageIconfinalmap.get(objectprefixcode) ;
                        if(ImageIcon != null && ImageIcon != ''){  
                            finalimageTitlemap.put(AttendeeIdsList[i] ,ImageIcon.split('¤')[0]);
                            finalimagebackgroundmap.put(AttendeeIdsList[i] ,ImageIcon.split('¤')[1]);
                            finalimageSRCmap.put(AttendeeIdsList[i] ,ImageIcon.split('¤')[2]);
                        }else{
                            String backgroundcolor = '#747E96';
                            Id recId = Id.valueOf(AttendeeIdsList[i]);
                            finalimageTitlemap.put(AttendeeIdsList[i] ,recId.getSObjectType().getDescribe().getLabel());
                            finalimagebackgroundmap.put(AttendeeIdsList[i] ,backgroundcolor);
                            finalimageSRCmap.put(AttendeeIdsList[i] ,'/img/icon/t4v35/standard/custom_120.png');
                        }  
                        
                    }
                    JSonAttendeeList += String.valueof(AttendeeNameList[i])+', ';
                    AttendeeIdsVsnameMap.put(AttendeeIdsList[i],AttendeeNameList[i]);
                    
                }               
                JSonAttendeeList = JSonAttendeeList.removeEnd(', ');
            }
        }
        catch(Exception ex){
            system.debug('Exception::'+ex.getLineNumber()+':'+ex);
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'getmultipleAttendees():'+ex;
            
            
        }
    }
    
    public map<String,String> getobjectIconImagemap(){
        try{
            
            forrender = false;
            errormsgget = '';
            showerrormsgonpg = '';
            map<String,String> ImagecolorVSsrcMap = new map<String,String>();
            List<String> objectprefixlist = new List<String>();
            List<String> objectImageSRClist = new List<String>();
            if(ObjPrefixArray != '' && ObjPrefixArray != null){
                objectprefixlist.addAll(ObjPrefixArray.split('¤¤¤'));
                objectImageSRClist.addAll(ObjIconcolorSrcArray.split('¤¤¤'));
            }
            
            if(objectprefixlist.size() > 0 && objectImageSRClist.size() > 0){
                for(Integer j = 0 ; j < objectprefixlist.size() ; j++ ){
                    ImagecolorVSsrcMap.put(objectprefixlist[j],objectImageSRClist[j]);
                }
            }
            return ImagecolorVSsrcMap ; 
        }
        catch(Exception ex){
            system.debug('Exception::'+ex.getLineNumber()+':'+ex);
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'getobjectIconImagemap():'+ex;
            return null;
        }    
    }
    
    public void UIbrandingthemeActive(){
        
        try{
            forrender = false;
            errormsgget = '';
            showerrormsgonpg = '';  
            //Domain url of current organization
            String domainUrl = URL.getSalesforceBaseUrl().toExternalForm();
            //Get session Id to make API call from VF page
            String sessionId = CommonUtility.getSessionIdFromVFPage(Page.sessionIdPage); 
            String UithemeEndpointurl = '/services/data/v42.0/ui-api/themes/active' ;
            Http http;
            HttpRequest req;
            HTTPResponse resp;
            req = new HttpRequest();
            //Set end point for the http request using domain usl and compact layout url
            req.setEndpoint(domainUrl+UithemeEndpointurl);
            req.setMethod('GET');
            String autho ='Bearer '+ sessionId;
            req.setHeader('Authorization', autho);
            http = new Http();
            resp = http.send(req);
            String response_body = resp.getbody() ;
            Uithemewrapper objthemewrap = new Uithemewrapper();
            objthemewrap = (Uithemewrapper)JSON.deserialize(response_body,Uithemewrapper.class);
            Uithemecolor = objthemewrap.pageColor ;
            cls_defaultPageBanner objpagebanner = new cls_defaultPageBanner();
            objpagebanner = objthemewrap.defaultPageBanner;
            UithemeURL = objpagebanner.fullSizeUrl ;
            
        }
        catch(Exception ex){
            system.debug('Exception::'+ex.getLineNumber()+':'+ex);
            forrender = true;
            errormsgget = ex.getMessage();
            showerrormsgonpg = 'UIbrandingthemeActive():'+ex;
        }  
    }
    
    public static InternalWrapper getProcessingData(String objectName, Set<String> activityFields, String searchText, 
                                                    Set<String> multiPicklistFields, Set<String> searchFields, Set<String> numberFields) {
                                                        
                                                        Map<String, Schema.SObjectField> objectFields = Schema.getGlobalDescribe().get(objectName).getDescribe().fields.getMap();
                                                        InternalWrapper wrapper = new InternalWrapper();
                                                        wrapper.finalFields = '';
                                                        wrapper.filters = '';
                                                        
                                                        for (Schema.SObjectField objectField : objectFields.values()) {
                                                            String fieldApiName; 
                                                            Boolean checknumfield = false;
                                                            
                                                            if (objectField.getDescribe().getType() == Schema.DisplayType.INTEGER 
                                                                || objectField.getDescribe().getType() == Schema.DisplayType.CURRENCY 
                                                                || objectField.getDescribe().getType() == Schema.DisplayType.PERCENT 
                                                                || objectField.getDescribe().getType() == Schema.DisplayType.DOUBLE
                                                                || objectField.getDescribe().getType() == Schema.DisplayType.MULTIPICKLIST) {
                                                                    
                                                                    fieldApiName = String.valueof(objectField);
                                                                } else {
                                                                    fieldApiName = String.valueof(objectField);
                                                                    
                                                                    if (fieldApiName == 'WhatId') {
                                                                        fieldApiName = fieldApiName.replace('WhatId','What.Name');
                                                                    } else if (fieldApiName == 'WhoId') {
                                                                        fieldApiName = fieldApiName.replace('WhoId','Who.Name');
                                                                    } else if (fieldApiName == 'OwnerId') {
                                                                        fieldApiName = fieldApiName.replace('OwnerId','Owner.Name');
                                                                    } else if (fieldApiName == 'CreatedById') {
                                                                        fieldApiName = fieldApiName.replace('CreatedById','CreatedBy.Name');
                                                                    } else if (fieldApiName == 'LastModifiedById') {
                                                                        fieldApiName = fieldApiName.replace('LastModifiedById','LastModifiedBy.Name');
                                                                    } else if (fieldApiName == 'AccountId') {
                                                                        fieldApiName = fieldApiName.replace('AccountId','Account.Name');
                                                                    }
                                                                    
                                                                    if (objectField.getDescribe().getType() == Schema.DisplayType.REFERENCE
                                                                        && fieldApiName.endsWith('__c')) {
                                                                            
                                                                            fieldApiName = fieldApiName.substring(0,fieldApiName.length() - 1);
                                                                            fieldApiName = fieldApiName + 'r.Name';
                                                                        }
                                                                }
                                                            
                                                            if (activityFields.contains('ActivitySubtype')) { //bug no:00028155 AA 2.5 fixed by Jonson
                                                                wrapper.activityTypeField = objectName == 'Task' ? 'TaskSubtype' : 'EventSubtype';
                                                            } else if (activityFields.contains('ActivityType')) {
                                                                wrapper.activityTypeField = 'Type';
                                                            }
                                                            if (activityFields.contains(fieldApiName) ) {
                                                                wrapper.finalFields += fieldApiName + ',';
                                                                
                                                                if (searchText != null && searchText != '') {
                                                                    if (multiPicklistFields.contains(fieldApiName)) {
                                                                        wrapper.filters += ' '+fieldApiName+' INCLUDES ('+'\''+searchText+'\''+') OR ';
                                                                    } else if (numberFields.contains(fieldApiName) && checknumfield == true) {
                                                                        try {
                                                                            Integer num = Integer.valueof(searchText);
                                                                            wrapper.filters += ''+fieldApiName+' IN ('+num+') OR ';
                                                                        }
                                                                        catch (Exception ex) { 
                                                                            system.debug('Exception : '+ex);
                                                                        }
                                                                    } else {
                                                                        if (searchFields.contains(fieldApiName)) {
                                                                            wrapper.filters += ''+fieldApiName+' Like \'%'+searchText+'%\' OR ';
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                        if (wrapper.filters.endsWith('OR ')) {
                                                            wrapper.filters = wrapper.filters.substring(0,wrapper.filters.length() - 3);
                                                            wrapper.filters = '('+wrapper.filters+')';
                                                        }
                                                        
                                                        return wrapper;
                                                    }
    
    /********* wrapper used to bind AllActivity wrapper along with Related contacts , Related Association and comment maps ***********/
    global class  ActivityWrapper{
        List<AllActivity> allactivitylist ;
        Map<Id,Set<Id>> activityVsAttendee;
        map<Id,Sobject> relatedassociationnamemap ;
        map<Id,Sobject> attendeeDetails;
        map<Id,Integer>reltedcontactsmap ;
        boolean IsshowAllVisible ;
        Integer totalOnloadRecordsToshow ;
        global ActivityWrapper(List<AllActivity> allactvtylist , map<Id,Sobject> relatedassnamemap ,map<Id,Integer>reltedconmap , boolean showAllVisible,Integer onloadrecordsnum,Map<Id,Set<Id>> activityVsAttendee,Map<id,sobject>attendeeDetails){
            this.allactivitylist = allactvtylist;
            this.relatedassociationnamemap = relatedassnamemap;
            this.reltedcontactsmap = reltedconmap;
            this.IsshowAllVisible = showAllVisible ;
            this.totalOnloadRecordsToshow = onloadrecordsnum ;
            this.activityVsAttendee = activityVsAttendee;
            this.attendeeDetails = attendeeDetails;
        }
        
    }
    
    /********* wrapper used to bind Activities attachments and all task ***********/ 
    global class AllActivity{
        global OpenActivity oa;
        global ActivityHistory ah;
        global Attachment attch ;
        global Task objtsk ;
        global Event event;
        global String objname ;
        
        global AllActivity(OpenActivity oaa, ActivityHistory ahh ,Attachment att,Task tt ,String str ,Event evt){
            system.debug('ahh -- > '+ahh.Id +' -- tt -- > '+tt.id+' --oaa --> '+oaa.id+' -- evt -->'+evt.id);
            this.oa = oaa;
            this.ah= ahh;
            this.attch = att;
            this.objtsk = tt;
            this.objname = str;
            this.event = evt;
            
        }
    }
    
    global class Uithemewrapper{
        global cls_defaultPageBanner defaultPageBanner;
        public String pageColor;
    }
    global class cls_defaultPageBanner {
        global String fullSizeUrl;
    }
    
    private class InternalWrapper {
        String finalFields;
        String filters;
        String activityTypeField;
    } 
}