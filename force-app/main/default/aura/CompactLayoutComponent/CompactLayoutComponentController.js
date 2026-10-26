({
    doInit: function (component, event, helper) {
        // Start bug - 00028157 AAv3.0 by Aditya 
		var action1 = component.get("c.getDisplayDensity");
        action1.setCallback(this,function(response) {
            var state = response.getState();
            if(state === "SUCCESS") {
                var responseValue = response.getReturnValue();
                if (responseValue === "ViewOne") {
                    component.set("v.displayDensity", 'Comfy');
                }
                else{
                    component.set("v.displayDensity", 'Compact');
                }
            } else{
                var message;
                var errors = response.getError();
                if(errors && errros.length > 0) {
                    message = errors[0].message;
                }
            }
        });
        $A.enqueueAction(action1);
		// End
        var action = component.get('c.getCompactlayout');
        var mapcom = component.get('v.objecttolayoutmap');
        var tskval = component.get('v.detailRecord');
        var ObjrecVal = new Array();
        var nameField = {};
        var ObjectTypeVar;
        var recordtypeIdVar;
        var recordtypeIdfinal;
        var isEmail = false;
        var parentRecordId = component.get('v.recordId');
        var taskval1 = tskval;
        var descriptionaccessVsLabel = component.get('v.descriptionDetail');
        if (tskval['recordId'] != '' && tskval['recordId'] != undefined) {
            component.set("v.activityId", tskval['recordId']);
        }
        if (tskval["objEvent"] != undefined && tskval["objEvent"] != null && tskval["objEvent"] != '') {
            ObjrecVal = tskval["objEvent"];
            ObjectTypeVar = "Event";
            recordtypeIdVar = tskval["recordTypeId"];
        } else if (tskval["objTask"] != undefined && tskval["objTask"] != null && tskval["objTask"] != '') {
            ObjrecVal = tskval["objTask"];
            ObjectTypeVar = "Task";
            recordtypeIdVar = tskval["recordTypeId"];
        }
        else if (tskval["objEmail"] != undefined && tskval["objEmail"] != null && tskval["objEmail"] != '') {
            ObjrecVal = tskval["objEmail"];
            ObjectTypeVar = "EmailMessage";
            recordtypeIdVar = "primary";
            isEmail = true;
            component.set("v.isEmail", isEmail);
            component.set("v.isEmailAccess", tskval["emailAccess"]);
            component.set("v.recordIds", tskval["recordId"]);
        }
        else if (tskval["objListEmail"] != undefined && tskval["objListEmail"] != null && tskval["objListEmail"] != '') {
            ObjrecVal = tskval["objListEmail"];
            ObjectTypeVar = "ListEmail";
            recordtypeIdVar = "primary";
            isEmail = true;
            component.set("v.isEmail", isEmail);
        }
        else if (tskval["isPastActivity"] != undefined && tskval["isPastActivity"] != null) {
            if (tskval["isPastActivity"] == true) {
                ObjrecVal = tskval["objActHistory"];
            }
            else {
                ObjrecVal = tskval["objOpenActivity"];

            }

            if (ObjrecVal["ActivitySubtype"] == "Call") {
                ObjectTypeVar = "Task";
                recordtypeIdVar = tskval["recordTypeId"];
            }
            else if (ObjrecVal["ActivitySubtype"] == "Email") {
                ObjectTypeVar = "Task";
                recordtypeIdVar = tskval["recordTypeId"];
            }
            else {
                ObjectTypeVar = ObjrecVal["ActivitySubtype"];
                recordtypeIdVar = tskval["recordTypeId"];
            }
        }
        if (tskval['mapHeaderWhoIdToName'] != undefined && tskval['mapHeaderWhoIdToName'] != null) {
            let nameFieldList = tskval['mapHeaderWhoIdToName'];
            if (nameFieldList.length > 0) {
                nameField['text'] = nameFieldList[0].value;
                nameField['id'] = nameFieldList[0].key;
                if (nameFieldList.length > 1) {
                    nameField['extra'] = ' + ' + (nameFieldList.length - 1);
                }
            }
        }
        if (recordtypeIdVar != undefined && recordtypeIdVar != null && recordtypeIdVar != '') {
            recordtypeIdfinal = recordtypeIdVar;
        }
        else {
            recordtypeIdfinal = "primary";
        }
        action.setParams({
            mapobjectToCompactlayout: mapcom,
            timelineObjectType: ObjectTypeVar,
            recordTypeId: recordtypeIdfinal
        });
        action.setCallback(this, function (response) {
            var state = response.getState();

            if (state === "SUCCESS") {

                var responseValue = [];
                var nameCounts;
                responseValue = response.getReturnValue();
                //console.log("responseValue -->" + JSON.stringify(responseValue));
                var fieldsLabelarray = new Array();   // to hold field labels
                var fieldlabelsarraynew = new Array();
                var fieldapiarray = new Array(); //to hold api names of field
                var fieldapiarraynew = new Array();
                var fielddatatypearray = new Array();  //to hold data types of field
                var Finalfieldsarray = new Array();    // to send data to component
                var descriptionfield = '';
                var dateappendString;
                var previousdate;
                var toaddresslength;
                var RelationName = '';
                var actvityId = '';
                var count = 0;
                var isFirstfield = false;
                var ToaddressContactlength = 0;
                var decsriptionstr = '';
                var descritptionfieldarray = new Array();
                var descriptionAccess = '';
                var DescriptionLabel = '';
                var OBjrecvalnew = new Array();
                if (descriptionaccessVsLabel != undefined && descriptionaccessVsLabel != null && descriptionaccessVsLabel != "") {
                    descriptionAccess = descriptionaccessVsLabel.split('¤')[1];
                    DescriptionLabel = descriptionaccessVsLabel.split('¤')[0];
                }
                if (tskval["objEmail"] != undefined && tskval["objEmail"]["TextBody"] != undefined) {
                    decsriptionstr = tskval["objEmail"]["TextBody"];
                    descriptionfield = decsriptionstr.trim();

                }
                else if (tskval["objListEmail"] != undefined && tskval["objListEmail"]["TextBody"] != undefined) {
                    decsriptionstr = tskval["objListEmail"]["TextBody"];
                    descriptionfield = decsriptionstr.trim();

                }
                else if (tskval["objEmail"] != undefined && tskval["objEmail"]["TextBody"] == undefined) {
                    component.set("v.isTextbodyBlank", true);
                }
                else if (tskval["objListEmail"] != undefined && tskval["objListEmail"]["TextBody"] == undefined) {
                    component.set("v.isTextbodyBlank", true);
                }
                else {
                    if (descriptionAccess == 'true' || descriptionAccess == "true") {
                        descriptionfield = tskval["description"];
                        if (descriptionfield != null && descriptionfield != undefined && (descriptionfield.indexOf('--------------------------------------------------------------------------------') > -1)) {
                            descritptionfieldarray = descriptionfield.split('--------------------------------------------------------------------------------');
                            if (descritptionfieldarray != null) {
                                descriptionfield = descritptionfieldarray[1].split("\n").join("");

                                descriptionfield.trim();
                            }
                            else {
                                descriptionfield.trim();
                                if ((descriptionfield != null && descriptionfield != undefined && descriptionfield != '') && descriptionfield.endsWith('---------------------------------------')) {
                                    descriptionfield = '';
                                }

                            }

                        }
                    }
                }
                component.set('v.recorddescriptionLabel', DescriptionLabel);
                component.set('v.recorddescription', descriptionfield);
                if (responseValue != null) {

                    var relatedassociationsids = new Array(); // to hold list of related Associations Ids
                    fieldapiarray = Object.keys(responseValue);
                    for (var k = 0; k < fieldapiarray.length; k++) {
                        var datatype = fieldapiarray[k].split('¤¤');
                        if (datatype[0] != 'WhatId' && datatype[0] != 'Subject' && datatype[0] != 'ActivityDate'/* && datatype[0] != 'WhoId'*/) {
                            if (fieldapiarray[k] != "RecordTypeId¤¤reference") {
                                fieldapiarraynew.push(fieldapiarray[k]);
                                fieldlabelsarraynew.push(responseValue[fieldapiarray[k]]);
                            }
                            else {
                                fieldlabelsarraynew.push(responseValue[fieldapiarray[k]]);
                                fieldapiarray[k] = "recordTypeName¤¤string";
                                fieldapiarraynew.push(fieldapiarray[k]);
                            }

                            if (datatype[1].toLowerCase() == 'boolean' || datatype[1].toLowerCase() == 'reference' || datatype[1].toLowerCase() == 'email' || datatype[1].toLowerCase() == 'url' || datatype[1].toLowerCase() == 'currency' || datatype[1].toLowerCase() == 'phone' || datatype[1].toLowerCase() == 'percent') {
                                if (datatype[0] != 'RecordTypeId' || datatype[0] != "RecordTypeId") {
                                    fielddatatypearray.push(datatype[1].toLowerCase());
                                } else {
                                    fielddatatypearray.push('string');
                                }

                            }
                            else {
                                fielddatatypearray.push('string');
                            }
                        }
                        else {
                            fieldapiarraynew.push('');
                            fieldlabelsarraynew.push('');
                            fielddatatypearray.push('');
                        }



                    }

                    for (var i = 0; i < fieldlabelsarraynew.length; i++) {
                        var isCustomRefrence = false;

                        if (fieldapiarraynew[i].split('¤¤')[0].indexOf('__c') > -1) {
                            isCustomRefrence = true;
                        }
                        if (fieldlabelsarraynew[i] != '') {
                            if (i == 0) {
                                isFirstfield = true;
                            }
                            else {
                                isFirstfield = false;
                            }

                            if (isFirstfield == false) {
                                dateappendString = '';
                                toaddresslength = '';
                                previousdate = '';
                                var timezone = $A.get("$Locale.timezone");
                                var langlocale = '';
                                langlocale = $A.get("$Locale.userLocaleLang") + "-" + $A.get("$Locale.userLocaleCountry");

                                if (tskval["objEmail"] != undefined) {
                                    if (fieldapiarraynew[i].split('¤¤')[0] == 'RelatedToId' && ObjrecVal["RelatedToId"] != undefined && parentRecordId.startsWith("003")) {
                                        fieldapiarraynew[i] = 'RelatedToId' + '¤¤' + 'reference';
                                        ObjrecVal = tskval["objEmail"];
                                        RelationName = ObjrecVal["RelatedTo"]["Name"];
                                        isEmail = true;
                                    }
                                    else if (fieldapiarraynew[i].split('¤¤')[0] == 'RelatedToId' && ObjrecVal["RelatedToId"] != undefined && !parentRecordId.startsWith("003")) {
                                        fieldapiarraynew[i] = '' + '¤¤' + '';
                                        RelationName = '';
                                        isEmail = true;
                                    }
                                    else if (fieldapiarraynew[i].split('¤¤')[0] == 'FromAddress' || fieldapiarraynew[i].split('¤¤')[0] == 'ValidatedFromAddress') {
                                        if (tskval["objActHistory"]["Owner"]["Email"] != undefined && tskval["objEmail"]["FromAddress"] == tskval["objActHistory"]["Owner"]["Email"] && fieldapiarraynew[i].split('¤¤')[0] != 'ValidatedFromAddress') {
                                            fieldapiarraynew[i] = 'OwnerId' + '¤¤' + 'reference';
                                            ObjrecVal = tskval["objActHistory"];
                                            RelationName = ObjrecVal['Owner']['Name'];
                                            isEmail = true;
                                            actvityId = ObjrecVal['Id'];
                                            fielddatatypearray[i] = 'reference';
                                        }

                                        if (tskval["objEmail"]["FromAddress"] != undefined && fieldapiarraynew[i].split('¤¤')[0] == 'ValidatedFromAddress') {
                                            ObjrecVal = tskval["objEmail"];

                                            var fromName = '';
                                            fromName = tskval["objActHistory"]["Owner"]["Name"] + '<' + ObjrecVal["ValidatedFromAddress"] + '>';
                                            ObjrecVal["ValidatedFromAddress"] = fromName;
                                        }

                                    }
                                    else if (fieldapiarraynew[i].split('¤¤')[0] == 'ToAddress' || fieldapiarraynew[i].split('¤¤')[0] == 'BccAddress' || fieldapiarraynew[i].split('¤¤')[0] == 'CcAddress') {

                                        var toaddresscon = new Array();
                                        var EmailfieldType = '';
                                        if (fieldapiarraynew[i].split('¤¤')[0] == 'ToAddress') {
                                            EmailfieldType = tskval["objEmail"]["ToAddress"];
                                            if (EmailfieldType != undefined) {
                                                toaddresscon.push(tskval["objEmail"]["ToAddress"].split(';'));
                                            }
                                        }
                                        if (fieldapiarraynew[i].split('¤¤')[0] == 'BccAddress') {
                                            EmailfieldType = tskval["objEmail"]["BccAddress"];
                                            if (EmailfieldType != undefined) {
                                                toaddresscon.push(tskval["objEmail"]["BccAddress"].split(';'));
                                            }
                                        }

                                        if (fieldapiarraynew[i].split('¤¤')[0] == 'CcAddress') {
                                            EmailfieldType = tskval["objEmail"]["CcAddress"];
                                            if (EmailfieldType != undefined) {
                                                toaddresscon.push(tskval["objEmail"]["CcAddress"].split(';'));
                                            }
                                        }

                                        if (EmailfieldType != undefined) {

                                            ToaddressContactlength = toaddresscon[0].length - 1;
                                            var primaryToaddress = '';
                                            primaryToaddress = toaddresscon[0][0];
                                            if ((tskval["objEmail"]["EmailMessageRelations"] != undefined && tskval["EmailMessageRelations"] != "")) {
                                                var emailmsgrelationArray = new Array();
                                                emailmsgrelationArray = tskval["objEmail"]["EmailMessageRelations"];
                                                var emailrelationaddress = '';

                                                for (var z = 0; z < emailmsgrelationArray.length; z++) {
                                                    var relationIdVsRelationNameMap = [];
                                                    if ((emailmsgrelationArray[z].RelationId != undefined && emailmsgrelationArray[z].RelationId != "" && emailmsgrelationArray[z].RelationId != null) && (toaddresscon[0].indexOf(emailmsgrelationArray[z].RelationAddress) > -1)) {
                                                        relationIdVsRelationNameMap[emailmsgrelationArray[z].RelationId] = emailmsgrelationArray[z].Relation.Name;
                                                        if (primaryToaddress == emailmsgrelationArray[z].RelationAddress) {
                                                            fieldapiarraynew[i] = 'RelationId' + '¤¤' + 'reference' + '¤¤' + 'Relation' + '¤¤' + 'Name';
                                                            ObjrecVal = emailmsgrelationArray[z];
                                                            isEmail = true;
                                                            RelationName = ObjrecVal[fieldapiarraynew[i].split('¤¤')[2]][fieldapiarraynew[i].split('¤¤')[3]];
                                                            actvityId = ObjrecVal['Id'];
                                                            fielddatatypearray[i] = 'reference';
                                                            break;
                                                        }

                                                    }
                                                    else {
                                                        if (primaryToaddress == emailmsgrelationArray[z].RelationAddress && emailmsgrelationArray[z].RelationId == undefined) {
                                                            if (emailmsgrelationArray.length > 1) {
                                                                for (var s = 0; s < emailmsgrelationArray.length; s++) {
                                                                    if (emailmsgrelationArray[s].RelationId != undefined && (emailmsgrelationArray[s].RelationId == emailmsgrelationArray[z].RelationId)) {
                                                                        fieldapiarraynew[i] = 'RelationId' + '¤¤' + 'reference' + '¤¤' + 'Relation' + '¤¤' + 'Name';
                                                                        ObjrecVal = emailmsgrelationArray[s];
                                                                        isEmail = true;
                                                                        RelationName = ObjrecVal[fieldapiarraynew[i].split('¤¤')[2]][fieldapiarraynew[i].split('¤¤')[3]];
                                                                        actvityId = ObjrecVal['Id'];
                                                                        fielddatatypearray[i] = 'reference';
                                                                        break;
                                                                    }
                                                                    else if ((emailmsgrelationArray[s].RelationType != undefined) && (emailmsgrelationArray[s].RelationType == "BccAddress" || emailmsgrelationArray[s].RelationType == "CcAddress") && (emailmsgrelationArray[s].RelationAddress != primaryToaddress)) {
                                                                        fieldapiarraynew[i] = 'RelationAddress' + '¤¤' + 'email';
                                                                        fielddatatypearray[i] = 'email';
                                                                        ObjrecVal = emailmsgrelationArray[z];
                                                                        break;

                                                                    }
                                                                    else {

                                                                        continue;
                                                                    }
                                                                }
                                                            }
                                                            else {
                                                                fieldapiarraynew[i] = 'RelationAddress' + '¤¤' + 'email';
                                                                fielddatatypearray[i] = 'email';
                                                                ObjrecVal = emailmsgrelationArray[z];
                                                                break;
                                                            }
                                                        }

                                                    }
                                                    if (ObjrecVal != undefined && (ObjrecVal.RelationType == "BccAddress" || ObjrecVal.RelationType == "CcAddress")) {
                                                        break;
                                                    }

                                                }

                                            }
                                        }
                                    }
                                    else if (fieldapiarraynew[i].split('¤¤')[0] == 'LastModifiedById' || fieldapiarraynew[i].split('¤¤')[0] == 'CreatedById' || fieldapiarraynew[i].split('¤¤')[1] == 'date' || fieldapiarraynew[i].split('¤¤')[1] == 'datetime') {

                                        var dd = '';
                                        RelationName = '';
                                        if (fieldapiarraynew[i].split('¤¤')[0] == 'LastModifiedById' && fieldapiarraynew.indexOf('LastModifiedDate¤¤datetime') > -1) {
                                            RelationName = tskval["objEmail"]["LastModifiedBy"]["Name"];
                                            dd = tskval["objEmail"]["LastModifiedDate"];
                                            previousdate = tskval["objEmail"]["LastModifiedDate"];
                                        }
                                        else if (fieldapiarraynew[i].split('¤¤')[0] == 'CreatedById' && fieldapiarraynew.indexOf('CreatedDate¤¤datetime') > -1) {
                                            RelationName = tskval["objEmail"]["CreatedBy"]["Name"];
                                            dd = tskval["objEmail"]["CreatedDate"];
                                            previousdate = tskval["objEmail"]["CreatedDate"];
                                        }
                                        else if (fieldapiarraynew[i].split('¤¤')[1] == 'date' || fieldapiarraynew[i].split('¤¤')[1] == 'datetime') {
                                            dd = ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]];
                                            previousdate = ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]];
                                        }
                                        else if (fieldapiarraynew[i].split('¤¤')[0] == 'CreatedById' && fieldapiarraynew.indexOf('CreatedDate¤¤datetime') == -1) {
                                            RelationName = tskval["objEmail"]["CreatedBy"]["Name"];
                                            dd = ',';
                                        }
                                        else if (fieldapiarraynew[i].split('¤¤')[0] == 'LastModifiedById' && fieldapiarraynew.indexOf('LastModifiedDate¤¤datetime') == -1) {
                                            RelationName = tskval["objEmail"]["LastModifiedBy"]["Name"];
                                            dd = ',';
                                        }
                                        else {
                                            dd = ',';
                                        }

                                        if (dd != ',' && dd != '' && dd != null) {

                                            if (fieldapiarraynew[i].split('¤¤')[1] == 'date' || tskval["IsAllDayEvent"]) {
                                                var mydate = new Date(dd).toLocaleString(langlocale);
                                                mydate = mydate.split(',')[0];
                                                dateappendString = mydate;
                                            } else {
                                                var mydate = new Date(dd).toLocaleString(langlocale, { timeZone: timezone });
                                                var datearry = new Array();
                                                datearry = mydate.split(":");
                                                if (datearry[2] != undefined && ((datearry[2].indexOf("AM") > 2) || (datearry[2].indexOf("PM") > 2))) {
                                                    dateappendString = datearry[0] + ":" + datearry[1] + " " + datearry[2].substring(datearry[2].length, datearry[2].length - 2);
                                                }
                                                else {
                                                    dateappendString = datearry[0] + ":" + datearry[1];
                                                }

                                                if ((dateappendString.indexOf(',') > -1) || (dateappendString.indexOf('à') > -1)) {
                                                    dateappendString = dateappendString.replace(',', '').replace('à', ' ');
                                                }
                                            }
                                            if (fieldapiarraynew[i].split('¤¤')[1] == 'date' || fieldapiarraynew[i].split('¤¤')[1] == 'datetime') {
                                                ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]] = dateappendString;
                                            }

                                        }
                                        else {
                                            dateappendString = dd;
                                        }

                                    }
                                    else {
                                        ObjrecVal = tskval["objEmail"];
                                    }



                                }
                                else {
                                    if (fieldapiarraynew[i].split('¤¤')[0] == 'LastModifiedById' || fieldapiarraynew[i].split('¤¤')[0] == 'CreatedById' || fieldapiarraynew[i].split('¤¤')[1] == 'date' || fieldapiarraynew[i].split('¤¤')[1] == 'datetime') {
                                        var datevalue = '';
                                        RelationName = '';
                                        if (fieldapiarraynew[i].split('¤¤')[0] == 'LastModifiedById') {
                                            RelationName = ObjrecVal["LastModifiedBy"]["Name"];
                                            datevalue = ObjrecVal['LastModifiedDate'];
                                            previousdate = ObjrecVal['LastModifiedDate'];
                                        }
                                        else if (fieldapiarraynew[i].split('¤¤')[0] == 'CreatedById') {
                                            RelationName = ObjrecVal["CreatedBy"]["Name"];
                                            datevalue = ObjrecVal['CreatedDate'];
                                            previousdate = ObjrecVal['CreatedDate'];
                                        }
                                        else {
                                            datevalue = ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]];
                                            previousdate = ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]];
                                        }

                                        if (datevalue != undefined && datevalue != '' && datevalue != null) {
                                            if (fieldapiarraynew[i].split('¤¤')[1] == 'date' || ObjrecVal["IsAllDayEvent"]) {
                                                var mydate1 = new Date(datevalue).toLocaleString(langlocale);
                                                mydate1 = mydate1.split(',')[0];
                                                dateappendString = mydate1;
                                            }
                                            else {
                                                var mydate1 = new Date(datevalue).toLocaleString(langlocale, { timeZone: timezone });
                                                var datearry1 = new Array();
                                                datearry1 = mydate1.split(":");
                                                if ((datearry1[2].indexOf("AM") > 2) || (datearry1[2].indexOf("PM") > 2)) {
                                                    dateappendString = datearry1[0] + ":" + datearry1[1] + " " + datearry1[2].substring(datearry1[2].length, datearry1[2].length - 2);
                                                }
                                                else {
                                                    dateappendString = datearry1[0] + ":" + datearry1[1];
                                                }
                                                if ((dateappendString.indexOf(',') > -1) || (dateappendString.indexOf('à') > -1)) {

                                                    dateappendString = dateappendString.replace(',', '').replace('à', ' ');
                                                }
                                            }
                                            if (fieldapiarraynew[i].split('¤¤')[1] == 'date' || fieldapiarraynew[i].split('¤¤')[1] == 'datetime') {
                                                ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]] = dateappendString;
                                            }
                                        }

                                    }

                                    if (fieldapiarraynew[i].split('¤¤')[1] == 'reference') {
                                        if (fieldapiarraynew[i].split('¤¤')[0] == 'OwnerId') {
                                            RelationName = '';
                                            RelationName = ObjrecVal["Owner"]["Name"];
                                        }
                                        if (fieldapiarraynew[i].split('¤¤')[0].indexOf('__c') > -1 && isCustomRefrence == true) {
                                            actvityId = ObjrecVal['Id'];
                                            RelationName = '';
                                        }
                                        if (fieldapiarraynew[i].split('¤¤')[0] == 'WhoId') {
                                            RelationName = nameField['text'];
                                            nameCounts = nameField['extra'];
                                        }

                                    }
                                    //condition added to show task subtype field on compact layout.
                                    if (fieldapiarraynew[i].split('¤¤')[0] == 'TaskSubtype' || fieldapiarraynew[i].split('¤¤')[0] == 'EventSubtype') {
                                        if (tskval["objOpenActivity"] != undefined || tskval["objActHistory"] != undefined) {
                                            fieldapiarraynew[i] = 'ActivitySubtype' + '¤¤' + 'string';
                                        }

                                    }

                                    if ((fieldapiarraynew[i].split('¤¤')[0] == 'IsRecurrence' || fieldapiarraynew[i].split('¤¤')[0] == 'RecurrenceRegeneratedType') && ((tskval["objOpenActivity"] != undefined) || (tskval["objActHistory"] != undefined))) {

                                        ObjrecVal = taskval1;
                                    }

                                    if ((fieldapiarraynew[i].split('¤¤')[1] == 'phone') && (langlocale == "en-US" || langlocale == "en-CA")) {
                                        var phonevalue = ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]];

                                        if ((!isNaN(phonevalue)) && phonevalue != undefined && phonevalue != null) {
                                            if (phonevalue.length == 10 && (!phonevalue.startsWith('1'))) {
                                                var s2 = ("" + phonevalue).replace(/\D/g, '');
                                                var m = s2.match(/^(\d{3})(\d{3})(\d{4})$/);
                                                if (m != null) {
                                                    m = "(" + m[1] + ") " + m[2] + "-" + m[3];
                                                    ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]] = m;

                                                }
                                            }
                                            else if (phonevalue.length == 11 && (phonevalue.startsWith('1'))) {
                                                phonevalue = phonevalue.substring(0, 10);
                                                var s2 = ("" + phonevalue).replace(/\D/g, '');
                                                var m = s2.match(/^(\d{3})(\d{3})(\d{4})$/);
                                                if (m != null) {
                                                    m = "(" + m[1] + ") " + m[2] + "-" + m[3];
                                                    ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]] = m;
                                                }
                                            }
                                        }

                                    }
                                    //do fixes to handle percent field formatting on basis of locale
                                    if (fieldapiarraynew[i].split('¤¤')[1] == 'percent' && ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]] != undefined) {
                                        var perval = '';
                                        perval = String((ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]]));
                                        var percentvalue = parseFloat(ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]]).toFixed(2);
                                        var n1 = parseFloat(percentvalue);
                                        var num = n1.toLocaleString(langlocale);
                                        if (langlocale == "de-DE" || langlocale == "fr-FR") {
                                            if (perval.indexOf('.') == -1) {
                                                num = num + ',00' + '%';
                                            }
                                            else {
                                                num = num + '%';
                                            }

                                        } else {
                                            if (perval.indexOf('.') == -1) {
                                                num = num + '.00' + '%';
                                            }
                                            else {
                                                num = num + '%';
                                            }

                                        }

                                        ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]] = num;
                                    }

                                }

                                if (fieldapiarraynew[i].split('¤¤')[0] == 'Related_Associations__c') {
                                    if (ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]] != null && ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]] != '') {
                                        relatedassociationsids = ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]].split(',');
                                    }
                                }

                                if ((fieldapiarraynew[i].split('¤¤')[0] == "RelationId" || fieldapiarraynew[i].split('¤¤')[0] == "RelationAddress")) {

                                    if (ToaddressContactlength >= 1) {
                                        toaddresslength = ' +' + ToaddressContactlength + ' More';
                                    }
                                }
                                if (fieldapiarraynew[i].split('¤¤')[0] == "recordTypeName") {
                                    OBjrecvalnew = ObjrecVal;
                                    ObjrecVal = tskval;
                                }
                                let recValue = ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]];
                                let recValCond = fieldapiarraynew[i].split('¤¤')[0]; // Bugid-00025361 Issue compact layout field is not showing ,so changes condition, Fixed by Anirudh Raturi in AA v3.0 on 10-02-2021
                                if (fieldapiarraynew[i].split('¤¤')[0] == 'WhoId' && nameField['id'] != '') {
                                    recValue = nameField['id'];
                                }
                                if (recValCond != null && recValCond != undefined && (recValCond != '' || recValCond == false) && (recValCond != "null")) {  // Bugid-00025361, Issue compact layout field is not showing ,so changes condition, Fixed by Anirudh Raturi in AA v3.0 on 10-02-2021
                                    Finalfieldsarray.push({
                                        label: fieldlabelsarraynew[i],             //label
                                        api: fieldapiarraynew[i].split('¤¤')[0],    //fieldapi name
                                        fielddatatype: fielddatatypearray[i],        //key1 datatype
                                        value: recValue,  //record value
                                        recName: RelationName,
                                        isEmail: isEmail,
                                        actvityId: actvityId,
                                        relatedAssociationIds: relatedassociationsids,
                                        dateappendstr: dateappendString,
                                        emailaddresses: toaddresslength,
                                        isCustomRefrence: isCustomRefrence,
                                        nameCounts: nameCounts

                                    });

                                    isFirstfield = false;
                                }
                                if (fieldlabelsarraynew[i] == "From Address" || fieldlabelsarraynew[i] == "To Address" || fieldlabelsarraynew[i] == 'BCC Address' || fieldlabelsarraynew[i] == 'Cc Address') {
                                    if (fieldlabelsarraynew[i] == "To Address") {
                                        fieldapiarraynew[i] = "ToAddress¤¤string";
                                    }
                                    if (fieldlabelsarraynew[i] == 'BCC Address') {
                                        fieldapiarraynew[i] = "BccAddress¤¤string";
                                    }
                                    if (fieldlabelsarraynew[i] == 'CC Address') {
                                        fieldapiarraynew[i] = "CcAddress¤¤string";
                                    }

                                    toaddresslength = '';
                                    ObjrecVal = tskval["objEmail"];
                                }

                                if (fieldapiarraynew[i].split('¤¤')[0] == "recordTypeName") {
                                    ObjrecVal = OBjrecvalnew;
                                }

                                if (fieldapiarraynew[i].split('¤¤')[0] == 'ActivitySubtype') {
                                    if (ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]] == 'Task') {
                                        fieldapiarraynew[i] = 'TaskSubtype' + '¤¤' + 'string';
                                    }
                                    else if (ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]] == 'Event') {
                                        fieldapiarraynew[i] = 'EventSubtype' + '¤¤' + 'string';
                                    }


                                }
                                if (fieldapiarraynew[i].split('¤¤')[0] == 'IsRecurrence' || fieldapiarraynew[i].split('¤¤')[0] == 'RecurrenceRegeneratedType') {
                                    if (tskval["objOpenActivity"] != undefined) {
                                        ObjrecVal = tskval["objOpenActivity"];
                                    } else if (tskval["objActHistory"] != undefined) {
                                        ObjrecVal = tskval["objActHistory"];
                                    }

                                }
                                if (fieldapiarraynew[i].split('¤¤')[1] == 'date' || fieldapiarraynew[i].split('¤¤')[1] == 'datetime') {
                                    ObjrecVal[fieldapiarraynew[i].split('¤¤')[0]] = previousdate;
                                }


                            }
                        }
                        if (count == 6) {
                            break;
                        }
                        else {
                            count++;
                        }
                    }

                    component.set('v.fieldsapisarray', fieldapiarray);  // list of fields api array
                    component.set('v.finaldataarray', Finalfieldsarray);  // list of fields api along with lable as key value


                }
            }
            else {
                var errors = response.getError();
                $A.log('Error Details ' + errors);
                if (errors || errors[0].message) {
                    // console.log('Error Details '+errors[0].message);
                }

            }
        });
        $A.enqueueAction(action);
    }

})