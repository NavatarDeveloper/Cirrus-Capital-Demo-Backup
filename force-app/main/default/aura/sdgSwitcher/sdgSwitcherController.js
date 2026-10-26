({
    //Initialzes the SDG data displayed in the modal
    doInit: function (component, event, helper) {
        
        var sdgconfigs = component.get("v.sdgConfigs");
        //console.log('sdgConfigs' +JSON.stringify(sdgconfigs));
        if (sdgconfigs != undefined && sdgconfigs != '') {
            let sdgWrapper = []
            let sdgs = sdgconfigs.split(',');
            for (let val of sdgs) {
                if (val != '') {
                    if (val.trim().includes(':')) {
                        sdgWrapper.push({
                            'title': val.split(':')[0].trim(),
                            'sdgconfig': val.toLowerCase().split(':')[1].trim().split(';')
                        })
                    } else {
                        //Replaced error msg with approved error msg by Lakshya on 20210623
                        helper.showInfoToast('Error!', 'Incorrect Onclick Connection setup.', 'error')
                        break;
                    }
                }
            }
            if (sdgWrapper.length > 0) {
               // console.log('sdgWrapper ->'+JSON.stringify(sdgWrapper));
                let currentTab =0;
                let defSdg;
                let activeSdgs;
                if (component.get("v.defaultSdg") != undefined && component.get("v.defaultSdg") !='') {
                    defSdg = component.get("v.defaultSdg");
                    let active = sdgWrapper.findIndex(val => val.title.toLowerCase() == defSdg.toLowerCase());
                    if(active>-1){
                        currentTab =active;
                        activeSdgs = sdgWrapper[active].sdgconfig;    
                    }else{
                        defSdg = sdgWrapper[0].title; 
                        currentTab = 0;
                        activeSdgs = sdgWrapper[0].sdgconfig;    
                    }
                }else{
                    defSdg = sdgWrapper[0].title; 
                    currentTab = 0;
                    activeSdgs = sdgWrapper[0].sdgconfig;    
                }
                component.set("v.activeSdgs",activeSdgs);
                component.set("v.currentTab", currentTab);
                component.set("v.sdgWrapper", sdgWrapper);
                let inactive = sdgWrapper.filter(val => val.title.toLowerCase() != defSdg.toLowerCase());
                let inactiveSdgs = [];
                if (inactive.length > 0) {
                    for (let val of inactive) {
                        inactiveSdgs = [...inactiveSdgs , ...val.sdgconfig];
                    }
                }
               // console.log('currentTab ->'+currentTab+'inactiveSdgs->'+ JSON.stringify(inactiveSdgs)+ ' -> activeSdgs-> '+JSON.stringify(activeSdgs));
                var loaded = false;
                let interval = window.setTimeout(
                    $A.getCallback(function () {
                        if (!loaded) {
                            helper.showSdg(component, event, helper, inactiveSdgs);
                            loaded = true;
                        } else {
                            clearTimeout(interval);
                        }
                    }), 1000
                );
            }
        }
        
    },
    //Updates the SDG data displayed in the modal when switching b/n multiple SDGs
    updateCurrentTitle: function (component, event, helper) {
        
        let currentTitle = event.getSource().get("v.name")+'';
        let sdgWrapper = component.get("v.sdgWrapper");
        let inactive = sdgWrapper.filter(val => val.title.toLowerCase() != currentTitle.toLowerCase());
        let inactiveSdgs = [];
        for (let val of inactive) {
            inactiveSdgs = [...inactiveSdgs , ...val.sdgconfig];
        }
        let active = sdgWrapper.findIndex(val => val.title.toLowerCase() == currentTitle.toLowerCase());
        if(active>-1){
            let activeSdgs = sdgWrapper[active].sdgconfig;    
            component.set("v.activeSdgs",activeSdgs);
            component.set("v.currentTab",active);
        }
        helper.showSdg(component, event, helper, inactiveSdgs);
    }
})