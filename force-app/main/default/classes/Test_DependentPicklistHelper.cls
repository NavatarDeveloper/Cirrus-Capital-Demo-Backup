/*********************************************************************************
** @Module Name : ActivityAssociationLightning
** @Description : Test class for DependentPicklistHelper Controller
** @Organization : Navatar Group
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author                  
** 1.0     2018-07-30             Rohit Bisht  
*********************************************************************************/
@isTest 
public class Test_DependentPicklistHelper {
	@isTest 
    static void method1() {
        list<string> ctrnVals = new list<string>();
        ctrnVals.add('Not Started');
        ctrnVals.add('In Progress');
        ctrnVals.add('Completed');
        list<string> depVals = new list<string>();
        depVals.add('High');
        depVals.add('Normal');
        depVals.add('Low');
        Test.startTest();
        DependentPicklistHelper.getDependentOptionsImpl('Task','Status','Priority',depVals, ctrnVals);
        DependentPicklistHelper.getDependentOptionsImpl('test','Status','Priority',depVals, ctrnVals);
        Test.stopTest();
    }
    
    @isTest 
    static void method2() {
        list<string> ctrnVals = new list<string>();
        ctrnVals.add('Not Started');
        ctrnVals.add('In Progress');
        ctrnVals.add('Completed');
        list<string> depVals = new list<string>();
        depVals.add('High');
        depVals.add('Normal');
        depVals.add('Low');
        Test.startTest();
		DependentPicklistHelper.getDependentOptionsImpl('Task','test1','test2',depVals,ctrnVals);
        Test.stopTest();
    }
    
}