import { api, LightningElement, track } from 'lwc';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
const columns = [
    { label: 'Name',type:'text', fieldName: 'Deals', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
    { label: 'Type', fieldName: 'name', hideDefaultActions: true, type: 'text',  cellAttributes: { class: ' slds-text-body_regular ', iconName: { fieldName: 'dynamicIcon' } } },
];


export default class AddNoteMeetingCallEmailPopNotification extends LightningElement {
    @track closefirsttask = true;
    @track islistvisible = false;
    /* @ save */
    @track isQuickAccountContact = false;
    /* @ save */
    /*add deal*/
    @track isaddContactToDealTeam = false;
    value = 'role';

    isHomeNotification=false;


    @track currentTagString = '';
    @track isStillAt = false;
    @track lstResult = [];
    // store changed notes in variable
    handleChangeNotes(event) {
        this.commentStr = event.target.value;
    }

    recordData=[
        {"objectName":null,"Name":"Cambridge Associates","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
        {"objectName":null,"Name":"California State Teachers' Retirement System","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
        {"objectName":null,"Name":"Brillio Technologies","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
        {"objectName":null,"Name":"VertexOne","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
        {"objectName":null,"Name":"Senture","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
        {"objectName":null,"Name":"Margot Wirth","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:contact"},
        {"objectName":null,"Name":"Tiffany Black","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:contact"},
        {"objectName":null,"Name":"Michael Yager","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:contact"},
        {"objectName":null,"Name":"ESG – Energy","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"custom:custom20"},
        {"objectName":null,"Name":"Cirrus IR Fund IV","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"custom:custom34"},
        {"objectName":null,"Name":"Cirrus IR Fund III","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"custom:custom34"},
        // {"objectName":null,"Name":"ACI Worldwide","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
        // {"objectName":null,"Name":"Disruptel","isUser":true,"Id":"001DN000002RwupYAC","iconName":"standard:account"},
        // {"objectName":null,"Name":"Talkdesk","isUser":true,"Id":"001DN000002RwumYAC","iconName":"standard:account"},
        // {"objectName":null,"Name":"Senture","isUser":true,"Id":"001DN000002RwulYAC","iconName":"standard:account"},
        // {"objectName":null,"Name":"Spinitar","isUser":true,"Id":"001DN000002RwukYAC","iconName":"standard:account"},
        // {"objectName":null,"Name":"Ernest Health","isUser":true,"Id":"001DN000002RwuQYAS","iconName":"standard:account"},
        // {"objectName":null,"Name":"One Equity Partners","isUser":true,"Id":"001DN000002RwuLYAS","iconName":"standard:account"},
        // {"objectName":null,"Name":"One Rock Capital Partners","isUser":true,"Id":"001DN000002RwuGYAS","iconName":"standard:account"},
        // {"objectName":null,"Name":"Tailwind Capital","isUser":true,"Id":"001DN000002RwuCYAS","iconName":"standard:account"},
        // {"objectName":null,"Name":"Sentinel Capital Partners","isUser":true,"Id":"001DN000002RwuBYAS","iconName":"standard:account"},
        // {"objectName":null,"Name":"Palladium Equity Partners","isUser":true,"Id":"001DN000002RwuBYAS","iconName":"standard:account"},
        // {"objectName":null,"Name":"Peter Walter","isUser":true,"Id":"001DN000002Rwu7YAC","iconName":"standard:contact"},
        // {"objectName":null,"Name":"Mark Fisher","isUser":true,"Id":"001DN000002Rwu6YAC","iconName":"standard:contact"},
        // {"objectName":null,"Name":"David Kindred","isUser":true,"Id":"001DN000002RwsAYAS","iconName":"standard:contact"},
        // {"objectName":null,"Name":"Darryl Santos","isUser":true,"Id":"001DN000002Rws5YAC","iconName":"standard:contact"},
        // {"objectName":null,"Name":"Erin Gruber","isUser":true,"Id":"001DN000002Rws0YAC","iconName":"standard:contact"},
        // {"objectName":null,"Name":"Steven Malone","isUser":null,"Id":"001DN000002RunfYAC","iconName":"standard:contact"},
        // {"objectName":null,"Name":"Project Screens","isUser":null,"Id":"001DN000002RufqYAC","iconName":"custom:custom47"},
        // {"objectName":null,"Name":"Project Morada","isUser":null,"Id":"003DN000001n6UrYAI","iconName":"custom:custom47"},
        // {"objectName":null,"Name":"Project Cue","isUser":null,"Id":"a0qDN0000004CGuYAM","iconName":"custom:custom474"},
        // {"objectName":null,"Name":"Project Pearl","isUser":null,"Id":"a0qDN0000004CGkYAM","iconName":"custom:custom47"},
        // {"objectName":null,"Name":"Project Radial","isUser":null,"Id":"a0qDN0000004CDYYA2","iconName":"custom:custom47"},
        // {"objectName":null,"Name":"BPO Services","isUser":null,"Id":"a0qDN0000004CDdYAM","iconName":"custom:custom20"},
        // {"objectName":null,"Name":"Customer Experience (AI)","isUser":null,"Id":"a0qDN0000004CCpYAM","iconName":"custom:custom20"},
        // {"objectName":null,"Name":"Legal Process Outsourcing (LPO)","isUser":null,"Id":"a0qDN0000004CCkYAM","iconName":"custom:custom20"},
        // {"objectName":null,"Name":"Procurement/Group Purchasing Organizations (GPO)","isUser":null,"Id":"a0BDN0000009IoF2AU","iconName":"custom:custom20"},
         ];
    test(event) {
        
        this.key = event.key;
        this.keyCode = event.keyCode;
        this.textIndex = 0;
        if (event.key == "@") {
            this.currentTagString = '';
        }
        if (event.keyCode == 32) {
            this.currentTagString = '';
            this.isStillAt = false;
            this.template.querySelector('.hover').style.display = 'none';
            this.lstResult = [];
        }
        // check pressed key.
        if (event.key == "@" || this.isStillAt) {

            this.currentTagString = typeof this.currentTagString === 'undefined' ? '' : this.currentTagString;
            this.isStillAt = true;


            // allow only char and number values
            if (event.keyCode >= 65 && event.keyCode <= 90 || event.keyCode >= 97 && event.keyCode <= 122 || (event.keyCode >= 48 && event.keyCode <= 57 && event.key != "@")) {  //|| event.keyCode >= 96 && event.keyCode <= 111 || event.keyCode >= 186 && event.keyCode <= 222
                this.currentTagString = this.currentTagString + event.key;
                this.handleSearchRecordAfterAt();
                let val = event.target.value.replace(/<p><br><\/p>/g, "\n").replace(/<p>/g, "\n").replace(/<\/p>/g, "").replace(/<br>/g, "\n").replace(/<[^>]*>/g, '');
                for (let i = 0; i < val.length; i++) {
                    if (val[i] == '@') {
                        if (this.prevVal.charAt(i) != '@') {
                            this.textIndex = i
                            break
                        }
                    }
                }

                this.update(event.target, this, this.textIndex);
            }
            // remove char on press of backspace
            if (event.keyCode == 8) {
                this.currentTagString = this.currentTagString.length > 0 ? this.currentTagString.substring(0, this.currentTagString.length - 1) : '';
                this.handleSearchRecordAfterAt();
                if (this.currentTagString == '' && !this.commentStr.includes('@')) {
                    this.isStillAt = false;
                    this.lstResult = [];
                    let hover = this.template.querySelector('.hover');
                    hover.style.display = 'none';
                }
            }
        } else {
            this.template.querySelector('.hover').style.display = 'none';
        }


        if (event.keyCode == 8 || event.keyCode == 32) {
            this.template.querySelector('.hover').style.display = 'none'
            this.handleSearchRecordAfterAt();
            if (this.currentTagString == '' && !this.commentStr.includes('@')) {
                this.isStillAt = false;
                this.lstResult = [];
                let hover = this.template.querySelector('.hover');
                hover.style.display = 'none';
            }
        }
        this.prevVal = event.target.value.replace(/<p><br><\/p>/g, "\n").replace(/<p>/g, "\n").replace(/<\/p>/g, "").replace(/<br>/g, "\n").replace(/<[^>]*>/g, '');
    }

     // seach records based on string after @
     handleSearchRecordAfterAt(){
        if(this.currentTagString.length > 1){
            this.lstResult =[
                {"objectName":null,"Name":"Cambridge Associates","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
                {"objectName":null,"Name":"California State Teachers' Retirement System","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
                {"objectName":null,"Name":"Brillio Technologies","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
                {"objectName":null,"Name":"VertexOne","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
                {"objectName":null,"Name":"Senture","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
                {"objectName":null,"Name":"Margot Wirth","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:contact"},
                {"objectName":null,"Name":"Tiffany Black","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:contact"},
                {"objectName":null,"Name":"Michael Yager","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:contact"},
                {"objectName":null,"Name":"ESG – Energy","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"custom:custom20"},
                {"objectName":null,"Name":"Cirrus IR Fund IV","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"custom:custom34"},
                {"objectName":null,"Name":"Cirrus IR Fund III","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"custom:custom34"},
                // {"objectName":null,"Name":"ACI Worldwide","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
                // {"objectName":null,"Name":"Disruptel","isUser":true,"Id":"001DN000002RwupYAC","iconName":"standard:account"},
                // {"objectName":null,"Name":"Talkdesk","isUser":true,"Id":"001DN000002RwumYAC","iconName":"standard:account"},
                // {"objectName":null,"Name":"Senture","isUser":true,"Id":"001DN000002RwulYAC","iconName":"standard:account"},
                // {"objectName":null,"Name":"Spinitar","isUser":true,"Id":"001DN000002RwukYAC","iconName":"standard:account"},
                // {"objectName":null,"Name":"Ernest Health","isUser":true,"Id":"001DN000002RwuQYAS","iconName":"standard:account"},
                // {"objectName":null,"Name":"One Equity Partners","isUser":true,"Id":"001DN000002RwuLYAS","iconName":"standard:account"},
                // {"objectName":null,"Name":"One Rock Capital Partners","isUser":true,"Id":"001DN000002RwuGYAS","iconName":"standard:account"},
                // {"objectName":null,"Name":"Tailwind Capital","isUser":true,"Id":"001DN000002RwuCYAS","iconName":"standard:account"},
                // {"objectName":null,"Name":"Sentinel Capital Partners","isUser":true,"Id":"001DN000002RwuBYAS","iconName":"standard:account"},
                // {"objectName":null,"Name":"Palladium Equity Partners","isUser":true,"Id":"001DN000002RwuBYAS","iconName":"standard:account"},
                // {"objectName":null,"Name":"Peter Walter","isUser":true,"Id":"001DN000002Rwu7YAC","iconName":"standard:contact"},
                // {"objectName":null,"Name":"Mark Fisher","isUser":true,"Id":"001DN000002Rwu6YAC","iconName":"standard:contact"},
                // {"objectName":null,"Name":"David Kindred","isUser":true,"Id":"001DN000002RwsAYAS","iconName":"standard:contact"},
                // {"objectName":null,"Name":"Darryl Santos","isUser":true,"Id":"001DN000002Rws5YAC","iconName":"standard:contact"},
                // {"objectName":null,"Name":"Erin Gruber","isUser":true,"Id":"001DN000002Rws0YAC","iconName":"standard:contact"},
                // {"objectName":null,"Name":"Steven Malone","isUser":null,"Id":"001DN000002RunfYAC","iconName":"standard:contact"},
                // {"objectName":null,"Name":"Project Screens","isUser":null,"Id":"001DN000002RufqYAC","iconName":"custom:custom47"},
                // {"objectName":null,"Name":"Project Morada","isUser":null,"Id":"003DN000001n6UrYAI","iconName":"custom:custom47"},
                // {"objectName":null,"Name":"Project Cue","isUser":null,"Id":"a0qDN0000004CGuYAM","iconName":"custom:custom474"},
                // {"objectName":null,"Name":"Project Pearl","isUser":null,"Id":"a0qDN0000004CGkYAM","iconName":"custom:custom47"},
                // {"objectName":null,"Name":"Project Radial","isUser":null,"Id":"a0qDN0000004CDYYA2","iconName":"custom:custom47"},
                // {"objectName":null,"Name":"BPO Services","isUser":null,"Id":"a0qDN0000004CDdYAM","iconName":"custom:custom20"},
                // {"objectName":null,"Name":"Customer Experience (AI)","isUser":null,"Id":"a0qDN0000004CCpYAM","iconName":"custom:custom20"},
                // {"objectName":null,"Name":"Legal Process Outsourcing (LPO)","isUser":null,"Id":"a0qDN0000004CCkYAM","iconName":"custom:custom20"},
                // {"objectName":null,"Name":"Procurement/Group Purchasing Organizations (GPO)","isUser":null,"Id":"a0BDN0000009IoF2AU","iconName":"custom:custom20"},
                 ];
            let hover = this.template.querySelector('.hover');
            hover.style.display = 'block';
        }else{
            this.lstResult = [];
        }
    }


    @track key;
    @track keyCode;
    test1(event) {
        if (event.key == '@') {
            setTimeout(() => {
                // this.update(event.target,this,this.textIndex)
            }, 100)
        }
        else {
            if (event.target.keyCode) {
                this.template.querySelector('.hover').style.display = 'none';
            } else {
                this.test2(event.target, this, this.textIndex);
            }

        }
    }
    test2(param1, param2, param3) {
        setTimeout(() => {
            if (this.keyCode == 32) {
                this.currentTagString = '';
                this.isStillAt = false;
                this.template.querySelector('.hover').style.display = 'none';
                this.lstResult = [];
            }
            else if (this.key == 2 || this.keyCode == 50) {
                //this.update(param1,param2,param3);
                this.isStillAt = true;
            }

            this.key = '';
            this.keyCode = ''
        }, 500)
    }

    update(element, parentThis, index) {
        (function () {
            var properties = [
                'direction',
                'boxSizing',
                'width',
                'height',
                'overflowX',
                'overflowY',
                'borderTopWidth',
                'borderRightWidth',
                'borderBottomWidth',
                'borderLeftWidth',
                'borderStyle',
                'paddingTop',
                'paddingRight',
                'paddingBottom',
                'paddingLeft',
                'fontStyle',
                'fontVariant',
                'fontWeight',
                'fontStretch',
                'fontSize',
                'fontSizeAdjust',
                'lineHeight',
                'fontFamily',
                'textAlign',
                'textTransform',
                'textIndent',
                'textDecoration',
                'letterSpacing',
                'wordSpacing',
                'tabSize',
                'MozTabSize'
            ];

            var isBrowser = (typeof window !== 'undefined');
            var isFirefox = (isBrowser && window.mozInnerScreenX != null);

            function getCaretCoordinates(element, position, options) {
                if (!isBrowser) {
                    throw new Error('textarea-caret-position#getCaretCoordinates should only be called in a browser');
                }

                var debug = options && options.debug || false;
                if (debug) {
                    var el = parentThis.template.querySelector('#input-textarea-caret-position-mirror-div');
                    if (el) el.parentNode.removeChild(el);
                }
                var div = document.createElement('div');
                div.id = 'input-textarea-caret-position-mirror-div';
                document.body.appendChild(div);

                var style = div.style;
                var computed = window.getComputedStyle ? window.getComputedStyle(element) : element.currentStyle;
                var isInput = element.nodeName === 'INPUT';
                style.whiteSpace = 'pre-wrap';
                if (!isInput)
                    style.wordWrap = 'break-word';
                style.position = 'absolute';
                if (!debug)
                    style.visibility = 'hidden';
                properties.forEach(function (prop) {
                    if (isInput && prop === 'lineHeight') {
                        if (computed.boxSizing === "border-box") {
                            var height = parseInt(computed.height);
                            var outerHeight =
                                parseInt(computed.paddingTop) +
                                parseInt(computed.paddingBottom) +
                                parseInt(computed.borderTopWidth) +
                                parseInt(computed.borderBottomWidth);
                            var targetHeight = outerHeight + parseInt(computed.lineHeight);
                            if (height > targetHeight) {
                                style.lineHeight = height - outerHeight + "px";
                            } else if (height === targetHeight) {
                                style.lineHeight = computed.lineHeight;
                            } else {
                                style.lineHeight = 0;
                            }
                        } else {
                            style.lineHeight = computed.height;
                        }
                    } else {
                        style[prop] = computed[prop];
                    }
                });

                if (isFirefox) {
                    if (element.scrollHeight > parseInt(computed.height))
                        style.overflowY = 'scroll';
                } else {
                    style.overflow = 'hidden';
                }
                div.textContent = element.value.replace(/<p><br><\/p>/g, "\n").replace(/<p>/g, "\n").replace(/<\/p>/g, "").replace(/<br>/g, "\n").replace(/<[^>]*>/g, '').substring(0, position);
                if (isInput)
                    div.textContent = div.textContent.replace(/\s/g, '\u00a0');
                var span = document.createElement('span');
                span.textContent = element.value.replace(/<p><br><\/p>/g, "\n").replace(/<p>/g, "\n").replace(/<\/p>/g, "").replace(/<br>/g, "\n").replace(/<[^>]*>/g, '').substring(position) || '.';
                div.appendChild(span);

                var coordinates = {
                    top: span.offsetTop + parseInt(computed['borderTopWidth']),
                    left: span.offsetLeft + parseInt(computed['borderLeftWidth']),
                    height: parseInt(computed['lineHeight'])
                };

                if (debug) {
                    span.style.backgroundColor = '#aaa';
                } else {
                    document.body.removeChild(div);
                }

                return coordinates;
            }

            if (typeof module != 'undefined' && typeof module.exports != 'undefined') {
                module.exports = getCaretCoordinates;
            } else if (isBrowser) {
                window.getCaretCoordinates = getCaretCoordinates;
            }

        }());
        var coordinates = getCaretCoordinates(element, index != 0 ? index : undefined, { debug: false });
        let hover = parentThis.template.querySelector('.hover');
        //hover.style.display = 'block'
        if (Number(coordinates.top) > 240) {
            hover.style.top = "265px"
            hover.style.zIndex = 1
        }
        else
            hover.style.top = Number(coordinates.top) + 40 + "px"
        hover.style.left = Number(coordinates.left) + 46 + "px"
        hover.style.zIndex = 1
    }


    selectedRecord=[];
    handelSelectedRecord(event){
        var objId = event.target.getAttribute('data-recid'); // get selected record Id 
        this.selectedRecord = this.lstResult.find(data => data.Id === objId); // find selected record from list 

        // replace name with <a> tag
     //   this.commentStr = this.commentStr.replace(new RegExp('@'+this.currentTagString ,'i'), '<a href="https://' +window.location.host+'/'+this.selectedRecord.Id+'" rel="noopener noreferrer" target="_blank">'+this.selectedRecord.Name + '</a>');
        this.commentStr = this.commentStr.replace(new RegExp('@'+this.currentTagString ,'i'), this.selectedRecord.Name);
        
        //empty suggestion list and string
        this.lstResult = [];
        this.currentTagString = '';

        this.handleAddTaggedRecord(this.selectedRecord);
        this.atTaggedRecords.push({Name:this.selectedRecord.Name, Id:objId, iconName:this.selectedRecord.iconName});

        this.commentStr = this.commentStr + ' ';
        const inputBox = this.template.querySelector('textarea');
        inputBox.value = this.commentStr;
        
        inputBox.focus();
        const index = this.commentStr.indexOf(this.selectedRecord.Name) + this.selectedRecord.Name.length;
        inputBox.setSelectionRange(index, index);
        
        this.isStillAt = false;
        let hover = this.template.querySelector('.hover');
        hover.style.display = 'none';
    }
    atTaggedRecords=[];
    @track allTaggedRecords=[];
        // add selected record to tagged list
        handleAddTaggedRecord(selectedRecord){
            let idAdded = false;
            for(let i = 0; i < this.allTaggedRecords.length; i++){
                if(selectedRecord.Id == this.allTaggedRecords[i].Id){
                    idAdded = true; break;
                }
            }
            if(!idAdded){
                this.allTaggedRecords.push({Name:selectedRecord.Name, Id:selectedRecord.Id, iconName:selectedRecord.iconName, objectName : selectedRecord.objectName,isUser:selectedRecord.isUser});
                if(selectedRecord.objectName == 'navpeII__Pipeline__c') {
                    this.addNewDeals(selectedRecord);
                }
                if(selectedRecord.objectName == 'navpeII__Fundraising__c') {
                    this.addNewFundRaising(selectedRecord);
                }
            }
        }

    getCaretTopPoint() {
        const sel = document.getSelection()
        const r = sel.getRangeAt(0)
        let rect
        let r2
        // supposed to be textNode in most cases
        // but div[contenteditable] when empty
        const node = r.startContainer
        const offset = r.startOffset
        if (offset > 0) {
            // new range, don't influence DOM state
            r2 = document.createRange()
            r2.setStart(node, (offset - 1))
            r2.setEnd(node, offset)
            // https://developer.mozilla.org/en-US/docs/Web/API/range.getBoundingClientRect
            // IE9, Safari?(but look good in Safari 8)
            rect = r2.getBoundingClientRect()
            return { left: rect.right, top: rect.top }
        } else if (offset < node.length) {
            r2 = document.createRange()
            // similar but select next on letter
            r2.setStart(node, offset)
            r2.setEnd(node, (offset + 1))
            rect = r2.getBoundingClientRect()
            return { left: rect.left, top: rect.top }
        } else { // textNode has length
            // https://developer.mozilla.org/en-US/docs/Web/API/Element.getBoundingClientRect
            rect = node.getBoundingClientRect()
            const styles = getComputedStyle(node)
            const lineHeight = parseInt(styles.lineHeight)
            const fontSize = parseInt(styles.fontSize)
            // roughly half the whitespace... but not exactly
            const delta = (lineHeight - fontSize) / 2
            return { left: rect.left, top: (rect.top + delta) }
        }
    }







    get optionsDeal() {
        return [
            {
                value: 'Legal Counsel',
                label: 'Legal Counsel',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Sell-side Advisor',
                label: 'Sell-side Advisor',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Buy-side Advisor',
                label: 'Buy-side Advisor',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Company Working Group',
                label: 'Company Working Group',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Other Service Provider',
                label: 'Other Service Provider',
                isSelected : false,
                iconName : "standard:account"
            },
        ];
    }
    /*add deal*/
    selectedItems = [];
    isPills = true;
    value = '';
    finalOption = [];
    /* @ save*/
    @track Item = false;

    isQuickAccountContact = false;
    closeQuickAccountContact(){
        this.isQuickAccountContact = false; 
        // let sectmodal = this.template.querySelector(".slds-modal");
        // let bodyClose = sectmodal.closest('body');
        // bodyClose.style.overflow = "auto";
        // console.log(bodyClose,'bodyClose');
    }

    isAccountPiclist = false;
    isAccountPiclist2 = false;
    isAccountPiclist3 = false;
    isContactLookup = false;
    isContactLookup2 = false;
    isContactLookup3 = false;
    value = '';
    get options() {
        return [
            {label: 'Select Value', value: 'selectValue'},
            { label: 'Record 1', value: 'record1' },
            { label: 'Record 2', value: 'record2' },
            { label: 'Record 3', value: 'record3' },
        ];
    }

    ShowAccountPiclist(event){
        this.isAccountPiclist = true;
        this.isContactLookup = false; 
        event.target.variant="brand";
    }

    ShowAccountPiclist2(){
        this.isAccountPiclist2 = true;
        this.isContactLookup2 = false; 
    }
    
    ShowAccountPiclist3(){
        this.isAccountPiclist3 = true;
        this.isContactLookup3 = false; 
    }

    ShowContactLookup(){
        this.isContactLookup = true; 
        this.isAccountPiclist = false; 
    }

    ShowContactLookup2(){
        this.isContactLookup2 = true; 
        this.isAccountPiclist2 = false; 
    }

    ShowContactLookup3(){
        this.isContactLookup3 = true; 
        this.isAccountPiclist3 = false; 
    }

    handleChecked(){
        this.Item = true;
    }

    handleaAddContactToDealTeam(){
        // const objChild = this.template.querySelector('c-add-Contact-To-Deal-Team');
        // objChild.openModal();
        this.isQuickAccountContact = false;
        this.isDiscoverOpen = true;
    }
    /*add Deal*/
    addDeal(){
        this.isQuickAccountContact = false;
        this.isModalOpen = false;
        this.isDiscoverOpen = true;
        
    }
    openDiscover(){

        /*const event = new ShowToastEvent({
            variant: 'success',
            message:
                'Firm "test" was updated.',
        });
        this.dispatchEvent(event);*/

        this.isaddContactToDealTeam = false;
        this.isDiscoverOpen = false;
        // this.isaddContactToFundraising = true;
    }
    /*add Deal*/
   
     
    handleRadioButton1(event){
      this.value = event.target.value;
      if(this.value == 'radio-1'){
        this.isAccountPiclist = true;
        this.isContactLookup = false;
        this.Item = true;
      }
      else if(this.value == 'radio-2'){
        this.isContactLookup = true;
        this.isAccountPiclist = false;
        this.Item = true;
      }
    } 
       
    handleRadioButton2(event){
      this.value = event.target.value;
      if(this.value == 'radio-3'){
        this.isAccountPiclist2 = true;
        this.isContactLookup2 = false;
        this.Item2 = true;        
      }
      else if(this.value == 'radio-4'){
        this.isContactLookup2 = true;
        this.isAccountPiclist2 = false;
        this.Item2 = true; 
      }
    }

    handleRadioButton3(event){
      this.value = event.target.value;
      if(this.value == 'radio-5'){
        this.isAccountPiclist3 = true;
        this.isContactLookup3 = false;
        this.Item3 = true; 
      }
      else if(this.value == 'radio-6'){
        this.isContactLookup3 = true;
        this.isAccountPiclist3 = false;
        this.Item3 = true;
      }
    }
    /* @save */
    @track options = [
        {
            value: 'Scott Goldchain',
            label: 'Scott Goldchain',
            isSelected : false,
            iconName : "custom:custom34"
        },
        {
            value: 'Cambridge Associates',
            label: 'Cambridge Associates',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'California State Teachers\' Retirement System',
            label: 'California State Teachers\' Retirement System',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Brillio Technologies',
            label: 'Brillio Technologies',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'VertexOne',
            label: 'VertexOne',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Senture',
            label: 'Senture',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Margot Wirth',
            label: 'Margot Wirth',
            isSelected: false,
            iconName: "standard:contact"
        },
        {
            value: 'Tiffany Black',
            label: 'Tiffany Black',
            isSelected: false,
            iconName: "standard:contact"
        },
        {
            value: 'Michael Yager',
            label: 'Michael Yager',
            isSelected: false,
            iconName: "standard:contact"
        },
        {
            value: 'ESG – Energy',
            label: 'ESG – Energy',
            isSelected: false,
            iconName: "custom:custom20"
        },
        {
            value: 'Cirrus IR Fund IV',
            label: 'Cirrus IR Fund IV',
            isSelected: false,
            iconName: "custom:custom34"
        },
        {
            value: 'Cirrus IR Fund III',
            label: 'Cirrus IR Fund III',
            isSelected: false,
            iconName: "custom:custom34"
        },
        // {
        //     value: 'ACI Worldwide',
        //     label: 'ACI Worldwide',
        //     isSelected: false,
        //     iconName: "standard:account"
        // },
        // {
        //     value: 'Disruptel',
        //     label: 'Disruptel',
        //     isSelected: false,
        //     iconName: "standard:account"
        // },
        // {
        //     value: 'Talkdesk',
        //     label: 'Talkdesk',
        //     isSelected: false,
        //     iconName: "standard:account"
        // },
        // {
        //     value: 'Senture',
        //     label: 'Senture',
        //     isSelected: false,
        //     iconName: "standard:account"
        // },
        // {
        //     value: 'Spinitar',
        //     label: 'Spinitar',
        //     isSelected: false,
        //     iconName: "standard:account"
        // },
        // {
        //     value: 'Ernest Health',
        //     label: 'Ernest Health',
        //     isSelected: false,
        //     iconName: "standard:account"
        // },
        // {
        //     value: 'One Equity Partners',
        //     label: 'One Equity Partners',
        //     isSelected: false,
        //     iconName: "standard:account"
        // },
        // {
        //     value: 'One Rock Capital Partners',
        //     label: 'One Rock Capital Partners',
        //     isSelected: false,
        //     iconName: "standard:account"
        // },
        // {
        //     value: 'Tailwind Capital',
        //     label: 'Tailwind Capital',
        //     isSelected: false,
        //     iconName: "standard:account"
        // },
        // {
        //     value: 'Sentinel Capital Partners',
        //     label: 'Sentinel Capital Partners',
        //     isSelected: false,
        //     iconName: "standard:account"
        // },
        // {
        //     value: 'Palladium Equity Partners',
        //     label: 'Palladium Equity Partners',
        //     isSelected: false,
        //     iconName: "standard:account"
        // },
        // {
        //     value: 'Peter Walter',
        //     label: 'Peter Walter',
        //     isSelected: false,
        //     iconName: "standard:contact"
        // },
        // {
        //     value: 'Mark Fisher',
        //     label: 'Mark Fisher',
        //     isSelected: false,
        //     iconName: "standard:contact"
        // },
        // {
        //     value: 'David Kindred',
        //     label: 'David Kindred',
        //     isSelected: false,
        //     iconName: "standard:contact"
        // },
        // {
        //     value: 'Darryl Santos',
        //     label: 'Darryl Santos',
        //     isSelected: false,
        //     iconName: "standard:contact"
        // },
        // {
        //     value: 'Erin Gruber',
        //     label: 'Erin Gruber',
        //     isSelected: false,
        //     iconName: "standard:contact"
        // },
        // {
        //     value: 'Steven Malone',
        //     label: 'Steven Malone',
        //     isSelected: false,
        //     iconName: "standard:contact"
        // },
        // {
        //     value: 'Project Screens',
        //     label: 'Project Screens',
        //     isSelected: false,
        //     iconName: "custom:custom47"
        // },
        // {
        //     value: 'Project Morada',
        //     label: 'Project Morada',
        //     isSelected: false,
        //     iconName: "custom:custom47"
        // },
        // {
        //     value: 'Project Cue',
        //     label: 'Project Cue',
        //     isSelected: false,
        //     iconName: "custom:custom47"
        // },
        // {
        //     value: 'Project Pearl',
        //     label: 'Project Pearl',
        //     isSelected: false,
        //     iconName: "custom:custom47"
        // },
        // {
        //     value: 'Project Radial',
        //     label: 'Project Radial',
        //     isSelected: false,
        //     iconName: "custom:custom47"
        // },
        // {
        //     value: 'BPO Services',
        //     label: 'BPO Services',
        //     isSelected: false,
        //     iconName: "custom:custom20"
        // },
        // {
        //     value: 'Customer Experience (AI)',
        //     label: 'Customer Experience (AI)',
        //     isSelected: false,
        //     iconName: "custom:custom20"
        // },
        // {
        //     value: 'Legal Process Outsourcing (LPO)',
        //     label: 'Legal Process Outsourcing (LPO)',
        //     isSelected: false,
        //     iconName: "custom:custom20"
        // },
        // {
        //     value: 'Procurement/Group Purchasing Organizations (GPO)',
        //     label: 'Procurement/Group Purchasing Organizations (GPO)',
        //     isSelected: false,
        //     iconName: "custom:custom20"
        // },
    ];

    handleKeyUp(event) {        
        this.value = event.target.value;
        let value = event.target.value;
        this.islistvisible = true;
        if (value.length > 1) {
            let arr = this.options.filter(e=> e.value.toLocaleLowerCase().match(value.toLocaleLowerCase()));
            console.log("search item",arr)
            this.finalOption = [...arr]
        }
        else
        {
            this.finalOption = [...this.options]
        }
    }

    itemSelect(event){
        let iselectedItem = event.target.innerHTML;
        console.log(iselectedItem);
        if(this.selectedItems.includes(iselectedItem))
        {

            this.selectedItems = this.selectedItems.filter(item => item !== iselectedItem);
            this.tempOptions.forEach((item,i)=>{
                if(item.value == iselectedItem)
                {
                    this.tempOptions[i].isSelected = false;
                }
            })
            
        }
        else
        {
            this.selectedItems.push(iselectedItem)
            this.tempOptions.forEach((item,i)=>{
                if(item.value == iselectedItem)
                {
                    this.tempOptions[i].isSelected = true;
                }
            })
        }
        console.log("nik_",JSON.parse(JSON.stringify(this.tempOptions)))
        this.finalOption =  [...this.tempOptions]
        this.islistvisible = false
    }
    handleChange(event){
        setTimeout(()=>{
            this.islistvisible = false;
           this.value ="";
        },200)
        console.log("listvisble@@@@@@@@@@@");
    }
    handleRemoveOnly(event){
        console.log("sss")
        console.log(JSON.parse(JSON.stringify(event)))
        let clickedItem = event.target.getAttribute("data-value")
        console.log(clickedItem)
        this.selectedItems = this.selectedItems.filter(item => item !== clickedItem);
            this.tempOptions.forEach((item,i)=>{
                if(item.value == clickedItem)
                {
                    this.tempOptions[i].isSelected = false;
                }
            })
            this.finalOption =  [...this.tempOptions]
    }


    @api
    recordId;
    @track isModalOpen = false;
    @track isDiscoverOpen = false;
    @track followuptaskremove = false;
    @track moreTask = false;
    @track isaddContactToFundraising = false;
    isFollowup=false;
    itemCount='2';
    subject='';
    @track TaggedRecord=[];
    // notesValue='';
    // notesValue='';
    columns = columns;
    tempOptions = [];
    connectedCallback(){
        this.tempOptions = this.options;
        this.finalOption =  [...this.tempOptions]
        if(this.recordId=='0038V00002VjXgJQAV')
        {
            this.subject='Add Meeting notes with Chin';
        }
        else{

        }
        
        
    }
    showmoreTask(event){
        if(this.moreTask){
            this.closefirsttask = true;
        }
        this.moreTask = true;
    }
    closeMoreTask(){
        this.moreTask = false;
    }
    closefirstTaskmethod(){
        this.closefirsttask = false;
    }

    
    data = [
        {
            id:1,
            Deals: 'TLK Group',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id:2,
            Deals: 'ResultsCX',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        
    ];
    selectedRows=[1,2];

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }
    get options1() {
        return [
            { label: 'Company', value: 'new' },
            { label: 'Intermediary', value: 'inProgress' },
            { label: 'Service Provider', value: 'finished' },
        ];
    }

    datevalAssignTo;
    tag1;
    @api
    openModal(recordsID) {
        // to open modal set isModalOpen tarck value as true

        this.datevalAssignTo = 'Jan 4, 2023';
        this.recordId=recordsID;
        this.isModalOpen = true;
        this.tag1='Matthew O\'Leary';
        this.subject='Discuss PortCo Companies and BPO Space';
        // this.notesValue="Tiago Brown indicates a new competitor, Fuze, is providing some challenges to their future growth. He indicates that Fuze has new technology that could disrupt the market. \n\nWe mention a deal we closed with Serenova (Project A), where we advised a similar sector to TalkDesk., we mentioned One Equity Partners bought the asset and were now looking for potential add-ons in this space. \n\nTiago Brown said he was interested in keeping up to date on anything we saw as interesting in this space. He isn’t looking to sell the business for at least another 12 months.";
        this.notesValue='';
        this.TaggedRecord=[
            {"objectName":null,"Name":"Matthew O'Leary","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:contact"},
            {"objectName":null,"Name":"Greg Brown","isUser":true,"Id":"001DN000002RwupYAC","iconName":"standard:contact"},
        ];
        
        // setTimeout(() => {

        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);
        
        if(this.recordId=='0038V00002VjXgJQAV')
        {
            this.subject='Add Meeting notes with Chin';
            // this.notesValue='Good call with Chin. Knows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. He’s clearly pitching some M&A synergies in this space aligned with our own thesis of consolidation in the BPO. He told me that TLK Group focus on front end BPO, which is the gap ResultsCX have in becoming end to end BPO provider. Also mentioned USA 800 as a Healthcare BPO specialist.Will follow up with Chin shortly. Best,Christine Wilkinson ';
        }
    }
    

    @api
    openNotificationModal() {
        // to open modal set isModalOpen tarck value as true

        this.datevalAssignTo = 'Jan 4, 2023';
        this.isModalOpen = true;
        this.tag1='Matthew O\'Leary';
        this.subject='Co-Invest Contact Review';
        // this.notesValue="Tiago Brown indicates a new competitor, Fuze, is providing some challenges to their future growth. He indicates that Fuze has new technology that could disrupt the market. \n\nWe mention a deal we closed with Serenova (Project A), where we advised a similar sector to TalkDesk., we mentioned One Equity Partners bought the asset and were now looking for potential add-ons in this space. \n\nTiago Brown said he was interested in keeping up to date on anything we saw as interesting in this space. He isn’t looking to sell the business for at least another 12 months.";
        this.notesValue='';
        this.isHomeNotification=true;
        this.TaggedRecord=[
            {"objectName":null,"Name":"Tiago Brown","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:contact"},
           ];
        
        // setTimeout(() => {

        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);
        
        if(this.recordId=='0038V00002VjXgJQAV')
        {
            this.subject='Add Meeting notes with Chin';
            // this.notesValue='Good call with Chin. Knows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. He’s clearly pitching some M&A synergies in this space aligned with our own thesis of consolidation in the BPO. He told me that TLK Group focus on front end BPO, which is the gap ResultsCX have in becoming end to end BPO provider. Also mentioned USA 800 as a Healthcare BPO specialist.Will follow up with Chin shortly. Best,Christine Wilkinson ';
        }
    }
    

    
    
    @api
    openAddNoteModal(recordsID) {
        // to open modal set isModalOpen tarck value as true

        // this.datevalAssignTo='';
        this.recordId=recordsID;
        this.isModalOpen = true;
        this.subject='';
        this.notesValue='';
        if(this.recordId=='a0F8c00000jfUxmEAE')
        {
            this.subject='';
            // this.notesValue='Good call with Chin. Knows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. He’s clearly pitching some M&A synergies in this space aligned with our own thesis of consolidation in the BPO. He told me that TLK Group focus on front end BPO, which is the gap ResultsCX have in becoming end to end BPO provider. Also mentioned USA 800 as a Healthcare BPO specialist.Will follow up with Chin shortly. Best,Christine Wilkinson ';
        }
        
        // setTimeout(() => {

        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);
        
        
       
    }

    @api
    openTagModal() {
        // to open modal set isModalOpen tarck value as true

        this.isDiscoverOpen = true;
      
    }
    closeModal() {
        // to close modal set isModalOpen tarck value as false
        this.isModalOpen = false;
        this.isDiscoverOpen = false;
        this.isaddContactToDealTeam = false;
        this.isaddContactToFundraising = false;
        this.isaddContactToFundraising = false;
            // let sectmodal = this.template.querySelector(".slds-modal");
            // let bodyClose = sectmodal.closest('body');
            // bodyClose.style.overflow = "auto";
            // console.log(bodyClose,'bodyClose');
    }
    handleSave() {

        /*const event = new ShowToastEvent({
            variant: 'success',
            message:
                'Firm "test" was updated.',
        });
        this.dispatchEvent(event);*/

        this.isModalOpen = false;
        this.isaddContactToDealTeam = true;
        // let sectmodal = this.template.querySelector(".slds-modal");

        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');
        //     this.isQuickAccountContact = true;  

        // setTimeout(() => {

        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);
    }
    isTag = false;
    handleTag() {
        this.isTag = !this.isTag;
    }


    handleCheck(event){
        let i;
        let checkboxes = this.template.querySelectorAll('[data-id="checkbox"]')
        for(i=0; i<checkboxes.length; i++) {
            checkboxes[i].checked = event.target.checked;
            if(event.target.checked){
                checkboxes[i].closest('.clrChange').classList.add('red');
            }else{
                checkboxes[i].closest('.clrChange').classList.remove('red');
            
            }
            
        }
        /*let bgWhite1 = this.template.querySelectorAll('clrChange')
        console.log("bgWhite1",bgWhite1)
        bgWhite1.classList.toggle('red1');
        bgWhite1.forEach((arrayElement, index) => {
            setTimeout(function(){
              console.log(lineItem[index]);
              bgWhite1.classList.toggle('red1');
           }, 0);
          });
       */
    }
   

    handleFollowup(){
        this.isFollowup = !this.isFollowup;
        this.followuptaskremove = true;
    }
    statusValue = 'Completed';
    priorityValue = 'Normal';

    get options() {
        return [
            { label: 'Completed', value: 'Completed' },
        ];
    }

    get priority() {
        return [
            { label: 'High', value: 'High' },
            { label: 'Normal', value: 'Normal' },
            { label: 'Low', value: 'Low' },
        ];
    }
    isAssign='Leonardo Meza';
    dateval;
    get dateValue(){
        if(this.dateval == undefined)
        {
          this.dateval = new Date().toISOString().substring(0, 10);
        }
        
        return this.dateval;
    }
    activeSections = ['Task'];
    handleAdvance(){
        // const accordion = this.template.querySelector('.example-accordion2');

        // accordion.activeSectionName = 'Task';
    }
   

    
    showDropDown(){
        let sldsIsOpenClass = this.template.querySelector(".slds-dropdown-trigger_click");
       // sldsIsOpenClass.classList.add("slds-is-open");
        
        const dropDown = this.template.querySelector('[data-id="listbox-id-1"]');
        const inputField = this.template.querySelector('[data-id="combobox-id-1"]');

            document.getElementById('combobox-id-1-730').onclick = function() {
                alert('div');
            };

    }
    alertmsglookup(){
        // alert("Take dropdown UI code from phase1, customlookuplwc, check in Dev Org");
    }
    hideDropDown(){
        let sldsIsOpenClass = this.template.querySelector(".slds-dropdown-trigger_click");
        sldsIsOpenClass.classList.remove("slds-is-open");
        
    }
/* add contact to deal */
clrChange(event){
    let bgWhite = event.target.closest('.clrChange')
    bgWhite.classList.toggle('red');
    
}
handleQuickCreateAccountContact(){
    // const objChild = this.template.querySelector('c-quic-Create-Account-Contact');
    // objChild.openModal();
    this.isModalOpen = false;
    // this.isaddContactToDealTeam = true;
    this.isDiscoverOpen = false;
}
// handleaAddContactToDealTeam(){
//     const objChild = this.template.querySelector('c-add-Contact-To-Deal-Team');
//     objChild.openModal();
//     this.isModalOpen = false;
// }

// UI-fix to handle scroll on drop down and calendar - jagriti//
tobottom(){
    window.setTimeout(()=>{
        this.template.querySelector('.slds-modal__content').scrollTop=10000;
    }, 100)       						 
}

@track inputFiles;

fileSelected(event) {
    this.inputFiles = event.target;
}

get disableImport() {
    return !this.inputFiles || this.inputFiles.files.length === 0;
} 

isImportNote=false;

handleImportNote(){
    this.isImportNote=true;
    this.isModalOpen=false;
}

closeImportModal(){
    this.isImportNote=false;
    this.isModalOpen=true;
    
}


/*expand logic*/
expandIcon = true;
// contarstIcon = false;
expandPopup(event){
    let popModal = this.template.querySelector('.customize');
    if(popModal.classList.contains('slds-modal_large')){
        popModal.classList.remove("slds-modal_large")
        this.expandIcon = true;
    }else{
        popModal.classList.add("slds-modal_large")
        this.expandIcon = false;
    }
    // popModal.classList.toggle("slds-modal_large");
    // if(popModal == "slds-modal_large"){
       
    //     this.expandIcon = false;
    //     console.log("510")
    // }else{
        
    //     this.expandIcon = false;
    //     console.log("5100")
    // }
    // console.log("popModal",popModal);
}


handleUploadFinished(event) {
    // Get the list of uploaded files
    const uploadedFiles = event.detail.files;
    let uploadedFileNames = '';
    for(let i = 0; i < uploadedFiles.length; i++) {
        uploadedFileNames += uploadedFiles[i].name + ', ';
    }
    this.dispatchEvent(
        new ShowToastEvent({
            title: 'Success',
            message: ' Files Imported Successfully',
            variant: 'success',
        }),
    );
    this.notesValue='File Content populated here';
    this.isImportNote=false;
    this.isModalOpen=true;
}


renderedCallback(){
    const style = document.createElement('style');
    style.innerText = `.slds-rich-text-editor__toolbar.slds-shrink-none{
        display:none;
    }
    .slds-file-selector__dropzone{
        padding: 0;
    }
    .slds-file-selector__body{
       max-width: 36px;
       overflow-x: hidden;
       white-space: nowrap;
       max-height: 28px;
       overflow: hidden;
       justify-content: start;
       gap: 15px;
       border: 1px solid #ddd;
    }
    .slds-file-selector__button{
       padding-left:10px;
    }
    .slds-pill__remove{display:none}
    .slds-rich-text-editor__toolbar{
        display:none !important;
    }
    .advance-font span.slds-accordion__summary-content {
        font-size: 12px;
        padding-top: 5px;
    }
    .advance-font svg.slds-accordion__summary-action-icon.slds-button__icon.slds-button__icon_left.slds-icon.slds-icon-text-default.slds-icon_x-small{
        width: 11px;
        height: 11px;
    }
    .detailsAccor .slds-accordion__summary-action{
        padding-left:0px;
    }
    .detailsAccor .slds-accordion__section.slds-is-open{
        background:#f3f3f3;
    }
    .detailsAccor .slds-accordion__summary{
        background:#fff;
    }
    .detailsAccor .slds-pill{
        background: #f3f3f3;
    }
    .seletedtag-datatable .slds-th__action {
        background: #f3f3f3 !important;
        box-shadow: none;
    }
    .seletedtag-datatable .slds-has-focus.slds-is-resizable .slds-th__action,
    .seletedtag-datatable .slds-has-focus.slds-is-resizable .slds-th__action:focus,
    .seletedtag-datatable .slds-has-focus.slds-is-resizable .slds-th__action:hover,
    .seletedtag-datatable .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
    .seletedtag-datatable .slds-is-resizable .slds-th__action:focus,
    .seletedtag-datatable .slds-is-resizable .slds-th__action:focus:hover,
    .seletedtag-datatable .slds-table th:focus,
    .seletedtag-datatable .slds-table th.slds-has-focus,
    .seletedtag-datatable .slds-table [role="gridcell"]:focus,
    .seletedtag-datatable .slds-table [role="gridcell"].slds-has-focus,
    .seletedtag-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th,
    .seletedtag-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td {
        box-shadow: none !important;
    }
    .seletedtag-datatable .slds-th__action:focus,
    .slds-th__action:hover,
    .seletedtag-datatable .slds-table tr:hover {
        box-shadow: none !important;
    }
    .seletedtag-datatable .slds-th__action {
        background: #f3f3f3 !important;
    }
    .seletedtag-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th {
        background: none !important;
    }
    .seletedtag-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td {
        background: none !important;
    }
    .seletedtag-datatable .slds-button:focus {
        box-shadow: none;
    }
    .seletedtag-datatable .slds-button:active {
        border: none;
    }
    .slds-table tbody tr {
        height: 40px !important;
    }
    .label_empty .slds-form-element__label:empty{
        display: none;
    }
    @media only screen and (min-width: 91em) and (max-width: 120em) { 
        .picklist-ht .slds-dropdown-trigger_click.slds-is-open .slds-dropdown, .slds-dropdown-trigger--click.slds-is-open .slds-dropdown{
            max-height: 228px !important;
            overflow-y: auto;
    }}
    .picklist-ht:last-child .slds-dropdown-trigger_click.slds-is-open:last-child .slds-dropdown:last-child, .slds-dropdown-trigger--click.slds-is-open:last-child .slds-dropdown:last-child{
        max-height: 152px;
        overflow-y: auto;
    }
    .picklist-ht .slds-dropdown-trigger_click.slds-is-open .slds-dropdown, .slds-dropdown-trigger--click.slds-is-open .slds-dropdown{
        max-height: 152px;
        overflow-y: auto;
    }
    `;
        this.template.querySelector('.main-Container-addnotemeetingemailcall')?.appendChild(style);
}
// jagriti : 10nov : 9pm
}