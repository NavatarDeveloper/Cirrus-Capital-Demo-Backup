import { LightningElement, api, track } from 'lwc';

import { helper } from './connectionsComponentLwcHelper.js';
import getInitData from '@salesforce/apex/ConnectionsController.fetchRelatedLists';
import getSubQueryRes from '@salesforce/apex/ConnectionsController.processSubQuery';
import getTouchpointRes from '@salesforce/apex/ConnectionsController.getTouchpoints';
import fetchSchema from '@salesforce/apex/ConnectionsController.SchemaFetcher';
export default class ConnectionsComponentLwc extends LightningElement {
    @api
    recordId;
    @api
    configuration;
    @api
    listOffset;
    @api
    uniqueId;
    @api
    flexipageRegionWidth;
    @api
    title;/*Modified by Anshika Ahuja for the Connection Title 17-6-21*/
    @track
    RelatedList = [];
    @track
    showComponent = false;
    @api
    showTouchpoint = false;
    connectionConfig = {};
    fullRelatedList = [];
    selectedMenuItemValue;
    isLoading = false;
    @api
    columnToShow = 2;
    enableViewMore = true;
    sortOrder = 'desc';
    pageRecordId = '';
    configObject;
    maxRowLength;
    typeVsIds;
    defaultColorMapping = '#b8ddfb:#3b6386';
    subQueries = [];
    subQuerIds = [];
    touchpointsIdSet = [];
    allProcessed = false;
    initResults;
    recordIdSet = [];
    touchpointIdMap;
    touchpointResponse = '';
    dataWrapper = [];
    resultData = [];

    get mainStyleClass() { /*Modified by Anshika Ahuja for the Connection Title 17-6-21*/
        return this.title ? 'margin:0 13px;' : '';
    }
    get outerStyleClass() {
        return this.title ? 'padding-bottom: 15px;' : '';
    }
    get viewMoreClass() {
        return this.RelatedList.length != this.fullRelatedList.length ? 'cls_viewAll' : 'cls_viewAll disabled'
    }
    get showNoRecordCard() {
        return this.showComponent && this.fullRelatedList.length == 0;
    }
    get widthClass() {
        let className = "slds-col slds-var-p-horizontal_small" + (this.flexipageRegionWidth == 'SMALL' ? ' slds-size_8-of-12 ' : ' slds-size_10-of-12');
        return className;
    }
    /*get typeClass() {
        return this.types && this.types.length > 0 ? 'slds-col  slds-var-p-left_xx-large' : 'slds-hide'
    }*/
    get childwidthClass() {
        let className = "slds-col borderClass slds-border_right" + (this.flexipageRegionWidth == 'SMALL' ? ' slds-size_12-of-12 ' : ' slds-size_6-of-12');
        return className;
    }
    get showData() {
        return this.allProcessed && this.RelatedList.length > 0;
    }
    get childList() {
        let RelatedList = [];
        let index = 0;
        for (let val of this.RelatedList) {
            let showBorder = this.columnToShow == 2 ? index % 2 == 0 : (this.columnToShow == 3 ? ((index + 1) % 3 != 0) : false);
            RelatedList.push({
                'value': val,
                className: "slds-col " + (showBorder || this.flexipageRegionWidth == 'SMALL' ? " borderClass slds-border_right " : "") + (this.flexipageRegionWidth == 'SMALL' ? ' slds-size_12-of-12 ' : ' slds-size_' + (12 / this.columnToShow) + '-of-12')
            });
            index++;
        }
        return RelatedList;
    }
    //Added by Lakshya on 20210630 as per CR to hide/show image panel if "Image Field" design attribute value is absent/present
    get isImageFieldPresent() {
        return this.configuration['Image Field'] != undefined || this.configuration['Image Field'] != null
    }
    getUrlParamValue(url, key) {
        return new URL(url).searchParams.get(key);
    }
    //Sets the layout of the tiles in the component
    connectedCallback() {
        this.columnToShow = this.columnToShow != undefined && this.columnToShow != '' ? parseInt(this.columnToShow) : 2;
        this.isThreeColLayout = this.flexipageRegionWidth != 'SMALL' && this.columnToShow == 3;
        this.pageRecordId = this.getUrlParamValue(window.location.href, 'c__recordId');
        try {
            this.prepareConfigdata();
        } catch (err) {
            console.log('err ' + err.message);
            //Replaced error msg with approved error msg by Lakshya on 20210623
            helper.showToast(this, 'Error while loading Connections component. Please check the setup.', 'Error!', 'error');
        }
    }
    //Sets the new no. of records to be displayed once View More is clicked
    handleViewMore() {
        var offset = this.listOffset != undefined ? this.listOffset : 12;
        let allDataList = this.fullRelatedList;
        let currentList = this.RelatedList;
        let newSize = currentList.length + offset;
        allDataList = allDataList.slice(0, newSize);
        this.RelatedList = allDataList;
    }
    //Prepares the initial main query
    prepareConfigdata() {
        let config = this.configuration;
        let firstField;
        let main_Query = config['Main Query'];
        if (main_Query) {
            if (config['Image Field'] && !main_Query.toLowerCase().includes(config['Image Field'].toLowerCase())) {
                let index = main_Query.toLowerCase().indexOf('from');
                main_Query = main_Query.substring(0, index) + ',' + config['Image Field'] + ' ' + main_Query.substring(index, main_Query.length);
            }
            if (config['Highlight Field'] && !main_Query.toLowerCase().includes(config['Highlight Field'].toLowerCase())) {
                let indice = main_Query.toLowerCase().indexOf('from');
                main_Query = main_Query.substring(0, indice) + ',' + config['Highlight Field'] + ' ' + main_Query.substring(indice, main_Query.length);

            }
            firstField = main_Query.substring(main_Query.toLowerCase().indexOf('select') + 6, main_Query.indexOf(',')).trim();
        }
        if (config['Sub Query']) {
            this.subQueries = config['Sub Query'] != undefined && config['Sub Query'] != '' ? config['Sub Query'].trim().split(';') : [];
        }
        console.log('Initial main_Query ' + main_Query);
        this.configObject = {
            'mainQuery': main_Query,
            'imageField': config['Image Field'],
            'firstField': firstField,
            'highlightField': config['Highlight Field'] ? config['Highlight Field'] : '',
            'highlight_Color_Criteria': config['Highlight Color Criteria'] ? config['Highlight Color Criteria'] : '',
            'onClickConnections': config['Onclick Connections'] ? config['Onclick Connections'] : '',
            'popupTitle': config['Popup Title'],
            'additional_Links': config['Additional Link Details'],
            'hyperlinks': config['Hyperlinks'],
            'sortBy': config['Sort By'],
            'filter': config['Filter']
        }
        /* Where All the Connections Count Related Structure is formed here */
        this.connectionConfig.touchpoints = this.configuration['Connection Queries'] != '' && this.configuration['Connection Queries'] != undefined ? this.configuration['Connection Queries'].trim().split(';') : [];
        this.connectionConfig.touchpoint_Label = this.configuration['Connection Label'] != undefined ? this.configuration['Connection Label'] : 'Connections';
        if (this.configObject != undefined) {
            this.validateSchema();
        }
        else {
            //Replaced error msg with approved error msg by Lakshya on 20210623
            helper.showToast(this, 'Error while loading Connections component. Please check the setup.', 'Error!', 'error');
        }
    }
    //Fetches the schema of the fields being used in the query & the response wrapper data
    validateSchema() {
        this.isLoading = true;
        fetchSchema({
            'mainQuery': this.configObject.mainQuery
        }).then(result => {
            if (result.serverStatus == 'success') {
                console.log(' validate Schema Result ->' + JSON.stringify(result));
                this.dataWrapper = result.dataWrapper;
                let highlightField = this.configObject.highlightField;
                let isValid = highlightField == '';
                let isFirstFieldValid = true;
                let main_Query = this.configObject.mainQuery;
                main_Query = main_Query.toLowerCase();
                console.log('main_Query' + main_Query);
                for (let val of this.dataWrapper) {
                    let count = 0;
                    for (let field of val.fStruct) {
                        if (count == 0 && !['REFERENCE', 'ID'].includes(field.fieldType)) {
                            isFirstFieldValid = false;
                        } else if (count == 1 && ['REFERENCE', 'ID'].includes(field.fieldType)) {
                            isFirstFieldValid = false;
                        }
                        if (field.fieldType == 'PICKLIST') {
                            if (highlightField != '' && field.apiName.toLowerCase() == highlightField.toLowerCase()) {
                                isValid = true;
                            }
                            if (main_Query.includes(field.apiName.toLowerCase())) {
                                let index = main_Query.toLowerCase().indexOf(field.apiName.toLowerCase());
                                main_Query = main_Query.substring(0, index) + 'toLabel(' + field.apiName + ')' + main_Query.substring(index + field.apiName.length, main_Query.length);
                            }
                        }
                        count++;
                    }
                }
                this.configObject.mainQuery = main_Query;
                if (!isValid) {
                    //Replaced error msg with approved error msg by Lakshya on 20210623
                    helper.showToast(this, 'Highlight Field should be a picklist.', 'Error!', 'error');
                    this.isLoading = false;
                } else if (!isFirstFieldValid) {
                    //Replaced error msg with approved error msg by Lakshya on 20210623
                    helper.showToast(this, 'Incorrect Main Query.', 'Error!', 'error');
                    this.isLoading = false;
                } else {
                    if (this.subQueries != undefined && this.subQueries.length > 0) {
                        this.hitsubQuery(this.subQueries[0], 0);
                    } else {
                        this.hitApexForInitResults();
                    }
                }
            } else {
                helper.showToast(this, result.serverStatus, 'Error!', 'error');
                this.isLoading = false;
            }
        }).catch(error => {
            console.log('error in validateSchema ' + error.message);
            this.error = error;
            helper.showToast(this, error.message, 'Error!', 'error')
            this.isLoading = false;
        });
    }
    //Fetches the data to be displayed as touchpoints in the component
    hitTouchpoint(touchpoint, index) {
        let recordId = this.recordId == undefined ? this.pageRecordId : this.recordId;
        if (touchpoint != '' && touchpoint != undefined) {
            getTouchpointRes({
                'touchpoint': touchpoint,
                'recordId': recordId,
                'recordIdSet': this.recordIdSet,
                'touchpointWrap': this.touchpointResponse != '' ? JSON.stringify(this.touchpointResponse) : ''
            }).then(result => {
                // console.log('touchpoint Result ->' + JSON.stringify(result));
                if (result.status == 'success') {
                    this.touchpointResponse = result;
                    this.touchpointIdMap = JSON.parse(result.touchpointDataString)
                    console.log(' touchpoint result -> ' + JSON.stringify(this.touchpointIdMap));
                    let count = ++index;
                    if (count < this.connectionConfig.touchpoints.length) {
                        this.hitTouchpoint(this.connectionConfig.touchpoints[count], count);
                    } else {
                        helper.dataprocessor(this, this.initResults);
                        this.allProcessed = true;
                        this.isLoading = false;
                    }
                } else {
                    helper.showToast(this, result.status, 'Error!', 'error');
                    this.isLoading = false;
                }
            }).catch(error => {
                console.log('error in touchpoint ' + error);
                this.error = error;
                helper.showToast(this, error, 'Error!', 'error');
                this.isLoading = false;
            });
        } else {
            let count = ++index;
            if (count < this.connectionConfig.touchpoints.length) {
                this.hitTouchpoint(this.connectionConfig.touchpoints[count], count);
            } else {
                helper.dataprocessor(this, this.initResults);
                this.allProcessed = true;
                this.isLoading = false;
            }
        }
    }
    //Fetches the IDs of records whose data is to be displayed in the component
    hitsubQuery(subQuery, index) {
        let recordId = this.recordId == undefined ? this.pageRecordId : this.recordId;
        getSubQueryRes({
            'subQuery': subQuery,
            'pageRecordId': recordId
        }).then(result => {
            if (result.serverStatus == 'success') {
                let idResult = result.recordIdSet;
                console.log('subQuerIds Result ->' + JSON.stringify(idResult));
                let subQuerIds = this.subQuerIds;
                let newIds = idResult.filter(val => !subQuerIds.includes(val));
                this.subQuerIds = [...subQuerIds, ...newIds];
                let count = ++index;
                if (count < this.subQueries.length) {
                    this.hitsubQuery(this.subQueries[count], count);
                } else {
                    this.hitApexForInitResults();
                }
            } else {
                helper.showToast(this, result.serverStatus, 'Error!', 'error');
                this.isLoading = false;
            }
        }).catch(error => {
            console.log('error in subQuery ' + error.message);
            this.error = error;
            helper.showToast(this, error, 'Error!', 'error');
            this.isLoading = false;
        });

    }
    //Fetches the data to be displayed in the component
    hitApexForInitResults() {
        let recordId = this.recordId == undefined ? this.pageRecordId : this.recordId;
        getInitData({
            'configObject': JSON.stringify(this.configObject),
            'subQueryIdsString': JSON.stringify(this.subQuerIds),
            'recordId': recordId
        }).then(result => {
            if (result.serverStatus == 'success') {
                console.log('Result ->' + JSON.stringify(result));
                this.initResults = JSON.parse(JSON.stringify(result));
                this.resultData = this.initResults.resultData;
                this.recordIdSet = this.initResults.recordIdSet != undefined ? this.initResults.recordIdSet : [];
                if (this.connectionConfig.touchpoints != undefined && this.connectionConfig.touchpoints.length > 0) {
                    this.hitTouchpoint(this.connectionConfig.touchpoints[0], 0);
                } else {
                    helper.dataprocessor(this, this.initResults);
                    this.allProcessed = true;
                    this.isLoading = false;
                }
            } else {
                helper.showToast(this, result.serverStatus, 'Error!', 'error');
                this.isLoading = false;
            }
            this.isLoading = false;
        }).catch(error => {
            console.log('error in InitData ' + error.message);
            this.error = error;
            helper.showToast(this, error.message, 'Error!', 'error')
            this.isLoading = false;
        });
    }
}