import { LightningElement, api, track, wire } from 'lwc';
import staImageIcon from '@salesforce/resourceUrl/DR_CRMFinal';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { publish, MessageContext } from 'lightning/messageService';
import connectionMsg from "@salesforce/messageChannel/connectionChannel__c";
import { NavigationMixin } from 'lightning/navigation';
export default class connectionwidgetlwc extends NavigationMixin(LightningElement) {
    //Added by Lakshya on 20210630 as per CR to hide/show image panel if "Image Field" design attribute value is absent/present
    @api
    isImageFieldPresent;
    @api
    record;
    @api
    isNameLink = false;
    @api
    maxRow;
    @api
    uniqueid;
    @api
    showTouchpoint;
    @api title;
    @api
    hidelinks;
    @track rowData = [];
    @api
    flexipageRegionWidth;
    @api
    isThreeColLayout = false;
    renderComp = false;
    imageUrl;
    linkList;
    @api
    callingContext = 'ConnectionCmp';
    @track
    starImage = staImageIcon + '/DR_CRMFinal/images/icon_star.png';
    @wire(MessageContext)
    messageContext;
    //Sets the final data onto the component
    connectedCallback() {
        console.log('record ->' + JSON.stringify(this.record));
        if (this.record.imageUrl) {
            let cmp = this;
            this.imageExists(cmp, this.record.imageUrl, function (exists) {
                if (!exists) {
                    cmp.record.imageUrl = undefined;
                }
            });
        }
        debugger;
        let hyperLinks = this.record.hyperlinks ? this.record.hyperlinks.split(',') : [''];
        if (hyperLinks) {
            let nameApi = hyperLinks.findIndex(val => val.split(':')[0].toLowerCase() == 'name');
            if (nameApi > -1) {
                this.isNameLink = true;
            }
        }
        let currentRows = this.record.rows;
        if (this.record.rows.length < this.maxRow) {

            let diff = this.maxRow - this.record.rows.length;
            console.log('diff ' + diff);
            let dummy = new Array(diff).fill(diff);
            currentRows = [...currentRows, ...dummy];
        }
        this.rowData = currentRows;
        if (this.record.Link_Label) {
            let links = [];
            let link = this.record.Link_Label;
            let count = 0;
            for (let val of link) {
                if (val.title != '') {
                    let iconName = '';
                    if (val.IconLink && val.IconLink.includes(':')) {
                        iconName = val.IconLink;
                    }
                    if (val.url != undefined && val.url != '') {
                        links.push({
                            'label': val.title,
                            'index': count++,
                            'type': 'url',
                            'id': val.url.replace('#Id#', this.record.id),
                            'iconUrl': iconName ? '' : val.IconLink,
                            'iconName': iconName,
                            'cssClass': (count % 2 == 0 ? 'slds-col slds-size_7-of-12 slds-p-left_large slds-truncate' : 'slds-col slds-size_5-of-12 slds-p-left_large slds-truncate')
                        });
                    } else if (val.componentDef != '') {
                        links.push({
                            'label': val.title,
                            'index': count++,
                            'type': 'cmp',
                            'iconUrl': iconName ? '' : val.IconLink,
                            'iconName': iconName,
                            'componentDef': val.componentDef,
                            'componentAttributes': JSON.parse(JSON.stringify(val.componentAttributes).replace('#Id#', this.record.id)),
                            'cssClass': (count % 2 == 0 ? 'slds-col slds-size_5-of-12 slds-p-left_small slds-truncate' : 'slds-col slds-size_7-of-12 slds-p-left_small slds-truncate')
                        });
                    }
                }
            }
            this.linkList = links;
        }
        this.renderComp = true;
    }
    //Added disableConnectionLink() & disableIcon by Lakshya on 20210224 1710 for making Connections link disabled for 0 touchpoints
    //Enables/disables Connections Link based on touchpoints count
    get disableConnectionLink(){
        return (this.touchpointsCount == 0);
    }
    get connectionStyle(){
        let style="slds-grid slds-wrap cls_ColumnFooter slds-var-p-horizontal_medium slds-var-p-vertical_x-small slds-border_bottom";
        return style + ((this.touchpointsCount == 0) ? " cls_ColumnFooter_disabled" : "");
    }
    get touchpointsCount() {
        return this.record.touchpoints != undefined ? this.record.touchpoints.length : 0;
    }
    get isContact() {
        return this.record.parentObjName == 'Contact';
    }
    get recordId() {
        return this.record.id;
    }
    get imageStyleClass() {
        return 'clsImgRound';
    }
    get imageGridClass() {
        return this.isThreeColLayout == true ? 'slds-col slds-size_3-of-12 slds-text-align_center slds-var-p-vertical_medium' : 'slds-col slds-size_2-of-12 slds-text-align_center slds-var-p-vertical_medium';
    }
    get dataGridClass() {
        var className;
        if (this.isThreeColLayout == true) {
            //Modified below data by Lakshya on 20210630 as per CR to hide/show image panel if "Image Field" design attribute value is absent/present
            //Before : slds-col slds-size_9-of-12 slds-var-p-vertical_medium
            className = 'slds-col slds-var-p-vertical_medium' + (this.isImageFieldPresent ? ' slds-size_9-of-12' : ' slds-size_12-of-12');

        } else {
            //Modified below data by Lakshya on 20210630 as per CR to hide/show image panel if "Image Field" design attribute value is absent/present
            //Before : 'slds-col slds-size_10-of-12 slds-var-p-vertical_medium' + (this.title ? ' slds-p-left_small ' : '')
            className = 'slds-col slds-var-p-vertical_medium' + (this.title ? ' slds-p-left_small ' : '') + (this.isImageFieldPresent ? ' slds-size_10-of-12' : ' slds-size_12-of-12');
        }
        return className;
    }
    get descriptionClass() {
        let classtoreturn = 'slds-grid slds-wrap cls_description ' + (this.isThreeColLayout == true ? '' : '');
        return classtoreturn;
    }
    get styleClass() {
        return 'color:' + this.record.highlightcolorMapping.split(':')[0] + ' !important;background-color:' + this.record.highlightcolorMapping.split(':')[1] + ' !important;pointer-events:none !important;';
    }
    get rows() {
        let rows = JSON.parse(JSON.stringify(this.rowData));
        try {
            let hyperLinks = this.record.hyperlinks ? this.record.hyperlinks.split(',') : [''];
            rows.forEach((item, index) => {
                let isLink = hyperLinks.findIndex(val => val.split(':')[0].toLowerCase() == item.apiName.toLowerCase());
                if (isLink > -1) {
                    let idField = hyperLinks[isLink].split(':')[1] != undefined ? hyperLinks[isLink].split(':')[1] : hyperLinks[isLink].split(':')[0];
                    if (idField != '' && idField != undefined) {
                        if (idField.toLowerCase() == 'id') {
                            item.id = this.record.id;
                            item.isLookup = true;
                        } else {
                            let idExist = rows.findIndex(rowVal => rowVal.apiName.toLowerCase() == idField.toLowerCase());
                            if (idExist > -1 && rows[idExist].id) {
                                item.id = rows[idExist].id;
                                item.isLookup = true;
                            } else {
                                item.isDefault = true;
                            }
                        }
                    }
                } else if (item.fieldType == 'EMAIL') {
                    item.isEmail = true;
                } else if (item.fieldType == 'CURRENCY') {
                    item.isCurrency = true;
                } else if (item.value) {
                    item.isDefault = true;
                }
                //Added (this.isImageFieldPresent ? '' : ' slds-var-p-left_large') by Lakshya on 20210630 as per CR to hide/show image panel if "Image Field" design attribute value is absent/present
                item.cssClass = (index % 2 == 0 ? 'slds-col slds-large-size_6-of-12 slds-small-size_1-of-1' : 'slds-col slds-large-size_6-of-12 slds-small-size_1-of-1 slds-p-left_small') + (this.isImageFieldPresent ? '' : ' slds-var-p-left_large');
            });
        } catch (err) {
            console.log('rows error -> ' + err.message);
        }
        return rows;
    }
    //Added by Lakshya on 20210630 as per CR to hide/show image panel if "Image Field" design attribute value is absent/present
    get recordNameCss(){
        return 'slds-truncate slds-text-heading_small' + (this.isImageFieldPresent ? '' : ' slds-var-p-left_large');
    }
    /*When clicked, forms the data to be displayed in the Board Edge modal window
     *and passes the paylod to the connections parent component through message channels
     */
    handleshowBoardEdge(event) {
        let currentIndex = event.currentTarget.dataset.variablename;
        let linkList = this.linkList;
        if (linkList[currentIndex] && linkList[currentIndex].type == 'url') {
            console.log('linkList[currentIndex].id --> ' + linkList[currentIndex].id);
            const payload = {
                source: "url",
                messageBody: {
                    url: linkList[currentIndex].id,
                    uniqueId: this.uniqueid,
                    record: this.record,
                    maxRow: this.maxRow
                }
            }
            publish(this.messageContext, connectionMsg, payload);
            // window.open(linkList[currentIndex].id, "_blank");
        } else if (linkList[currentIndex] && linkList[currentIndex].type == 'cmp') {
            let componentName = linkList[currentIndex].componentDef;
            let payloadobj = linkList[currentIndex].componentAttributes;
            const payload = {
                source: "ShowBoardEdge",
                messageBody: {
                    componentName: componentName,
                    payloadobj: payloadobj,
                    uniqueId: this.uniqueid,
                    record: this.record,
                    maxRow: this.maxRow
                }
            };
            publish(this.messageContext, connectionMsg, payload);
        }
        event.stopPropagation();
        event.preventDefault();
    }
    /*When clicked, forms the data to be displayed in the SDG modal window
     *and passes the paylod to the connections parent component through message channels
     */
    handleshowLinks(event) {
        if (this.record.connections != '' && this.touchpointsCount != 0) {
            let modalTitle = '';
            let popupTitle = this.record.popupTitle;
            if (popupTitle) {
                let apiName = popupTitle.substring(popupTitle.indexOf('<<') + 2, popupTitle.indexOf('>>')).trim();
                console.log('apiName' + apiName);
                if (apiName.toLowerCase() == 'name') {
                    popupTitle = popupTitle.replace(apiName, this.record.name);
                    modalTitle = popupTitle.replace(/</gi, '').replace(/>/gi, '');
                } else {
                    let apiExist = this.rows.findIndex(val => val.apiName.toLowerCase() == apiName.toLowerCase());
                    if (apiExist > -1) {
                        popupTitle = popupTitle.replace(apiName, this.rows[apiExist].value);
                        modalTitle = popupTitle.replace(/</gi, '').replace(/>/gi, '');
                    } else {
                        modalTitle = popupTitle;
                    }

                }
            } else {
                modalTitle = popupTitle;
            }
            const payload = {
                source: "OpenSdg",
                messageBody: {
                    touchpoints: this.record.touchpoints,
                    configuration: this.record.connections,
                    modalTitle: modalTitle,
                    uniqueId: this.uniqueid,
                    record: this.record,
                    maxRow: this.maxRow
                }
            };
            publish(this.messageContext, connectionMsg, payload);
        }
        event.stopPropagation();
        event.preventDefault();
    }
    //Checks if image URL exists or, not
    imageExists(cmp, url, callback) {
        var img = new Image();
        img.onload = function () { callback(true); };
        img.onerror = function () { callback(false); };
        img.src = url;
    }
    //Displays a significant message based on the toast type at the top of the view
    showToast(title, message, variant) {
        const event = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant
        });
        this.dispatchEvent(event);
    }
    //Navigates to the specified URL
    handleNavigateTo(event) {
        let url = '/' + event.currentTarget.dataset.url;
        console.log('entered' + url);
        this[NavigationMixin.Navigate]({
            "type": "standard__webPage",
            "attributes": {
                "url": url
            }
        });
    }
}