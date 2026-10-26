({
    doInit: function (component,event,helper) {
        if (component.get("v.pageReference")) {
            var pageRef = component.get("v.pageReference");
            if (pageRef.state) {
                if (pageRef.state.c__ownerFilter) {
                    component.set("v.ownerFilter", pageRef.state.c__ownerFilter);
                }
                if (pageRef.state.c__dateRangeFilter) {
                    component.set("v.dateRangeFilter", pageRef.state.c__dateRangeFilter);
                }
                if (pageRef.state.c__typesToFilter) {
                    component.set("v.typesToFilter", JSON.parse(pageRef.state.c__typesToFilter));
                }
                if (pageRef.state.c__typeFilterList) {
                    component.set("v.typeFilterList", JSON.parse(pageRef.state.c__typeFilterList));
                }
                if (pageRef.state.c__activityLabelSingular) {
                    component.set("v.activityLabelSingular", pageRef.state.c__activityLabelSingular);
                }
                if (pageRef.state.c__activityLabel) {
                    component.set("v.activityLabel", pageRef.state.c__activityLabel);
                }
                if (pageRef.state.c__disablefilterRestore != undefined) {
                    component.set("v.disablefilterRestore", pageRef.state.c__disablefilterRestore);
                }
            }
        }
        component.set("v.showFilters", true);
        // added by shashank for bug # 00029459
        let selectedList = component.get('v.typesToFilter');
        if(selectedList.includes('all')){
            component.set("v.partialChecked",false);            
        }else {
            if(selectedList.length>0){
                component.set("v.partialChecked",true);                
            }else{
                component.set("v.partialChecked",false);                
            }
        }            
    },
    updateFilterCriteria: function (component, event, helper) {
        try {
            debugger;
            let typeFilterList = component.get("v.typeFilterList");
            var selectedList = component.get("v.typesToFilter");
            let isChecked = event.getSource().get("v.checked");
            let type_changed = event.getSource().get("v.name");
            // added by shashank for bug # 00029459
            if (type_changed == 'all') {
                if(component.get("v.partialChecked"))
                {isChecked = false;}
                if (isChecked) {
                    selectedList = ['all'];
                } else {
                    selectedList = [];
                }
            } else {
                if (selectedList.includes('all')) {
                    if (isChecked) {
                        selectedList = typeFilterList.map(function (val) {
                            return val.value;
                        });
                    } else {
                        selectedList = typeFilterList.filter(item => !['all', type_changed].includes(item.value)).map(function (val) {
                            return val.value;
                        });
                    }
                } else {
                    if (isChecked) {
                        selectedList.push(type_changed);
                        if (!selectedList.includes('all') && typeFilterList.length - selectedList.length == 1) {
                            selectedList.push('all');
                        }
                    } else {
                        selectedList = selectedList.filter(val => val != type_changed);
                    }
                }
                
            }
            typeFilterList.forEach(val => {
                if ((type_changed == 'all' && selectedList.includes('all')) || selectedList.includes(val.value)) {
                val.checked = true;
            } else { val.checked = false; }
                                   });
            // console.log('typeFilterList' + JSON.stringify(typeFilterList));
            // added by shashank for bug # 00029459
            if(selectedList.includes('all')){
                component.set("v.partialChecked",false);                
            }else {
                if(selectedList.length>0){
                    component.set("v.partialChecked",true);                
                }else{
                    component.set("v.partialChecked",false);                
                }
            }
            component.set("v.typeFilterList", typeFilterList);
            component.set('v.typesToFilter', selectedList);
        } catch (err) {
            console.log(err.message + ' - ' + err.stack);
        }
    },
    changeDateRange: function (component, event, helper) {
        var dateRange = component.get("v.dateRangeFilter");
        if (dateRange != "all") {
            var compareToDate = new Date();
            compareToDate.setDate(compareToDate.getDate() + parseInt(dateRange));
            compareToDate = compareToDate.toISOString();
            compareToDate = new Date(compareToDate).toLocaleString("en-za", { timeZone: $A.get("$Locale.timezone") })
            compareToDate = compareToDate.split(",")[0];
            component.set("v.compareToDate", compareToDate);
            
        } else {
            component.set("v.compareToDate", "all");
        }
    },
    toggleFilterList: function (component, event, helper) {
        helper.fireEvent(component, helper, "Cancel");
    },
    handleFilterRestore: function (component, event, helper) {
        component.set("v.ownerFilter", 'all');
        component.set("v.dateRangeFilter", 'all');
        component.set("v.typesToFilter", ['all']);
        let typeFilterList = component.get("v.typeFilterList");
        typeFilterList.forEach(val => {
            val.checked = true;
        });
            component.set("v.typeFilterList", typeFilterList);
            helper.fireEvent(component, helper, "Reset");
        },
            handleFilterSave: function (component, event, helper) {
                if (component.get("v.typesToFilter") == '' || component.get("v.typesToFilter").length == 0) {
                    component.set('v.typeFilterError', true);
                } else {
                    component.set('v.typeFilterError', false);
                    helper.fireEvent(component, helper, "Save");
                }
            },
            applyfilters: function (component, event, helper) {
                if (component.get("v.typesToFilter") == '' || component.get("v.typesToFilter").length == 0) {
                    component.set('v.typeFilterError', true);
                } else {
                    component.set('v.typeFilterError', false);
                    helper.fireEvent(component, helper, "Apply");
                }
                
                
            }
        })