({
    donInitHelper : function(cmp,event) {
        debugger;
        var compId = Math.random().toString();
        compId = compId.replace(/\./g, "");
        cmp.set("v.edgeCompId", compId);
        //Phase 3 CR: set showTabs attribute if no button is set in design.
        if(cmp.get("v.activitybuttons") == '')
            cmp.set("v.showTabs", false);  
        //Start: bug no-  00028045 fixed by Jonson
        var iframeSRC =
            "/apex/SearchActivities_Attachments_AA?buttons=" +
            cmp.get("v.activitybuttons") +
            "&status=" +
            cmp.get("v.status") +
            "&type=" +
            cmp.get("v.type") +
            "&tskfilter=" +
            cmp.get("v.taskfilter") +
            "&actfilter=" +
            cmp.get("v.activityfilter") +
            "&recid=" +
            cmp.get("v.recordId");
        cmp.set("v.src", encodeURI(iframeSRC));
    }
})