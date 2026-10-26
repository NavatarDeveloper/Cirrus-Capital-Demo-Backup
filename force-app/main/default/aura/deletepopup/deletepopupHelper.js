({
    //Method to show toast based on type and message
    showToast: function (message, mode, type, title) {
        var toastEvent = $A.get("e.force:showToast");
        toastEvent.setParams({
            "title": title,
            "message": message,
            "type": type,
            "title": title
        });
        toastEvent.fire();
    }
})