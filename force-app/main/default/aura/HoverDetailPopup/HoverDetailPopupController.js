/*********************************************************************************
** Module Name : HoverDetailPopup
** Description : This opens when hover on any lookup in Activity Timeline.
** Organization : Navatar Group
** Revision History:-
** Project :- ActivityAssociations 
** Version Date(YYYY-MM-DD)       Author  Description of Action
** 2.0     2018-04-25             Qadir   This opens when hover on any lookup in Activity Timeline.
*********************************************************************************/
({
    doInit: function (component, event, helper) {
        let device = $A.get("$Browser.formFactor");
        let isPhone = $A.get("$Browser.isPhone");
        let isPhoneDevice = isPhone && device == 'PHONE';
        component.set("v.isPhoneDevice", isPhoneDevice);
        var callingContext = component.get("v.callingContext");
        component.set("v.isTimeOutDone", true);
        component.set("v.topPopup", false);
        component.set("v.leftPopup", false);
        component.set("v.topleftPopup", false);
        component.set("v.toprightPopup", false);
        // To store record Id
        var recId = "";
        recId = component.get("v.recId");
        // To store Activity Id
        var activityId = component.get("v.activityId");
        document.getElementById('hoverPopup' + callingContext + recId + activityId).style.left = "unset";
        if (component.get("v.pastrecId") != recId) {
            var list = document.getElementById('taskId' + callingContext + recId + activityId);
            for (var i = 0; i < list.childNodes.length; i++) {
                list.innerHTML = '';
            }
            var list1 = document.getElementById('ulId' + callingContext + recId + activityId);
            for (var i = 0; i < list1.childNodes.length; i++) {
                list1.innerHTML = '';
            }
            var action = component.get("c.json");
            action.setParams({
                "recordId": recId,
            });
            action.setCallback(this, function (response) {
                //alert('callback');
                if (response.getState() == "SUCCESS") {
                    var allValues = response.getReturnValue();
                    component.set("v.sObjectLst", allValues);
                    component.set("v.pastrecId", recId);
                    var count = 0;
                    for (var key in allValues) {
                        if (key != 'error¤') {
                            var fldapiAndType = key.split('<@>');
                            var elementID = document.getElementById('ulId' + callingContext + recId + activityId);
                            if (component.get("v.executeClass")) {
                                if (fldapiAndType[5].toLowerCase() == "user")
                                    elementID.setAttribute("style", "border-top: 1px;top: 6px;position: relative;padding: .5rem;border-top-style: solid;border-top-color: rgb(221, 219, 218);");
                                var userTitle = fldapiAndType[5].toLowerCase() + fldapiAndType[0].toLowerCase();
                                //Added 6 instead of 4 fields condition by shashank for bug # 00029454
                                if (fldapiAndType[2] != "reference" && fldapiAndType[0] != "Name" && fldapiAndType[2] != "url" && fldapiAndType[2] != "email" && count <= 6 && count != 0 && userTitle != "usertitle") {
                                    var li = document.createElement("li");
                                    li.setAttribute("class", "slds-grid slds-grid--vertical slds-size_1-of-2 slds-p-bottom_small");
                                    li.setAttribute("style", "line-height: 1.5;");
                                    elementID.appendChild(li);
                                    var span1 = document.createElement("span");
                                    span1.setAttribute("class", "slds-text-title slds-p-bottom_x-small slds-truncate");
                                    span1.setAttribute("style", "font-size: 0.8125rem !important;");
                                    span1.setAttribute("title", fldapiAndType[1]);
                                    span1.innerHTML = fldapiAndType[1];
                                    li.appendChild(span1);
                                    if (fldapiAndType[2] == "boolean") {
                                        if (allValues[key] == "true") {
                                            var div = document.createElement("div");
                                            div.setAttribute("class", "slds-item--detail slds-truncate recordCell");
                                            var span = document.createElement("span");
                                            span.setAttribute("class", "uiImage uiOutputCheckbox");
                                            var img = document.createElement("img");
                                            img.setAttribute("class", "checked");
                                            img.setAttribute("src", "/auraFW/resources/aura/s.gif");
                                            img.setAttribute("alt", "True");
                                            span.appendChild(img);
                                            div.appendChild(span);
                                            li.appendChild(div);
                                        }
                                        else if (allValues[key] == "false") {
                                            var div = document.createElement("div");
                                            div.setAttribute("class", "slds-item--detail slds-truncate recordCell");
                                            var span = document.createElement("span");
                                            span.setAttribute("class", "uiImage uiOutputCheckbox");
                                            var img = document.createElement("img");
                                            img.setAttribute("class", "unchecked");
                                            img.setAttribute("src", "/auraFW/resources/aura/s.gif");
                                            img.setAttribute("alt", "True");
                                            span.appendChild(img);
                                            div.appendChild(span);
                                            li.appendChild(div);
                                        }
                                    }
                                    else if (fldapiAndType[2] == "address") {
                                        var span2 = document.createElement("span");
                                        span2.setAttribute("class", "slds-text-body_medium ");
                                        span2.setAttribute("style", "font-size: 0.8125rem !important;color: rgb(62, 62, 60);");
                                        span2.innerHTML = allValues[key];
                                        li.appendChild(span2);
                                    }
                                    else if (fldapiAndType[2] == "currency" && allValues[key] != '') {
                                        var currencyform = allValues[key].split('<@>');
                                        var finalAmount = parseFloat(currencyform[2]).toLocaleString(currencyform[1].replace('_', '-'), { style: 'currency', currency: currencyform[0] });
                                        var span2 = document.createElement("span");
                                        span2.setAttribute("class", "slds-text-body_medium slds-truncate");
                                        span2.setAttribute("style", "font-size: 0.8125rem !important;color: rgb(62, 62, 60);");
                                        span2.innerHTML = finalAmount;
                                        li.appendChild(span2);
                                    }
                                    else {
                                        var span2 = document.createElement("span");
                                        span2.setAttribute("class", "slds-text-body_medium slds-truncate");
                                        span2.setAttribute("style", "font-size: 0.8125rem !important;color: rgb(62, 62, 60);");
                                        span2.innerHTML = allValues[key];
                                        li.appendChild(span2);
                                    }
                                    count++;
                                }
                                //Added 6 instead of 4 fields condition by shashank for bug # 00029454
                                else if ((fldapiAndType[2] == "url" || fldapiAndType[2] == "email") && count <= 6 && count != 0 && userTitle != "usertitle") {
                                    var li = document.createElement("li");
                                    li.setAttribute("class", "slds-grid slds-grid--vertical slds-size_1-of-2 slds-p-bottom_small slds-truncate");
                                    elementID.appendChild(li);
                                    var span1 = document.createElement("span");
                                    span1.setAttribute("class", "slds-text-title slds-p-bottom_x-small slds-truncate");
                                    span1.setAttribute("style", "font-size: 0.8125rem !important;");
                                    span1.setAttribute("title", fldapiAndType[1]);
                                    span1.innerHTML = fldapiAndType[1];
                                    li.appendChild(span1);
                                    var span2 = document.createElement("span");
                                    span2.setAttribute("class", "slds-text-body_medium slds-truncate");
                                    span2.setAttribute("style", "font-size: 0.8125rem !important;");
                                    li.appendChild(span2);
                                    var aTag = document.createElement("a");
                                    if (fldapiAndType[2] == "email") {
                                        aTag.setAttribute("href", "mailto:" + allValues[key]);
                                        aTag.setAttribute("title", allValues[key]);
                                    }
                                    else {
                                        aTag.setAttribute("href", allValues[key]);
                                        aTag.setAttribute("title", allValues[key]);
                                        aTag.setAttribute("target", "__blank");
                                    }
                                    aTag.setAttribute("style", "border:0");
                                    aTag.setAttribute("class", "underlinecss");
                                    aTag.innerHTML = allValues[key];
                                    span2.appendChild(aTag);
                                    count++;
                                }
                                //Added 6 instead of 4 fields condition by shashank for bug # 00029454
                                else if ((fldapiAndType[0] == "Name" || fldapiAndType[2] == "reference") && count <= 6 && count != 0 && userTitle != "usertitle") {
                                    var recvalues = allValues[key].split('<@>');
                                    var li = document.createElement("li");
                                    li.setAttribute("class", "slds-grid slds-grid--vertical slds-size_1-of-2 slds-p-bottom_small slds-truncate");
                                    li.setAttribute("style", "line-height: 1.5;");
                                    elementID.appendChild(li);
                                    var span1 = document.createElement("span");
                                    span1.setAttribute("class", "slds-text-title slds-p-bottom_x-small slds-truncate");
                                    span1.setAttribute("style", "font-size: 0.8125rem !important;");
                                    if (fldapiAndType[0] == 'OwnerId' > -1) {
                                        span1.innerHTML = fldapiAndType[1].replace('ID', '');
                                        span1.setAttribute("title", fldapiAndType[1].replace('ID', ''));
                                    }
                                    else if (fldapiAndType[0].indexOf('__c') > -1) {
                                        span1.setAttribute("title", fldapiAndType[1]);
                                        span1.innerHTML = fldapiAndType[1];
                                    }
                                    else if (fldapiAndType[0].toLowerCase() == "createdbyid" || fldapiAndType[0].toLowerCase() == "lastmodifiedbyid") {
                                        span1.innerHTML = fldapiAndType[1].replace('ID', '');
                                        span1.setAttribute("title", fldapiAndType[1].replace('ID', ''));
                                    }
                                    else {
                                        span1.innerHTML = fldapiAndType[1].replace('ID', 'Name');
                                        span1.setAttribute("title", fldapiAndType[1].replace('ID', 'Name'));
                                    }
                                    li.appendChild(span1);
                                    var span2 = document.createElement("span");
                                    span2.setAttribute("class", "slds-text-body_medium slds-truncate");
                                    span2.setAttribute("style", "font-size: 0.8125rem !important;");
                                    li.appendChild(span2);
                                    var aTag = document.createElement("a");
                                    if (fldapiAndType[0] == "Name") {
                                        aTag.setAttribute("href", "/" + recId);
                                    }
                                    else {
                                        aTag.setAttribute("href", "/" + recvalues[1]);
                                    }
                                    aTag.setAttribute("title", recvalues[0]);
                                    aTag.setAttribute("style", "border:0");
                                    aTag.setAttribute("class", "underlinecss");
                                    if (fldapiAndType[0].toLowerCase() == "createdbyid" || fldapiAndType[0].toLowerCase() == "lastmodifiedbyid") {
                                        aTag.innerHTML = recvalues[0];
                                        var span3 = document.createElement("span");
                                        span3.innerHTML = ', ' + recvalues[2];
                                        span3.setAttribute("style", "font-size: 0.8125rem !important;color: rgb(62, 62, 60);");
                                        span2.appendChild(aTag);
                                        span2.appendChild(span3);
                                    }
                                    else if (fldapiAndType[0].toLowerCase() == "recordtypeid") {
                                        var span4 = document.createElement("span");
                                        span4.innerHTML = recvalues[0];
                                        span2.appendChild(span4);
                                    }
                                    else {
                                        aTag.innerHTML = recvalues[0];
                                        span2.appendChild(aTag);
                                    }
                                    count++;
                                }
                                else if (count == 0) {
                                    var span = document.createElement("span");
                                    if ((fldapiAndType[2] == "reference" || fldapiAndType[0].toLowerCase() == 'name' || fldapiAndType[2] == "url" || fldapiAndType[2] == "email") && fldapiAndType[0].toLowerCase() != "recordtypeid") {
                                        var a = document.createElement("a");
                                        var spanTitle = document.createElement("span");
                                        if (allValues[key].indexOf('<@>') > -1) {
                                            var headerValue = allValues[key].split('<@>');
                                            a.innerHTML = headerValue[0];
                                            a.setAttribute("class", "underlinecss");
                                            a.setAttribute("title", headerValue[0]);
                                            a.setAttribute("href", "/" + headerValue[1]);
                                        }
                                        else {
                                            a.innerHTML = allValues[key];
                                            a.setAttribute("class", "underlinecss");
                                            a.setAttribute("title", allValues[key]);
                                            if (fldapiAndType[2] == "email") {
                                                a.setAttribute("href", "mailto:" + allValues[key]);

                                            }
                                            else if (fldapiAndType[2] == "url") {
                                                a.setAttribute("href", allValues[key]);
                                                a.setAttribute("target", "__blank");
                                            }
                                            else {
                                                a.setAttribute("href", "/" + recId);
                                            }
                                        }
                                        var img = document.createElement("img");
                                        if (fldapiAndType[5].toLowerCase() == 'user') {
                                            if (fldapiAndType[6].indexOf('005/T') > -1) {
                                                img.setAttribute("src", "/_slds/images/themes/lightning_blue/lightning_blue_profile_avatar_96.png");
                                            }
                                            else {
                                                img.setAttribute("src", fldapiAndType[6]);
                                            }
                                            a.setAttribute("style", "font-size:1.25rem !important;margin-left: 13px;border:0;color: rgb(0, 95, 178);font-weight: 300;font-size: 24px;word-wrap: break-word;line-height: 1.25;");
                                            img.setAttribute("style", "width: 3.125rem;height: 3.125rem;border-radius: 50%;");
                                            spanTitle.innerHTML = headerValue[2];
                                            spanTitle.setAttribute("style", "right: 91px;top: 19px;position: relative;color: rgb(62, 62, 60);");
                                        }
                                        else {
                                            a.setAttribute("style", "font-size:24px !important;margin-left: 13px;border:0;color: rgb(0, 95, 178);font-weight: 300;font-size: 24px;word-wrap: break-word;line-height: 1.25;");
                                            img.setAttribute("style", "width: 3.125rem;height: 3.125rem;border-radius: .25rem;background:" + fldapiAndType[3]);
                                            img.setAttribute("src", fldapiAndType[4]);
                                        }
                                        var elementID1 = document.getElementById('taskId' + callingContext + recId + activityId);
                                        span.appendChild(a);
                                        elementID1.appendChild(img);
                                        elementID1.appendChild(span);
                                        if (headerValue != undefined) {
                                            if (headerValue[2] != "null")
                                                elementID1.appendChild(spanTitle);
                                        }
                                    }
                                    else {
                                        var spanH1 = document.createElement("span");
                                        spanH1.innerHTML = allValues[key];
                                        var img = document.createElement("img");
                                        if (fldapiAndType[5].toLowerCase() == 'user') {
                                            if (fldapiAndType[6].indexOf('005/T') > -1) {
                                                img.setAttribute("src", "/_slds/images/themes/lightning_blue/lightning_blue_profile_avatar_96.png");
                                            }
                                            else {
                                                img.setAttribute("src", fldapiAndType[6]);
                                            }
                                            spanH1.setAttribute("style", "font-size:1.25rem !important;margin-left: 13px;color: rgb(62, 62, 60);border:0;font-weight: 300;font-size: 24px;word-wrap: break-word;line-height: 1.25;");
                                            img.setAttribute("style", "width: 3.125rem;height: 3.125rem;border-radius: 50%;");
                                        }
                                        else {
                                            spanH1.setAttribute("style", "font-size:24px !important;margin-left: 13px;color: rgb(62, 62, 60);border:0;font-weight: 300;font-size: 24px;word-wrap: break-word;line-height: 1.25;");
                                            img.setAttribute("style", "width: 3.125rem;height: 3.125rem;border-radius: .25rem;background:" + fldapiAndType[3]);
                                            img.setAttribute("src", fldapiAndType[4]);
                                        }
                                        var elementID1 = document.getElementById('taskId' + callingContext + recId + activityId);
                                        span.appendChild(spanH1);
                                        elementID1.appendChild(img);
                                        elementID1.appendChild(span);
                                    }
                                    count++;
                                }
                            }
                        }
                        else {
                            var elementID2 = document.getElementById('ulId' + callingContext + recId + activityId);
                            span = document.createElement("span");
                            span.innerHTML = allValues[key];
                            elementID2.appendChild(span);
                        }
                    }
                }
                component.set("v.isRefrence", true);
                component.set("v.executeClass", false);
                var hoverId1 = document.getElementById('hoverPopup' + callingContext + recId + activityId);
                hoverId1.style.minHeight = "auto";
                var hoverIdwidth1 = hoverId1.clientHeight;
                if (hoverId1.classList.contains('slds-nubbin_bottom')) {
                    if (hoverIdwidth1 > 66) {
                        var tempheight = (hoverIdwidth1 - 66);
                        var finalheight1 = tempheight + 80;
                        hoverId1.style.top = "-" + finalheight1 + "px";
                    }
                    else {
                        hoverId1.style.top = "-80px";
                    }
                }
                else {
                    if (hoverIdwidth1 > 66) {
                        var tempheight = (hoverIdwidth1 - 66) / 2;
                        var finalheight1 = tempheight + 25;
                        hoverId1.style.top = "-" + finalheight1 + "px";
                    }
                    else {
                        hoverId1.style.top = "-25px";
                    }
                }
            });
            $A.enqueueAction(action);
        }
        //Added by shashank for bug # 00029472
        if (!component.get("v.isPhoneDevice")) {

            $(document).ready(function () {
                setTimeout(function () {
                    if (component.get("v.isTimeOutDone") == true) {
                        var hoverId = document.getElementById('hoverPopup' + callingContext + recId + activityId);
                        hoverId.classList.remove('demo');
                        hoverId.classList.add('demo1');
                        hoverId.style.top = "-25px";

                        var aWidth = document.getElementById('aWidth' + callingContext + recId + activityId);
                        var tempWidth = 0;
                        var finalWidth = 0;
                        var hoverIdwidth = hoverId.clientHeight;
                        var viewportOffset = hoverId.getBoundingClientRect();
                        var top = viewportOffset.top + hoverId.clientHeight;
                        var left = viewportOffset.left;
                        var right = viewportOffset.right;
                        var finalRight = viewportOffset.right + 380;
                        var w = window.innerWidth;
                        var h = window.innerHeight;
                        var popupHeightfinal;
                        console.log('client height ' + hoverId.clientHeight + ' - viewportOffset top ' + viewportOffset.top + ' -right' + viewportOffset.right + 'callingContext ' + callingContext);
                        if (component.get("v.fromTimeline")) {
                            popupHeightfinal = 97;
                            if (top > h && left < 0) {
                                component.set("v.topleftPopup", true);
                                if (hoverIdwidth > 66) {
                                    var tempheight = (hoverIdwidth - 66);
                                    var finalheight1 = tempheight + 80;
                                    hoverId.style.top = "-" + finalheight1 + "px";
                                }
                                else {
                                    hoverId.style.top = "-80px";
                                }

                            }
                            else if (top > h && finalRight > w) {
                                component.set("v.toprightPopup", true);
                                if (hoverIdwidth > 66) {
                                    var tempheight = (hoverIdwidth - 66);
                                    var finalheight1 = tempheight + 80;
                                    hoverId.style.top = "-" + finalheight1 + "px";
                                }
                                else {
                                    hoverId.style.top = "-80px";
                                }

                            }
                            else if (left < 0) {
                                component.set("v.leftPopup", true);
                                if (aWidth.offsetWidth > 82) {
                                    tempWidth = aWidth.offsetWidth - 82;
                                    finalWidth = tempWidth + popupHeightfinal;
                                    hoverId.style.left = finalWidth + "px";
                                }
                                else {
                                    tempWidth = 82 - aWidth.offsetWidth;
                                    finalWidth = popupHeightfinal - tempWidth;
                                    hoverId.style.left = finalWidth + "px";
                                }
                                if (hoverIdwidth > 66) {
                                    var tempheight = (hoverIdwidth - 66) / 2;
                                    var finalheight1 = tempheight + 25;
                                    hoverId.style.top = "-" + finalheight1 + "px";
                                }
                                else {
                                    hoverId.style.top = "-25px";
                                }
                            }
                            else if (top > h) {
                                component.set("v.topPopup", true);
                                if (hoverIdwidth > 66) {
                                    var tempheight = (hoverIdwidth - 66);
                                    var finalheight1 = tempheight + 80;
                                    hoverId.style.top = "-" + finalheight1 + "px";
                                }
                                else {
                                    hoverId.style.top = "-80px";
                                }
                            }
                            else {
                                component.set("v.topPopup", false);
                                component.set("v.leftPopup", false);
                                component.set("v.topleftPopup", false);
                                component.set("v.toprightPopup", false);
                                if (aWidth.offsetWidth > 82) {
                                    tempWidth = aWidth.offsetWidth - 82;
                                    finalWidth = tempWidth + popupHeightfinal;
                                    hoverId.style.right = finalWidth + "px";
                                }
                                else {
                                    tempWidth = 82 - aWidth.offsetWidth;
                                    finalWidth = popupHeightfinal - tempWidth;
                                    hoverId.style.right = finalWidth + "px";
                                }
                                var viewportOffset1 = hoverId.getBoundingClientRect();
                                if (viewportOffset1.left < 0) {
                                    component.set("v.leftPopup", true);
                                    if (aWidth.offsetWidth > 82) {
                                        tempWidth = aWidth.offsetWidth - 82;
                                        finalWidth = tempWidth + popupHeightfinal;
                                        hoverId.style.left = finalWidth + "px";
                                    }
                                    else {
                                        tempWidth = 82 - aWidth.offsetWidth;
                                        finalWidth = popupHeightfinal - tempWidth;
                                        hoverId.style.left = finalWidth + "px";
                                    }
                                }
                                if (hoverIdwidth > 66) {
                                    var tempheight = (hoverIdwidth - 66) / 2;
                                    var finalheight1 = tempheight + 25;
                                    hoverId.style.top = "-" + finalheight1 + "px";
                                }
                                else {
                                    hoverId.style.top = "-25px";
                                }
                            }
                        }
                        else {
                            if (top > h && left < 0) {
                                component.set("v.topleftPopup", true);
                                if (hoverIdwidth > 66) {
                                    var tempheight = (hoverIdwidth - 66);
                                    var finalheight1 = tempheight + 80;
                                    hoverId.style.top = "-" + finalheight1 + "px";
                                }
                                else {
                                    hoverId.style.top = "-80px";
                                }

                            }
                            else if (top > h && finalRight > w) {
                                component.set("v.toprightPopup", true);
                                if (hoverIdwidth > 66) {
                                    var tempheight = (hoverIdwidth - 66);
                                    var finalheight1 = tempheight + 80;
                                    hoverId.style.top = "-" + finalheight1 + "px";
                                }
                                else {
                                    hoverId.style.top = "-80px";
                                }

                            }
                            else if (left < 0) {
                                component.set("v.leftPopup", true);
                                hoverId.style.left = "99px";
                                if (hoverIdwidth > 66) {
                                    var tempheight = (hoverIdwidth - 66) / 2;
                                    var finalheight1 = tempheight + 25;
                                    hoverId.style.top = "-" + finalheight1 + "px";
                                }
                                else {
                                    hoverId.style.top = "-25px";
                                }
                            }
                            else if (top > h) {
                                component.set("v.topPopup", true);
                                if (hoverIdwidth > 66) {
                                    var tempheight = (hoverIdwidth - 66);
                                    var finalheight1 = tempheight + 80;
                                    hoverId.style.top = "-" + finalheight1 + "px";
                                }
                                else {
                                    hoverId.style.top = "-80px";
                                }
                            }
                            else {
                                component.set("v.topPopup", false);
                                component.set("v.leftPopup", false);
                                component.set("v.topleftPopup", false);
                                component.set("v.toprightPopup", false);

                                if (window.innerWidth > 1530 && window.innerWidth < 1540) {
                                    hoverId.style.right = "179px";
                                    hoverId.style.top = "-24px";
                                }
                                else if (window.innerWidth > 1915 && window.innerWidth < 1929) {
                                    hoverId.style.right = "237px";
                                    hoverId.style.top = "-24px";
                                }
                                else {
                                    hoverId.style.right = "155px";
                                }
                                var viewportOffset1 = hoverId.getBoundingClientRect();
                                if (viewportOffset1.left < 0) {
                                    component.set("v.leftPopup", true);
                                    hoverId.style.left = "99px";
                                }
                                if (hoverIdwidth > 66) {
                                    var tempheight = (hoverIdwidth - 66) / 2;
                                    var finalheight1 = tempheight + 25;
                                    hoverId.style.top = "-" + finalheight1 + "px";
                                }
                                else {
                                    hoverId.style.top = "-25px";
                                }
                            }
                        }
                        hoverId.classList.add('demo1');

                        $('#close' + callingContext + recId + activityId).click(function () {
                            hoverId.classList.remove('demo1');
                        });
                    }
                }, 400);
                $('#anchor' + callingContext + recId + activityId).mouseleave(function () {
                    component.set("v.isTimeOutDone", false);
                    var hoverId1 = document.getElementById('hoverPopup' + callingContext + recId + activityId);
                    hoverId1.classList.remove('demo1');
                });
            });

        }
    },
    navigateToRecordPage: function (component, event, helper) {
        $A.get("e.force:navigateToURL").setParams({
            "url": "/" + component.get("v.recId")
        }).fire();
    }
})