/*********************************************************************************
** @Module Name : ActivityAssociationLightning
** @Description : This is class used for picklist component to get dependent picklist values
** @Organization : Navatar Group
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author                  
** 1.0      2018-05-10             	Rohit Bisht   
*********************************************************************************/
public class DependentPicklistHelper{    
    
    /*****************************************************************************************************
    * @Name         :   getDependentOptionsImpl
    * @Description  :   Method to get map of controlling field value VS Dependent field values.
    * @Parameter    :   objApiName - API Name of the Object.
    * 					contrfieldApiName - Controlling Field API Name.
    *					depfieldApiName - Dependent Field API Name.
    *****************************************************************************************************/
    public static Map<String,List<String>> getDependentOptionsImpl(string objApiName , string contrfieldApiName , string depfieldApiName, list<String> dependentFieldValues, list<String> cntrlngFieldValues){
        String objectName = objApiName.toLowerCase();
        String controllingField = contrfieldApiName.toLowerCase();
        String dependentField = depfieldApiName.toLowerCase();
        
        Map<String,List<String>> objResults = new Map<String,List<String>>();
        try{
            Schema.SObjectType objType = Schema.getGlobalDescribe().get(objectName);
            if (objType==null){
                return objResults;
            }
            PicklistValueComparer bitSetObj = new PicklistValueComparer();
            Map<String, Schema.SObjectField> objFieldMap = objType.getDescribe().fields.getMap();
            //Check if picklist values exist
            if (!objFieldMap.containsKey(controllingField) || !objFieldMap.containsKey(dependentField)){
                return objResults;     
            }
            
            List<Schema.PicklistEntry> contrEntries = objFieldMap.get(controllingField).getDescribe().getPicklistValues();
            List<Schema.PicklistEntry> depEntries = objFieldMap.get(dependentField).getDescribe().getPicklistValues();
            objFieldMap = null;
            List<Integer> controllingIndexes = new List<Integer>();
            for(Integer contrIndex=0; contrIndex<contrEntries.size(); contrIndex++){            
                Schema.PicklistEntry ctrlentry = contrEntries[contrIndex];
                if(cntrlngFieldValues != null){
                    for(String str : cntrlngFieldValues){
                        if(ctrlentry.getLabel() == str){
                            String label = ctrlentry.getLabel() +'¤¤'+contrfieldApiName+'¤'+depfieldApiName;
                            objResults.put(label,new List<String>());
                            controllingIndexes.add(contrIndex);
                        }
                    }
                }
                
            }
            
            List<Schema.PicklistEntry> objEntries = new List<Schema.PicklistEntry>();
            List<CommonUtility.PicklistEntryWrapper> objJsonEntries = new List<CommonUtility.PicklistEntryWrapper>();
            for(Integer dependentIndex=0; dependentIndex<depEntries.size(); dependentIndex++){
                Schema.PicklistEntry depentry = depEntries[dependentIndex];
                for(String str1 : dependentFieldValues){
                    if(depentry.getLabel() == str1){
                        objEntries.add(depentry);
                    }
                }                
            }  
            objJsonEntries = (List<CommonUtility.PicklistEntryWrapper>)JSON.deserialize(JSON.serialize(objEntries), List<CommonUtility.PicklistEntryWrapper>.class);
            List<Integer> indexes;
            
            for (CommonUtility.PicklistEntryWrapper objJson : objJsonEntries){
                if (objJson.validFor==null || objJson.validFor==''){
                    continue;
                }
                indexes = bitSetObj.prepareValidIndexes(objJson.validFor,controllingIndexes);
                for (Integer idx : indexes){                
                    String contrLabel = contrEntries[idx].getLabel();
                    objResults.get(contrLabel+'¤¤'+contrfieldApiName+'¤'+depfieldApiName).add(objJson.label);
                }
            }
            objEntries = null;
            objJsonEntries = null;
            return objResults;
        }
        catch(Exception ex){
            throw new AuraHandledException(ex.getMessage());
        }
    }
    
}