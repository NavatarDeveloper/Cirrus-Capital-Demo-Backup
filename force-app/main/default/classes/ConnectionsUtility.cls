/*
@created by : Shashank Singla
@created on : 25-04-2020
@Used by : ConnectionsController.apxc
@purpose: To fetch metadata of various entities.
@Change Date:   20210517 Change Without sharing to with sharing. 
*/

public with sharing class ConnectionsUtility {
    public static Map<String, Schema.SObjectType> globalSchema = new Map<String, Schema.SObjectType>();
    public static List<Schema.DescribeTabSetResult> tabSetDesc = new  List<Schema.DescribeTabSetResult>();
    
    //Creates metadata wrapper for fields being used in the query & the response wrapper data
    public static connectionResponseWrapper.responseWrapper fetchObjectSchema(string objectQuery){
        connectionResponseWrapper.responseWrapper  schemaResult  = new connectionResponseWrapper.responseWrapper();
        schemaResult.sobjectName =  objectQuery.toLowerCase().substringAfter('from').trim().split(' ')[0].trim();
        Schema.SobjectType  relateObjectType = globalSchema.get(schemaResult.sobjectName);
        Schema.DescribeSObjectResult relatedObjSchema = relateObjectType.getDescribe();
        schemaResult.sobjectName = relatedObjSchema.getName().toLowerCase();
        List<string> fields = objectQuery.toLowerCase().substringBetween('select','from').replaceAll(' ','').trim().split(',');
        for(string field : fields)
        {
            if(field.indexOf('(')>-1){
                field= field.substringBetween('(',')');
            }
            field = field.trim();
            setSObjectField(relatedObjSchema,field,schemaResult.fStruct,'');
        }
        if(schemaResult.fstruct.size()>0){
            schemaResult.parentObjName = schemaResult.fstruct[0].parentObjName;
            schemaResult.objectIcon = getIconName(schemaResult.fstruct[0].parentObjName);
        }
        return schemaResult;
    }
    /*getIconName This method will return the icon of any object if it has a tab created otherwise default icon will be returned
    * @params: sobjectName : Name of the Object whose icon to be retrieved
    * @Default Icon: action:freeze_user
    */
    private static string getIconName(string sobjectName)
    {
        String u;
        List<Schema.DescribeTabResult> tabDesc = new List<Schema.DescribeTabResult>();
        List<Schema.DescribeIconResult> iconDesc = new List<Schema.DescribeIconResult>();
        for(Schema.DescribeTabSetResult tsr : tabSetDesc) {
            tabDesc.addAll(tsr.getTabs());
        }
        
        for(Schema.DescribeTabResult tr : tabDesc) {
            if( sobjectName == tr.getsobjectName() ) {
                if( tr.isCustom() == true ) {
                    iconDesc.addAll(tr.getIcons());
                } else {
                    u = 'standard:' + sobjectName.toLowerCase();
                }
            }
        }
        for (Schema.DescribeIconResult ir : iconDesc) {
            if (ir.getContentType() == 'image/svg+xml'){
                u = 'custom:' + ir.getUrl().substringBetween('custom/','.svg').substringBefore('_');
                break;
            }
        }
        return u!=null?u:'standard:contact';
    }
    /*Internal Method specifically used to replace parent Id Filter Field with its Value from current page Record
    *@params => query -> Select id,name from Contact where  Accountid='<<AccountId>>'
    * the value inside <<>> should be exact api name for this to work
    =>objectname -> current page Object Name
    =>recordid -> current page Object's Record Id
    Ex.--> Contact AccountId filter then Get the Accountid Value from contact.
    returns --> Select id,name from Contact where  Accountid='0017F0000XXXXXX'
    */
    public static string getRelatedfieldValue(string query,string objectname,String recordid){
        string relatedfieldname = query.substringbetween('<<','>>');
        List<sObject> sobjList = database.query('SELECT '+relatedfieldname+' FROM '+ objectname +' WHERE Id=:recordid');
        list<string> fieldApis = relatedfieldname.trim().split('\\.');
        String fieldValue='';
        if(sobjList!=null && sobjList.size()>0){
            switch on fieldApis.size() {
                when 1 {
                    fieldValue = (String) sobjList[0].get(fieldApis[0]);
                }
                when 2 {
                    fieldValue = (String) sobjList[0].getSobject(fieldApis[0]).get(fieldApis[1]);
                }
                when 3 {
                    fieldValue = (String) sobjList[0].getSobject(fieldApis[0]).getSobject(fieldApis[0]).get(fieldApis[1]);
                }
                when else {
                }
            }
        }
        query = query.replaceAll('(?i)'+'<<'+relatedfieldname.trim()+'>>',fieldValue==null?'00':fieldValue);
        return query;
    }
    //The field we mention to query needs to be passed with labels to UI so this method will fetch the field Label w.r.t your current Object
    private static void setSObjectField(Schema.DescribeSObjectResult testObj, string field,List<connectionResponseWrapper.FieldStructure> fstruct,string resultApi)
    {
        if(field.indexOf('.') == -1){
            schema.sObjectField  fieldSchema =  testObj.fields.getMap().get(field);
            resultApi+=String.valueOf(fieldSchema);
            Schema.DescribeFieldResult fieldSchemaResult = fieldSchema!=null?fieldSchema.getDescribe():null;
            if(fieldSchemaResult!=null && fieldSchemaResult.isAccessible()){
                string Label =fieldSchema!=null?fieldSchemaresult.getLabel():null;
                if(Label !=null){
                    string fieldtype = string.valueOf(fieldSchemaresult.getType());
                    string parentobjectName = testObj.getName();
                    if(fieldtype == 'REFERENCE'){
                        parentobjectName =  fieldSchemaResult.getReferenceTo()[0].getDescribe().getName();
                    }
                    fstruct.add(new connectionResponseWrapper.FieldStructure(Label,resultApi,fieldtype,testObj.getName(),parentobjectName));
                }
            }
            
        }
        else{
            string newObjName = '';
            integer literal=0;
            string fieldApiName=field.substringBefore('.');
            if(fieldApiName.contains('__r')){
                fieldApiName = field.substringBefore('r.')+'c';
                literal=1;
            }else{
                fieldApiName+='id';
                literal=2;
            }
            schema.sObjectField  fieldSchema = testObj.fields.getMap().get(fieldApiName);
            if(fieldSchema!=null){
                newObjName= fieldSchema.getDescribe().getReferenceTo()[0].getDescribe().getName();
                string newapi = String.valueOf(fieldSchema);
                newapi = newapi.substring(0,newapi.length()-literal);
                resultApi +=  field.substringBefore('.').replaceAll('(?i)'+newapi.toLowerCase(),newapi)+'.';
                setSObjectField (globalSchema.get(newObjName).getDescribe(),field.substringAfter('.'),fstruct,resultApi);
            }
        }
    }
    /*Returns the specified ID field value from the sObject type input
     *Sample Input :- sobj : BD_BDActivity_Workaround__c:{Contact__c=0030m00000aEKB9AAO, Id=a3l0m000000EuS4AAK}
     *                idField : contact__c
     *Sample Output :- idFieldval : 0030m00000aEKB9AAO
    */
    public  static Id getIdFieldValue (sobject sobj,String idField){
        Id idFieldval;
        if(idField.contains('.')){
            switch on idField.trim().split('\\.').size() {
                when 1 {
                    idFieldval = (Id)sobj.get(idField);
                }
                when 2 {
                    idFieldval = (Id)sobj.getSobject(idField.split('\\.')[0]).get(idField.split('\\.')[1]);
                }
                when 3 {
                    idFieldval = (Id)sobj.getSobject(idField.split('\\.')[0]).getSobject(idField.split('\\.')[1]).get(idField.split('\\.')[2]);
                }
                when else {		  // default block, optional
                    throw new AuraHandledException('More than 3 Level Parent Field References are not allowed ');
                }
            }
            
        }else{
            idFieldval = (Id)sobj.get(idField);
        }
        return idFieldval;
    }
}