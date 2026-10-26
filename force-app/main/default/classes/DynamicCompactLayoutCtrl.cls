/*********************************************************************************
** Project: ActivityAssociation Version 2.0
** Start: 25-April-2018
** Module Name : CompactLayout for TimeLine
** Organization : Navatar Group
** Call From : CompactLayoutComponent for TimeLine
** Revision History:-
**  Date        Author        WO#   Description of Action
    27/04/2018   Swati Sharma       To Deserialize JSON of Compact layout and return map of All available fields for compact layout of Task ,Event and EmailMessage Objects  to CompactLayoutComponentHelper. 
*********************************************************************************/

public class DynamicCompactLayoutCtrl {
    // method used to return map of compact layout fields with Apiname as key along with Label and datatype as value for corresponding Task ,Event  and Email mesage object.
    @AuraEnabled
   public static map<String,String> getCompactlayout(map<String,string> mapobjectToCompactlayout ,String timelineObjectType , String recordTypeId){
       try{   
       
            CompoundLayoutWrapper objwrap ;
            string response_body='';
            String statusMessage = '';
            Integer countCreatedDate = 0;
            Integer countmodifiedDate = 0 ;
            map<String,String> finalmap = new map<String,String>();
            List<cls_fieldItems> fieldItemsList =  new List<cls_fieldItems>();

            if(mapobjectToCompactlayout.containsKey(timelineObjectType+'¤'+recordTypeId)){
                response_body = mapobjectToCompactlayout.get(timelineObjectType+'¤'+recordTypeId);
            }
            objwrap = new CompoundLayoutWrapper();
            if(response_body != null && response_body != ''){
                objwrap = (CompoundLayoutWrapper)JSON.deserialize(response_body,CompoundLayoutWrapper.class);
                fieldItemsList = objwrap.fieldItems ;
                for(cls_fieldItems fld : fieldItemsList){
                    String labelvar = '' ;
                           labelvar = fld.label ;
                           String Lastacessfield = ''; //used to skip date from createdById or LastModifiedById
                     for(cls_layoutComponents cl : fld.layoutComponents){
                            cls_details objdetails = new cls_details();
                            objdetails = cl.details ;
                            if(objdetails != null ){  
                                String fieldApiname = '';
                                       fieldApiname = objdetails.name +'¤¤'+ objdetails.type ;
                                 if(objdetails.name == 'BccAddress' || objdetails.name == 'CcAddress'){
                                     objdetails.type = 'email';
                                 }
                                 if((((!(Lastacessfield == 'CreatedById' && objdetails.name == 'CreatedDate')) && (!(Lastacessfield == 'LastModifiedById' && objdetails.name == 'LastModifiedDate'))) && timelineObjectType == 'EmailMessage')|| (objdetails.name != 'CreatedDate' && objdetails.name != 'LastModifiedDate') ){
                                    finalmap.put(fieldApiname,labelvar);
                                    Lastacessfield = objdetails.name ;
                                 }
                            }  
                        }
                   
                }
                   System.debug('___35finalmap___'+finalmap);
                   return  finalmap ; 
            }
            return null ;
       }
       catch(Exception ex){
           system.debug('ex.getMessage()'+ex.getMessage()+'ex.stacktrace'+ex.getStackTraceString());
           throw new AuraHandledException(ex.getMessage());
          
       }
   }
    // Bug - 00028157 AAv3.0 by Aditya 
    // method to return display density type
    @AuraEnabled
    public Static String getDisplayDensity(){
        string strDisplayType='';
        try{
            String actionResponse = CommonUtility.getDescribeResponse('/services/data/v50.0/ui-api/themes/active');
            if(actionResponse <> null && actionResponse <> ''){
                Map<String, Object> resMap = (Map<String, Object>)JSON.deserializeUntyped(actionResponse);
                strDisplayType =(String)resMap.get('density');
            }
        }
        catch(Exception e){
            system.debug(e.getMessage());
        }
        return strDisplayType;
    }
     
   // Wrapper used to collect Compact Layout fields from respective Task ,Eveny and Email message Objects
   public class CompoundLayoutWrapper{
        public cls_fieldItems[] fieldItems;
   }
    
   class cls_fieldItems {
        public String label;    //used to get field Label
        public cls_layoutComponents[] layoutComponents;
   }
   class cls_layoutComponents {
        public cls_details details;
   }
   class cls_details {
        public String name; //used to get field Api name
        public String type;  //used to get field Datatype
   }    

}