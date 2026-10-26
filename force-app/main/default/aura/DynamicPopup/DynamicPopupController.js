({
    //Sets the DynamicComponentModel modal data
    doInit : function(component, event, helper) {
        let componentName = component.get("v.componentName");
        let payloadobj = component.get("v.payloadobj");
        //console.log('componentName '+componentName+' - payloadobj '+JSON.stringify(payloadobj));
        $A.createComponent(
            componentName,
            payloadobj,
            function (msgBox) {
                if (component.isValid()) {
                    var targetCmp = component.find('DynamicComponentModel');
                    var body = targetCmp.get("v.body");
                    body.push(msgBox);
                    targetCmp.set("v.body", body);
                }
            }
        );
    },
    //Closes the modal window
    closeModel: function (component, event, helper) {
        component.set("v.showModal", false);
    }
})