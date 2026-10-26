({
    //Assigns a unique ID to the connection component & initiates design attributes' JSON creation
    doInit: function (component, event, helper) {
        let randomNumber = Math.round(Math.random() * 10000);
        component.set("v.uniqueId", randomNumber);
        helper.createAttributeJSON(component);
        
    },
    //Opens the SDGPopup, BoardEdge popup or, navigates to the specified URL based on the params.source value
    handleReceiveMessage: function (component, event, helper) {
        //console.log('event entered ');
        component.set("v.showSdg", false);
        component.set("v.showBoardEdge", false);
        if (event != null) {
            try {
               // console.log('event params'+ JSON.stringify(event.getParams()));     
                let params = event.getParams();
                if (params.messageBody.uniqueId === component.get("v.uniqueId")) {
                    component.set("v.selectedRecord",params.messageBody.record);
                    component.set("v.maxRow",params.messageBody.maxRow);
                    //console.log('event params'+ JSON.stringify(params));                
                    if (params.source == 'OpenSdg') {
                        let touchpoints = params.messageBody.touchpoints;
                        let configs = params.messageBody.configuration;
                        let modalTitle = params.messageBody.modalTitle ? params.messageBody.modalTitle : 'Connections';
                        component.set("v.touchpoints", touchpoints);
                        component.set("v.configs", configs);
                        component.set("v.modalTitle", modalTitle);
                        component.set("v.showSdg", true);
                        
                    } else if (params.source == 'ShowBoardEdge') {
                        let componentName = params.messageBody.componentName;
                        let payloadobj = params.messageBody.payloadobj;
                        component.set("v.componentName", componentName);
                        component.set("v.payloadobj", payloadobj);
                        component.set("v.showBoardEdge", true);
                    }else if (params.source == 'url') {
                        let url = params.messageBody.url;
                        var urlEvent = $A.get("e.force:navigateToURL");
                        urlEvent.setParams({
                            "url": url   
                        });
                        urlEvent.fire();
                    }
                }
            } catch (err) {
                console.log('exception ->' + err.message);
            }
        }
    }
})