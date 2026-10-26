({
    createNewQuickAction : function(component,eventData) {
        var actionAPI = component.find("quickActionAPI");
        var args = { actionName :eventData.quickActionName};
 
       
        if(eventData.quickActionName=='Account.New_Contact'){
            var targetFIeldsArray = {LastName:{value:'Deangelo'},FirstName:{value:'Lawrence'},email:{value:'ldeangelo@hl.com'}};
            var args = { actionName :eventData.quickActionName, targetFields: targetFIeldsArray};
            actionAPI.setActionFieldValues(args).then(function(result) {
            }).catch(function(e) {
                if (e.errors) {
                    alert('error'+JSON.stringify(e.errors))
                    // If the specified action isn't found on the page,
                    // show an error message in the my component
                }
            })
        }
        else{
            actionAPI.selectAction(args).then(function(result) {
            }).catch(function(e) {
                if (e.errors) {
                    alert('error'+JSON.stringify(e.errors))
                    // If the specified action isn't found on the page,
                    // show an error message in the my component
                }
            })
        }
        
    }
})