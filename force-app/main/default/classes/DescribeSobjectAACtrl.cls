/*********************************************************************************
** Project: ActivityAssociation Version 2.0
** Module Name : Advance Filter
** Description : provide All field Validations for Advance filter
** Developer:   Swati sharma 
** Call From:  picklistpopup_AA vf page  
** Last Modified  : Swati sharma (10 april 2018 )   
*********************************************************************************/

public with sharing class DescribeSobjectAACtrl
{
    public String NameSpacePrefix {get;set;} 
    public set<string> lookupvalue{get;set;}
    public list<sObject> datalist{get;set;}
    Map<String, Schema.SObjectField> M;
    public List<SObjectField> ObjField{get;set;}
    public List<SelectOption> fieldsvalues{get;set;}
    public string pagename{get;set;}
    public string datatype_f{get;set;}
    public string pickval{get;set;}
    public string pickval_new{get;set;}
    public string objectname{get;set;}
    public string queryObjectstr{get;set;}
    public string secondnameobject{get;set;}
    public boolean isReferenceField{get;set;}
    public string inputValue{get;set;}
    public string strQryobjName{get;set;}
    public string strQryobjAPIName{get;set;} 
    
    public DescribeSobjectAACtrl()
    {
        try{
            
        NameSpacePrefix = AdvanceFilterAACtrl.strNameSpacePrefix;
        
        isReferenceField = false;        
        strQryobjName =''; strQryobjAPIName='';inputValue = '';             
        objectname = ApexPages.currentPage().getParameters().get('Akobjectt');
        if(objectname=='Activity')
        {
            secondnameobject='ActivityHistory';
        }  
        else
        {
            secondnameobject=null;
        }
    
        pickval = ApexPages.currentPage().getParameters().get('pickval');       
        datatype_f = ApexPages.currentPage().getParameters().get('datatype_f');
        
        if(secondnameobject=='' || secondnameobject ==null)
        {
            ApexPages.addMessage(new ApexPages.Message(ApexPages.Severity.ERROR, 'Object name is blank.'));
        }
        else  if(pickval=='' || pickval==null)
        {
            ApexPages.addMessage(new ApexPages.Message(ApexPages.Severity.ERROR, 'Picklist name is blank'));
        }
        else
        {
            lookupvalue = new set<string>();             
            M = new Map<String, Schema.SObjectField>();
            ObjField = new List<SObjectField>();
            fieldsvalues = new List<SelectOption>();
            pagename = ApexPages.currentPage().getParameters().get('page');     
            queryObjectstr = secondnameobject;
            
            
            if(queryObjectstr == 'ActivityHistory')
            {
                M = Schema.SObjectType.ActivityHistory.fields.getMap();
        
            }
           
            Schema.SObjectField f21 = M.get('Name');

            ObjField = M.values();
        
            for(integer j = 0 ; j < ObjField.size() ; j++)
            {   
                String str = String.Valueof(ObjField[j]);
        
                if(str==pickval)
                {
                    pickval_new=str;
                }
                fieldsvalues.add(new SelectOption(str,str));  
            }          
            string picklistvalue2 = pickval_new;
        
            if(picklistvalue2 != null)
            {
               Schema.SObjectField f = M.get(picklistvalue2);
        
               if(String.Valueof(f.getDescribe().getType()) == 'BOOLEAN' || String.Valueof(f.getDescribe().getType()) == 'PICKLIST' || String.Valueof(f.getDescribe().getType()) == 'REFERENCE' || String.Valueof(f.getDescribe().getType()) == 'MULTIPICKLIST')
               {
                   if (String.Valueof(f.getDescribe().getType()) == 'PICKLIST')
                   {
                      lookupvalue = new set<string>();
                      List<Schema.PicklistEntry> ple = f.getDescribe().getPicklistValues();
                      for(Schema.PicklistEntry p : ple)
                      lookupvalue.add(p.value);   
                      datatype_f= 'PICKLIST'  ;     
                  }

                  else if(String.Valueof(f.getDescribe().getType()) == 'MULTIPICKLIST')
                  {
                      lookupvalue = new set<string>();
                      List<Schema.PicklistEntry> ple = f.getDescribe().getPicklistValues();
                      for(Schema.PicklistEntry p : ple)
                      lookupvalue.add(p.value);   
                      datatype_f= 'MULTIPICKLIST'  ;  
                  }
                  else if(String.Valueof(f.getDescribe().getType()) == 'BOOLEAN')
                  {
                       lookupvalue = new set<string>();
                       lookupvalue.add('True');
                       lookupvalue.add('False');
                       datatype_f=  'BOOLEAN'   ;     
                  }
                  else if(String.Valueof(f.getDescribe().getType()) == 'REFERENCE')
                  {
                    isReferenceField = true;
                    lookupvalue = new set<string>();
                    list<Schema.SObjectType> queryObject = f.getDescribe().getReferenceTo();                    
                    list<sObject> datalist = new list<sObject>();
                    if(picklistvalue2 != 'RecordTypeId'){
                         if(pickval.toLowerCase() == 'ownerid' || pickval.toLowerCase() == 'createdbyid' || pickval.toLowerCase() == 'lastmodifiedbyid'){
                            datalist =  Database.query('select id,name from user limit 1000'); 
                            strQryobjAPIName= 'user';
                         }                           
                         else{
                            strQryobjAPIName= string.valueOf(queryObject[0]);
                            datalist =  Database.query('select id,name from '+queryObject[0]+' limit 1000');  
                         }                       
                         strQryobjName = Schema.describeSObjects(new List<String>{strQryobjAPIName})[0].getLabel();                         
                    }else if(queryObjectstr.toLowerCase().endsWith('__c'))
                    {
                        isReferenceField = false;                      
                        string mainquery='select id,name from RecordType where SobjectType=\''+NameSpacePrefix+''+queryObjectstr+'\' limit 1000';
                        datalist =  Database.query(mainquery);  
                    }
                    else
                    {
                        isReferenceField = false;      
                        string mainquery='select id,name from RecordType where SobjectType=\''+queryObjectstr+'\' limit 1000';
                        datalist =  Database.query(mainquery);  
                    }               
                    if(datalist.size()>0)
                    {
                       for (sObject d : datalist)
                       {
                         lookupvalue.add((String)d.get('Name'));
                       }
                    }
                    datatype_f='REFERENCE' ;   
                  }
                  else
                 {
                   ApexPages.addMessage(new ApexPages.Message(ApexPages.Severity.ERROR, 'Invalid Field')); 
                 }

               }             
            } 
            else if(queryObjectstr == 'Contact' && pickval=='IsEmailBounced')
            {
               lookupvalue = new set<string>();
               lookupvalue.add('True');
               lookupvalue.add('False');
               datatype_f=  'BOOLEAN'   ;     
            }
        }
        
        }catch(exception e)
        {
            system.debug('catch======='+e.getLineNumber());
        }
    }

    

    public void SearchItem(){
        try{
       
            list<sObject> datalist = new list<sObject>(); 
            lookupvalue = new set<string>();               
            if(inputValue !='' && inputValue!=null)             
                datalist =  Database.query('select id,name from '+strQryobjAPIName+' where name like \'%'+string.escapeSingleQuotes(inputValue)+'%\' order by name asc limit 1000');
            else
                datalist =  Database.query('select id,name from '+strQryobjAPIName+' order by name asc limit 1000');
          
            for (sObject d : datalist){
                lookupvalue.add((String)d.get('Name'));
            }            
        }
        catch(Exception e){
        }
    }
}