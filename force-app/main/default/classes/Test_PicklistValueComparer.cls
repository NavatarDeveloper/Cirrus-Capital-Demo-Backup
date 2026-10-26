/*********************************************************************************
** @Module Name : ActivityAssociationLightning
** @Description : Test class for PicklistValueComparer Controller
** @Organization : Navatar Group
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author                  
** 1.0     2018-07-30             Rohit Bisht  
*********************************************************************************/
@isTest 
public class Test_PicklistValueComparer {
	@isTest 
    static void method1() {
        list<integer> lstInt = new list<integer>{1,2,3};
        PicklistValueComparer obj = new PicklistValueComparer();
        obj.LoadCharCodes();
        obj.prepareValidIndexes('gAAA',lstInt);
    }
}