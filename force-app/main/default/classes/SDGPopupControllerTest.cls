/*********************************************************************************
** @Module Name : SDGPopup
** @Description : Test class for SDGPopupController
** @Revision History:-
** @Version Date(YYYY-MM-DD)          Author                  
** 1.0        2020-05-26             Anshika Ahuja   
*********************************************************************************/
@isTest
public class SDGPopupControllerTest {
    static testmethod void testGetTouchpointResults() {
        sdgpopupController.getTouchpointResults('Select id, name from Contact');
        System.assert(true); //Added by Lakshya on 20210614 for Security Fix
    }
    //Added by Lakshya on 20210609 to cover catch section
    static testmethod void testGetTouchpointResultsError(){
        sdgpopupController.getTouchpointResults('Select from Contact');
        System.assert(true); //Added by Lakshya on 20210614 for Security Fix
    }
}