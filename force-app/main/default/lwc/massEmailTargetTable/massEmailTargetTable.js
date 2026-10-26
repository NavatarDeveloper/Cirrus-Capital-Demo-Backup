import { LightningElement,api,wire,track } from 'lwc';

//import searchcontact from "@salesforce/apex/MassEmailTargetLWC.searchcontact";
//import MassEmail_Utility from "@salesforce/apex/MassEmailTargetLWC.DescribeObjects";
//import queryfiltereddata from "@salesforce/apex/MassEmailTargetLWC.queryFilteredData";
import {createtablestructure, maptableData, showNotification
} from "./massEmailTargetTableHelper";

export default class MassEmailTargetTable extends LightningElement {
    consearchparam;
    previousSearch;
    @api selectedrows = [];
    filterdata;
    filterstring;
    currentConquery = '';
    shortconList = [];    
    namespace = '';
    showall = false;
    selectedrowcount=1;
    @api recordId;
    isLoading = false;  // for loading purpose
    @track conRolelist=[]; // this contact lits will be shown at the UI in the datatable at all times
    @track columns=[];
    recordSelMsg='';
    @api defaultfieldlist;
    @api fixedSelectedFieldsApiName;
    selectAll=false;
    sortBy;
    sortDirection;
    errorInfo;
    sortfieldinfo='';
    initTableDataList = [];
     // in case clear filter is clicked the initial contact list will be restored free of filters
     @track mockData = [];
    
    /*Modified by Anshika Ahuja W.R.To bug no=00029515 Dated 24-03-2021*/
    key_Code_Checker(component, event, helper){
        if (component.which == 13){
            // JS code follows.
            var a_Name = this.consearchparam;
            this.handleConSearch();
        }
    }
    /*sets search param on seach box input value change */
    setSearchParam(evt) {
        this.consearchparam = evt.detail.value;
        if (this.consearchparam == '') {
            this.resetconSearch();
        }
    }

    /* initiates the table loading process and set preselected rows in table */
    connectedCallback(){
        this.callinitmethod();
    }
    
    /* handle sorting in table */
    handleSortdata(event) {
        this.sortBy = event.detail.fieldName;
        this.sortDirection = event.detail.sortDirection;
        var foundValue = this.columns.filter(obj=>obj.fieldName==this.sortBy);
        this.sortfieldinfo=foundValue[0].displayName+'@@'+this.sortDirection;
        if(this.filterdata != " " && this.filterdata != undefined){ //Modified by Anshika Ahuja W.R.To bug no=00029512 Dated 24-3-2021
            this.getqueryResults(this.filterdata,'', true, false);
        }else{
            this.getqueryResults('','', true, false);
        }
        
    }
/*
    get showNoRecord() {
        return !this.isLoading && (this.conRolelist == undefined || this.conRolelist.length == 0);
    }*/
    get recordSelected() {
        return (this.selectedrows != undefined && this.selectedrows.length>0) || this.selectedrowcount>1;
    }

    /* (-----INITIAL APEX INVOCATION --- )
         Purpose: function is responsible for getting all the fields against the objects in proper format.
*/
    /* get the response wrapper from apex containing column data and structure */
    callinitmethod() {
        this.createMockColumn();
        /*
        MassEmail_Utility({ dealid: this.recordId,
            defaultFieldList: this.defaultfieldlist,
            showall: this.showall})
            .then(data => {
                if (data.responseMsg == 'Success') {
                    var result = JSON.parse(JSON.stringify(data));
                    this.namespace = result.nameSpacePrefix;
                    this.currentConquery = result.finalQuery;
                    this.selectAll=false;
                    console.log('result====='+JSON.stringify(result));
                    this.createTableStructure(result, true, true);
                    this.isLoading=false;
                } else {
                    this.errorInfo = {
                        'infoTitle': 'Insufficient Permission',
                        'infoMessage': 'You do not have permission to edit this information. Please contact your Navatar Administrator.'
                    };
                    this.isLoading = false;

                }
            }).catch(error => {
                console.log("inside error---->" + JSON.stringify(error));
                this.dispatchEvent(showNotification('Error!!', error, 'error'));
                this.isLoading = false;
            });*/
    }

    createMockColumn() {
        //this.showNoRecord = false;
        this.columns = [
            {label : 'Name', fieldName : 'fullName', type: 'text', sortable: true},
            {label : 'Title', fieldName : 'role', type: 'text', sortable: true},
            {label : 'Firm', fieldName : 'primary', type: 'text', sortable: true},
            {label : 'Firm Type', fieldName : 'accName', type: 'text', sortable: true},
            // {label : 'Stage', fieldName : 'stage', type: 'text', sortable: true},
            {label : 'Email', fieldName : 'testEmail', type: 'email', sortable: true},
            // {label : 'Email', fieldName : 'mailDate', type: 'text', sortable: true}

         ]

        this.createMockData();
    }
    
    createMockData() {
        var mockdataArray= [];
        mockdataArray.push(
        {
            fullName : 'Jonathan Stott',
            accName : 'Privately Owned',         
            stage : '',
            role : 'CEO',
            primary : 'Dechert',
            testEmail : 'jonathan.stott@dechert.com',
            mailDate : ''
        },

        {
            fullName : 'John LaRocca',
            accName : 'Privately Owned',         
            stage : '',
            role : 'Senior Director',
            primary : 'Dechert',
            testEmail : 'john.larocca@dechert.com',
            mailDate : ''
        },
        {
            fullName : 'Bradley Reed',
            accName : 'Privately Owned',         
            stage : '',
            role : 'Chief Marketing Officer',
            primary : 'Senture',
            testEmail : 'bradley.reed@kirkland.com',
            mailDate : ''
        },
        {
            fullName : 'Constantine Skarvelis',
            accName : 'Private Equity Owned',         
            stage : '',
            role : 'Chief Technology Officer',
            primary : 'TalkDesk',
            testEmail : 'constantine.skarvelis@kirkland.com',
            mailDate : ''
        },
        {
            fullName : 'Charles Engros',
            accName : 'Intermediary',         
            stage : '',
            role : 'Manging Director',
            primary : 'Morgan Lewis',
            testEmail : 'charles.engros@morganlewis.com',
            mailDate : ''
        },
        {
            fullName : 'Bradley Edmister',
            accName : 'Intermediary',         
            stage : '',
            role : 'Manging Director',
            primary : 'Morgan Lewis',
            testEmail : 'bradley.edmister@morganlewis.com',
            mailDate : ''
        },
        {
            fullName : 'Barbara Shander',
            accName : 'Public Company',         
            stage : '',
            role : 'CEO',
            primary : 'Brillio Technologies',
            testEmail : 'bshander@morganlewis.com',
            mailDate : ''
        },
        {
            fullName : 'Eric Tajcher',
            accName : 'Public Company',         
            stage : '',
            role : 'Chief Technology Officer',
            primary : 'Brillio Technologies',
            testEmail : 'eric.tajcher@morganlewis.com',
            mailDate : ''
        },
        {
            fullName : 'Colby Smith',
            accName : 'Privately Owned',         
            stage : '',
            role : 'President',
            primary : 'Cision',
            testEmail : 'colby.smith@morganlewis.com',
            mailDate : ''
        },
        {
            fullName : 'Martin Lipton',
            accName : 'Advisor',         
            stage : '',
            role : 'Managing Partner',
            primary : 'Wachtell, Lipton, Rosen & Katz',
            testEmail : 'mlipton@wlrk.com',
            mailDate : ''
        },
        {
            fullName : 'Bruce Biegel',
            accName : 'Private Equity Owned',         
            stage : '',
            role : 'Chief Revenue Officer',
            primary : 'Winterberry Group',
            testEmail : 'bruce@winterberrygroup.com',
            mailDate : ''
        },
        {
            fullName : 'Gary Bilsland',
            accName : 'Advisor',         
            stage : '',
            role : 'Chief Technology Officer',
            primary : 'Concord Financial Advisors',
            testEmail : 'gbilsland@concordfinancialadvisors.com',
            mailDate : ''
        },
        {
            fullName : 'Andrea Joselit',
            accName : 'Advisor',         
            stage : '',
            role : 'Senior Director',
            primary : 'Concord Financial Advisors',
            testEmail : 'ajoselit@concordfinancialadvisors.com',
            mailDate : ''
        },
        {
            fullName : 'Julie Muething',
            accName : 'Advisor',         
            stage : '',
            role : 'Managing Partner',
            primary : 'KMK Law',
            testEmail : 'jmuething@kmklaw.com',
            mailDate : ''
        },
        {
            fullName : 'Brock Denton',
            accName : 'Advisor',         
            stage : '',
            role : 'Senior Director',
            primary : 'KMK Law',
            testEmail : 'ddenton@kmklaw.com',
            mailDate : ''
        },
        {
            fullName : 'Michael Moeddel',
            accName : 'Privately Owned',         
            stage : '',
            role : 'CEO',
            primary : 'Vertica Systems',
            testEmail : 'mmoeddel@kmklaw.com',
            mailDate : ''
        },
        {
            fullName : 'Avani Desai',
            accName : 'Privately Owned',         
            stage : '',
            role : 'COO',
            primary : 'Schellman & Company',
            testEmail : 'avani.desai@schellman.com',
            mailDate : ''
        },
        {
            fullName : 'Brett Paschke',
            accName : 'Intermediary',         
            stage : '',
            role : 'Managing Director',
            primary : 'William Blair & Company',
            testEmail : 'bpaschke@williamblair.com',
            mailDate : ''
        },
        {
            fullName : 'Paul Hindsley',
            accName : 'Intermediary',         
            stage : '',
            role : 'Senior Director',
            primary : 'Robert W. Baird & Co',
            testEmail : 'phindsley@williamblair.com',
            mailDate : ''
        },
        {
            fullName : 'Meredith Beck',
            accName : 'Intermediary',         
            stage : '',
            role : 'Managing Director',
            primary : 'Houlihan Lokey',
            testEmail : 'mbeck@williamblair.com',
            mailDate : ''
        },
        {
            fullName : 'Rich Babcock',
            accName : 'Privately Owned',         
            stage : '',
            role : 'CEO',
            primary : 'Rosboro Company',
            testEmail : 'rich.babcock@rosboro.com',
            mailDate : ''
        },
        {
            fullName : 'Blaine Raddon',
            accName : 'Privately Owned',         
            stage : '',
            role : 'Chief Marketing Officer',
            primary : 'The Channel Company',
            testEmail : 'braddon@thechannelco.com',
            mailDate : ''
        },
        {
            fullName : 'Robert Metzger',
            accName : 'Intermediary',         
            stage : '',
            role : 'Senior Managing Director',
            primary : 'William Blair & Company',
            testEmail : 'rmetzger@williamblair.com',
            mailDate : ''
        },
        {
            fullName : 'Jo Trahms',
            accName : 'Intermediary',         
            stage : '',
            role : 'Director',
            primary : 'William Blair & Company',
            testEmail : 'jtrahms@williamblair.com',
            mailDate : ''
        },
        {
            fullName : 'Ellen-Blair Chube',
            accName : 'Intermediary',         
            stage : '',
            role : 'Managing Partner',
            primary : 'RBC Capital Markets',
            testEmail : 'echube@williamblair.com',
            mailDate : ''
        },
        {
            fullName : 'William Hunsinger',
            accName : 'Private Equity Owned',         
            stage : '',
            role : 'CEO',
            primary : 'Riviera Partners',
            testEmail : 'whunsinger@rivierapartners.com',
            mailDate : ''
        },
        {
            fullName : 'Larry Bastida',
            accName : 'Privately Owned',         
            stage : '',
            role : 'CEO',
            primary : 'Alpha Media',
            testEmail : 'larry.bastida@alphamediausa.com',
            mailDate : ''
        },
        {
            fullName : 'D. Robert Proffitt',
            accName : 'Privately Owned',         
            stage : '',
            role : 'Chief Financial Officer',
            primary : 'Alpha Media',
            testEmail : 'bob.proffitt@alphamediausa.com',
            mailDate : ''
        },
        {
            fullName : 'Charles Wiebe',
            accName : 'Intermediary',         
            stage : '',
            role : 'Director',
            primary : 'Houlihan Lokey',
            testEmail : 'cwiebe@hl.com',
            mailDate : ''
        },
        {
            fullName : 'Greg Widroe',
            accName : 'Intermediary',         
            stage : '',
            role : 'Director',
            primary : 'Houlihan Lokey',
            testEmail : 'gwidroe@hl.com',
            mailDate : ''
        },
        {
            fullName : 'Christopher Deaton',
            accName : 'Privately Owned',         
            stage : '',
            role : 'Chief Revenue Officer',
            primary : 'Senture',
            testEmail : 'cdeaton@senture.com',
            mailDate : ''
        },
        {
            fullName : 'Michael Nessler',
            accName : 'Privately Owned',         
            stage : '',
            role : 'Senior Director',
            primary : 'Senture',
            testEmail : 'j.nessler@senture.com',
            mailDate : ''
        },
        {
            fullName : 'Brian Cole',
            accName : 'Intermediary',         
            stage : '',
            role : 'Director',
            primary : 'Robert W. Baird & Co',
            testEmail : 'bcoleng12@gmail.com',
            mailDate : ''
        },
        {
            fullName : 'Marc Cooper',
            accName : 'Privately Owned',         
            stage : '',
            role : 'CEO',
            primary : 'Solomon Partners',
            testEmail : 'mcooper@pjsc.com',
            mailDate : ''
        },
        {
            fullName : 'Erin Gruber',
            accName : 'Advisor',         
            stage : '',
            role : 'Managing Partner',
            primary : 'Cravath Swaine & Moore',
            testEmail : 'aagrubern@gmail.com',
            mailDate : ''
        },
        {
            fullName : 'Chris Powers',
            accName : 'Intermediary',         
            stage : '',
            role : 'Senior Director',
            primary : 'Houlihan Lokey',
            testEmail : 'cpowers@hl.com',
            mailDate : ''
        }

        )
        this.mockData = mockdataArray

    }


    

    /* Purpose : function solely responsible for creating table structure along with mapping its
    data(Contact List) invocations scenario-->component load,filter apply,contact search*/
    createTableStructure(tableData, saveList, newheaders) {
        try {
            //let currentselectedrows = this.template.querySelector('lightning-datatable');
           // let selrows = currentselectedrows != null ? currentselectedrows.selectedRows : '';
            let newcolumns = createtablestructure(this, tableData);
            let finalList = maptableData(tableData, newcolumns);
            this.shortconList = finalList;
            console.log('finalList====='+JSON.stringify(this.shortconList));
            if (saveList) this.initTableDataList = finalList;
            this.conRolelist = finalList.slice(0, 5);
            if (newheaders) this.columns = newcolumns;
            //console.log('new headers====='+JSON.stringify(newcolumns));
            //console.log('headers====='+JSON.stringify(this.columns))
        } catch (ex) {
            console.log(ex.message);
        }
    }

    /* show all records in case if record count is more than 2000 */
    handleshowall() {
        this.showall = true;
        this.selectedrowcount=1;
        this.getqueryResults(this.filterdata, this.filterstring, true, false);
        this.selectedrows = [];
    }

    /* reloads table for the filter data recieved from filter component */
    @api handleFilterQuery(filterdata, filterstring){
    this.getqueryResults(filterdata, filterstring, true, false);
    this.filterstring=filterstring;
    this.filterdata=filterdata;
    }

    /* (---APEX INVOCATION--) 
    Purpose : This function will be called whenever filter is applied after proper
    filter veification / Contact is Searched and will give new filtered contactList*/
   getqueryResults(filterdata, filterstring, saveList, newheaders) {
       this.isLoading = true;
       /*
       queryfiltereddata({
            queryjson: filterdata,
            pagename: 'MEF',
            filterstring: filterstring,
            dealid: this.recordId,
            fetchall: this.showall,
            defaultFieldList: this.defaultfieldlist,
            sortfieldinfo: this.sortfieldinfo
        })
            .then(result => {
                if (result.responseMsg == 'Success') {
                this.currentConquery = result.finalQuery;
                this.createTableStructure(JSON.parse(JSON.stringify(result)), saveList, newheaders);
                this.isLoading = false;
            }
            else{
                this.dispatchEvent(showNotification('Error!!',result.responseMsg, 'error'));
                this.isLoading = false;
            }
            })
            .catch(error => {
                console.log("inside error---->" + JSON.stringify(error));
                this.isLoading = false;
            });*/
    }

    /*Purpose: whenever a search contact keyword is reset then need to populate original list*/
    resetconSearch() {
        this.previousSearch='';
        this.isLoading= true;
        this.selectAll=false;
        this.consearchparam = '';
        //let allConList = JSON.parse(JSON.stringify(this.initTableDataList));
        this.shortconList = JSON.parse(JSON.stringify(this.initTableDataList));
        this.conRolelist = this.shortconList.slice(0, 5);
        
        this.isLoading= false;
        this.selectedrows=[];
        this.selectedrowcount=1;
        //this.template.querySelector('lightning-datatable').selectedRows=[];
    }

   /*function is responsible for handling checkbox Selection for Values against specific field */
   handlerowSelect(event) {
    let newselectedrows=[];
    this.isLoading= true;
    this.selectedrows = this.template.querySelector('lightning-datatable').selectedRows;
    var row = event.detail.selectedRows;
    try{
        if(this.selectedrows.length==0)
        this.selectAll=false;
    else if(this.selectedrowcount<row.length && this.selectedrows.length==this.conRolelist.length){
        this.selectedrows=[];
        this.selectAll=true;
        for(let i=0;i<this.shortconList.length;i++){
            this.selectedrows.push(this.shortconList[i].Id);
        }
        row=this.shortconList;
    }else if(this.selectedrowcount<row.length &&this.selectedrows.length<this.conRolelist.length){
        newselectedrows=this.selectedrows;
        for(let i=this.conRolelist.length;i<this.shortconList.length;i++){
            row.push(this.shortconList[i]);
            newselectedrows.push(this.shortconList[i].Id);
        }
        this.selectedrows=newselectedrows;
    }
    else{
        this.selectedrowcount=this.selectedrows.length+1;
    }
    if(this.selectedrows.length==0){
    this.recordSelMsg='';
    }
    else{
        if(this.selectedrows.length==1){
        this.recordSelMsg='1 item selected';
        }
        else{
        this.recordSelMsg= ''+this.selectedrows.length+' items selected';
        }
    }
    
}
catch(error){
alert('Error =='+error.message);
this.isLoading= false;
}
    const selectedEvent = new CustomEvent("contactselect", {detail: row});
        // Dispatches the event.
        this.dispatchEvent(selectedEvent);
        this.isLoading= false;

}
    /*(---APEX INVOCATION--) 
     handles the contact search */
    handleConSearch() {
        this.previousSearch=this.consearchparam;
        this.selectedrows=[];
        this.selectedrowcount=1;
        this.selectAll=false;
        let currentquery = this.currentConquery;
        console.log(currentquery+'####currentquery####');
        this.isLoading=true;
        let whereindex = currentquery.indexOf('Where');
        let whereclause = this.gridSearchfilter();
        console.log('where clause===='+whereclause);        
        let finquery = currentquery.substring(0, whereindex + 5) + whereclause +/* ' Id = \'' + this.consearchparam + '\'*/' AND ' + currentquery.substring(whereindex + 5, currentquery.length);
        console.log('fin query==='+finquery+'=====currentquery======'+currentquery);
        /*
        searchcontact({ querystring: finquery })
            .then(data => {
                try {
                    if (data.responseMsg == 'Success') {
                        if (data.ColumnData.length > 0) {
                            let newlist = []
                            for (let val in data.ColumnData) {
                                var already = this.initTableDataList.filter(function (element) {
                                    return element.Id == data.ColumnData[val].Id;
                                });
                                if (!already.length > 0) {
                                    newlist.push(data.ColumnData[val]);
                                }
                            }
                            if (newlist.length > 0) {
                                Array.prototype.push.apply(this.initTableDataList, newlist);
                            }
                            let newconlist = maptableData(JSON.parse(JSON.stringify(data)), this.columns);
                            this.shortconList = newconlist;
                            if (newconlist.length <= 5) {
                                this.conRolelist = newconlist;
                            } else {
                                this.conRolelist = newconlist.slice(0, 5);
                            }
                    } else {
                            this.shortconList = [];
                            this.conRolelist = [];
                        }
                        this.isLoading=false;
                    } 
                    else {
                        //this.dispatchEvent(showNotification('Error!!', data.responseMsg, 'error'));   // Modified by Mitul Surati W.R.To bug no=30334 Dated 18-12-2021
                        this.isLoading = false;
                    }
                } catch (ex) {
                    this.isLoading=false;
                    console.log('exception occured', ex.message);
                }
            }).catch(error => {
                console.log("inside error---->" + JSON.stringify(error));
                this.dispatchEvent(showNotification('Error!!', error, 'error'));
                this.isLoading = false;
            });*/
    }

    get enableshowall() {
        return (!this.showall && this.shortconList.length >= 2000) ? true : false;
    }

    /*Purpose: show the total con list count */
    get totalconList() {
        return (this.shortconList.length > 1999 && !this.showall) ? '1999+' : this.shortconList.length;
    }

    /* Purpose: this function is to load more contact list rows dynamically*/
    handleloadMoreData(event) {
        try {
            if (this.conRolelist.length != this.shortconList.length) {
                let currentRecord = this.conRolelist;
                let splicelength = (currentRecord.length + 10) > this.shortconList.length ? this.shortconList.length : currentRecord.length + 10;
                let mainList = JSON.parse(JSON.stringify(this.shortconList));
                currentRecord = currentRecord.concat(mainList.slice(currentRecord.length, splicelength));
                //Appends new data to the end of the table
                this.conRolelist = currentRecord;
                if(this.selectAll===true){
                for(let key=splicelength-11;key<this.conRolelist.length;key++)
                    this.selectedrows.push(this.conRolelist[key].Id);
                this.template.querySelector('lightning-datatable').selectedRows=this.selectedrows;
            } 
            }
        }
        catch (ex) {
            console.log(ex.message);
        }
    }

    /* update table structure on wrench update */
    @api updateWrenchData(){
        this.isLoading=true;
        this.selectedrows=[];
        this.selectedrowcount=1;
        this.getqueryResults(this.filterdata, this.filterstring, true, true);
    }
    
    /* handle error popup close: event is being handled in mass_Email_TargetLWC*/
    handlePopupClose(){
        const selectedEvent = new CustomEvent("popupclose", {});
        this.dispatchEvent(selectedEvent);
    }
    
    /* prepares the where clause for search parameter */
    gridSearchfilter() {
        try {
            let searchval = this.consearchparam;
            var SearchFields = this.columns;
            searchval = searchval.replace(/'/g, "\\'");
            var createqry = '';
            for (let i in SearchFields) {
                let fieldtype = SearchFields[i].actualType.toUpperCase();
                let objname = SearchFields[i].objName;
                let queryname = SearchFields[i].displayName;
                let fieldName = SearchFields[i].fieldName;
                if (fieldtype == 'CURRENCY' || fieldtype == 'DOUBLE') {
                    var objRegExp = /(^-?\d\d*\.\d\d*$)|(^-?\d\d*$)|(^-?\.\d\d*$)/;    // In this number 2. is a error
                    if (objRegExp.test(searchval) && searchval <= 2147483647) {
                        createqry = createqry + queryname + ' = ' + searchval + ' OR ';
                    }
                }

                else if (fieldtype == 'INT') {
                    var objRegExp = /^\s*-?[0-9]{1,18}\s*$/;        // In this number  is a Integer
                    if (objRegExp.test(searchval) && searchval <= 2147483647) {
                        createqry = createqry + queryname + ' = ' + searchval + ' OR ';
                    }
                }
                else if (fieldtype == 'PERCENT') {
                    var objRegExp = /(^-?\d\d*\.\d\d*$)|(^-?\d\d*$)|(^-?\.\d\d*$)/;
                    if (searchval.indexOf('%') > -1) {
                        searchval = searchval.substring(0, searchval.length - 1);
                    }
                    if (objRegExp.test(serachtext) && searchval <= 2147483647) {
                        createqry = createqry + queryname + ' = ' + searchval + ' OR ';
                    }
                }
                else if (fieldtype == 'MULTIPICKLIST') {
                    createqry = createqry + queryname + ' includes ( \'' + searchval + '\' )  OR ';
                }
                else if (fieldName == 'Name_Obj_Contact' || fieldName == 'Email_Obj_Contact' || fieldName == 'Name_Obj_Account') {
                    createqry = createqry + queryname + '  like \'%' + searchval + '%\' OR ';
                }
                // Modified by Mitul Surati W.R.To bug no=00030329 Dated 18-12-2021
                else if (fieldtype == 'PICKLIST') {
                    createqry = createqry + queryname + '  like \'%' + searchval + '%\' OR ';
                }
                
                else if (fieldtype == 'STRING' &&
                    (objname == this.namespace + 'Contact_Role__c'
                        || objname == this.namespace + 'Target__c' || objname == 'Contact')) {
                    createqry = createqry + queryname + '  like \'%' + searchval + '%\' OR ';
                }
            }
            createqry = '( ' + createqry.substring(0, createqry.lastIndexOf('OR ')) + ' )';
            return createqry;
        }
        catch (err) {
            console.log(err.message);
        }
    }
}