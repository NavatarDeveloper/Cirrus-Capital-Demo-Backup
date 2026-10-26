/*
@Created by : Shashank Singla
@Created on : 25-04-2020
@Used by : ConnectionsController.apxc
@Purpose: Contains wrapper structures being used for data transmission.
*/

public with sharing class connectionResponseWrapper{    
    
    public class responseClass{
        @auraEnabled
        public string serverStatus='success';
        @auraEnabled
        public list<responseWrapper> dataWrapper;
        @auraEnabled
        public string touchpointsData;
        @auraEnabled
        public integer recordsCount;
        @auraEnabled
        public List<String> recordIdSet;
        @auraEnabled
        public list<Sobject> resultData;
        
    }
    public class responseWrapper{
        @auraEnabled
        public string objectIcon='';
        @auraEnabled
        public List<FieldStructure> fStruct= new List<FieldStructure>();
        @auraEnabled
        public String sobjectName;
        @auraEnabled
        public String parentObjName;
        @auraEnabled
        public String parentField;
        
    }
    public class FieldStructure{
        @auraEnabled
        public string label;
        @auraEnabled
        public string apiName;
        @auraEnabled
        public string fieldType;
        @auraEnabled
        public string objName;
        @auraEnabled
        public string parentObjName;
        public FieldStructure(string label,string apiName,string fieldType,string objName,string parentObjName){
            this.label = label;
            this.apiName = apiName;
            this.fieldType = fieldType;
            this.objName = objName;
            this.parentObjName = parentObjName;
        }
    }  
    /******************* Request parameters Wrapper Classes ****************************/
    public class configuration{
        @auraEnabled
        public String mainQuery{get;set;}
        @auraEnabled
        public String firstField{get;set;}
        @auraEnabled
        public String imageField{get;set;}
        @auraEnabled
        public String highlightField{get;set;}
        @auraEnabled
        public String highlight_Color_Criteria{get;set;}
        @auraEnabled
        public String popupTitle{get;set;}
        @auraEnabled
        public String additional_Links{get;set;}
        @auraEnabled
        public String filter{get;set;}
        @auraEnabled
        public String sortBy{get;set;}
    } 
    public class touchpointWrapper{
        @auraEnabled
        public  string map1String='';
        @auraEnabled
        public  string map2String='';
        @auraEnabled
        public  string touchpointDataString='';
        @auraEnabled 
        public string status = '';
    }
}