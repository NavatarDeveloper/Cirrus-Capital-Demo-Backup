({
    //Creates the JSON with the design attributes
    createAttributeJSON: function (component) {
        let connctionQ = component.get("v.connectionQueries");
        component.set("v.showTouchpoint",connctionQ!=undefined && connctionQ!='');
        var JSONattr = {
            'Main Query': component.get("v.mainQuery"),
            'Image Field': component.get("v.imageField"),
            'Sub Query': component.get("v.subQueries"),
            'Highlight Field': component.get("v.highlightField"),
            'Highlight Color Criteria': component.get("v.highlightColorCriteria"),
            'Onclick Connections': component.get("v.onClick"),
            'Popup Title': component.get("v.popupTitle"),
            'Hyperlinks': component.get("v.hyperLinks"),
            'Filter': component.get("v.filter"),
            'Sort By': component.get("v.sortBy"),
            'Additional Link Details': component.get("v.linkAndUrlDetails"),
            'Connection Queries': component.get("v.connectionQueries"),
            'Connection Label': component.get("v.connectionLabel")
        }
        component.set("v.configuration", JSONattr);
        component.set("v.isProcessingDone", true);
    },
    //Displays a significant message based on the toast type at the top of the view
    showToast : function(title,message,type) {
        var toastEvent = $A.get("e.force:showToast");
        toastEvent.setParams({
            "title": title,
            "type":type,
            "mode":"dismissible",
            "message": message
        });
        toastEvent.fire();
    }
})