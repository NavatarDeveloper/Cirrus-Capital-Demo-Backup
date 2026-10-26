({
    getTouchpoint : function(component,event,helper) {
        component.set("v.isLoading",true);
        var action = component.get("c.getTouchpointResults");
        let touchpointQuery = component.get("v.touchpointQuery");
        touchpointQuery = touchpointQuery.replace('recordId',component.get("v.selectedRecordId"));
       // console.log('touchpointQuery ' +touchpointQuery);
        action.setParams({
            query: touchpointQuery
        });
        action.setCallback(this, function(response) {
            var state = response.getState();
            //Added && condition by Lakshya on 20210526 for CR
            if (state === "SUCCESS" &&  response.getReturnValue().serverStatus == 'success') {
                var result =  response.getReturnValue();
                if(result.length>0){
                  //  console.log('result'+JSON.stringify(result));
                    let additionalInfo = component.get("v.additionalInfo");
                    if(additionalInfo){
                        var showStar = additionalInfo.split('-')[1] == 'yes'?true:false;
                        var rank = additionalInfo.split('-')[0];
                    }
                    const entries = Object.values(result[0]);
                    let rows = [];
                    let fields = Object.keys(result[0]).slice(3,entries.length);
                   // console.log('fields '+JSON.stringify(fields));
                    for(let key of fields){
                        let val = result[0][key];
                        if(val instanceof Object){
                            let id = val['Id'];
                            for(let key of Object.keys(val)){
                                if(key == 'Name'){
                                    rows.push({'id':id,'value':val[key]});
                                }else if(key!='Id'){
                                    rows.push({'id':'','value':val[key]});
                                }
                            }
                        }else if(!key.includes('Id')){
                            rows.push({'id':'','value':val});
                        }
                    }
                    rows.unshift(rows.pop());
                    
                    let record =
                        {
                            'imageUrl' : entries[2],
                            //'showStar':showStar,
                            'id':entries[0],
                            'rank':rank,
                            'name' : entries[1],
                            'rows' : rows,
                            'rankCss': rank == '1st' ? 'cls_RankDiv' : (rank== '2nd' ? 'cls_RankDivA' : 'cls_RankDivB')
                        };
                    component.set("v.record",record);
                   // console.log('record--> '+JSON.stringify(record));
                }
                helper.initProcess(component,event,helper);
            }else if (state === "ERROR" || response.getReturnValue().serverStatus != 'success') {
                var errors = response.getError();
                //Added if condition by Lakshya on 20210527 for CR
                if(response.getReturnValue().serverStatus != 'success'){
                    helper.showInfoToast('Error!',response.getReturnValue().serverStatus,'error');
                }
                else if (errors) {
                    if (errors[0] && errors[0].message) {
                        //console.log("Error message: " + errors[0].message);
                        helper.showInfoToast('Error!',errors[0].message,'error');                        
                    }
                } 
            }
            component.set("v.isLoading",false);
        });
        $A.enqueueAction(action);   
    },
    //Toggle labels & associated SDG tags are set here
    initProcess: function (component, event, helper) {
        var sdgTags = component.get("v.SDGConfiguration");
        var sdgtagsList = [];
        let sdgConfigs = '';
        if (sdgTags != '') {
            for (let tagValue of sdgTags.split(',')) {
               // console.log('index' + tagValue)
                let val = { 'sdgName': '', 'sdgTitle': '' };
                if (tagValue.includes(':')) {
                    val.sdgName = tagValue.split(':')[0];
                    if (tagValue.split(':')[1] != '') {
                        if (component.get("v.enableTabs") == true) {
                            sdgConfigs += tagValue.split(':')[1] + ':' + val.sdgName + ',';
                        }
                        val.sdgTitle = tagValue.split(':')[1];
                    }
                } else {
                    val.sdgName = tagValue;
                }
                sdgtagsList.push(val);
            }
        }
        if (sdgtagsList.length > 0) {
            component.set("v.SDGConfigurationList", sdgtagsList);
            component.set("v.sdgConfigs", sdgConfigs);
          //  console.log('sdgConfigs' + sdgConfigs);
        } else {
            //alert('please enter All the Title/SDG Tags for SDGs Provided');
        }
    },
    //Displays a significant message based on the toast type at the top of the view
    showInfoToast: function (title, message, type) {
        var toastEvent = $A.get("e.force:showToast");
        toastEvent.setParams({
            title: title,
            message: message,
            duration: ' 5000',
            type: type,
            mode: 'dismissible'
        });
        if (toastEvent) {
            toastEvent.fire();
        } else {
            alert(message);
        }
    }
})