import { api, LightningElement, track } from 'lwc';
// import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getSearchableObjName from '@salesforce/apex/navatarAtTagCon.getSearchableObjName';
import getRelatedData from '@salesforce/apex/navatarAtTagCon.getRelatedData';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
import searchTags from '@salesforce/apex/JpmcNoteTagController.searchTags';
import getInteractionNote from '@salesforce/apex/JpmcInteractionNoteController.getNote';
import saveInteractionNote from '@salesforce/apex/JpmcInteractionNoteController.saveNote';

const columns = [
    { label: 'Name', type: 'text', fieldName: 'Deals', hideDefaultActions: true, cellAttributes: { class: 'slds-text-body_regular textColor' } },
    { label: 'Type', fieldName: 'name', hideDefaultActions: true, type: 'text', cellAttributes: { class: ' slds-text-body_regular ', iconName: { fieldName: 'dynamicIcon' } } },
];

/* JPMC demo (Home page): Note Template picklist – plain text; picking one replaces the Notes text */
const NOTE_TEMPLATES = {
    'Reference Checks': 'REFERENCE CHECK\nManager / Fund:\nReferee:\nReferee firm and role:\nRelationship to manager:\nPeriod of overlap:\nReference type: Manager-provided / Back-channel\nReference provided by:\n\n1. Investment process and discipline\n-\n2. Risk management\n-\n3. Team and key person\n-\n4. Culture and governance\n-\n5. Capacity and scalability\n-\n6. Would you invest with or work with them again?\n-\n\nRed flags:\n-\nOther managers mentioned:\n-\nOverall view: Positive / Neutral / Negative\n\nFollow-ups:\n-',
    'Quarterly Review': 'QUARTERLY REVIEW\nManager / Fund:\nQuarter:\nAttendees:\n\n1. Performance vs benchmark and peers\n-\n2. Attribution - what worked, what didn\'t\n-\n3. Exposure and positioning changes\n-\n4. Risk - drawdowns, limit breaches, liquidity\n-\n5. Team and organisation changes\n-\n6. Operations - reporting, service providers, incidents\n-\n7. Capacity and flows\n-\n\nRisk rating: Low / Medium / Medium-High / High\nRating changed: Yes / No\nNext touchpoint:\n\nFollow-ups:\n-',
    'Annual Review': 'ANNUAL REVIEW\nManager / Fund:\nReview year:\nAttendees:\n\n1. Annual performance and track record update\n-\n2. Strategy drift - still consistent with the original thesis?\n-\n3. Organisation - ownership, key people, succession, headcount\n-\n4. Operational due diligence refresh - service providers, audit, controls\n-\n5. Audited financial statements - opinion, issues\n-\n6. Terms and fees - changes, pass-through costs vs peers\n-\n7. Compliance and ESG updates\n-\n\nRecommendation: Retain / Watchlist / Redeem\nRisk rating: Low / Medium / Medium-High / High\nNext annual review:\n\nFollow-ups:\n-',
    'Manager Introduction / Initial DD': 'MANAGER INTRODUCTION / INITIAL DD\nManager / Fund:\nAttendees:\nSource of introduction:\n\n1. Firm overview - history, ownership, AUM\n-\n2. Strategy and edge\n-\n3. Team and key people\n-\n4. Portfolio construction and risk\n-\n5. Track record\n-\n6. Terms - liquidity, notice, lock-up, fees\n-\n7. Fit with the platform\n-\n\nNext steps: DDQ / Materials / References / Next meeting\n\nFollow-ups:\n-'
};

/* JPMC demo: Import Notes text for the "Reference Call – Thomas Hale (Millennium) re: Citadel" note */
const REF_CITADEL_IMPORT_NOTES = 'REFERENCE CHECK\nManager / Fund: Citadel / Citadel Tactical Trading Fund\nReferee: Thomas Hale\nReferee firm and role: Millennium Management, Portfolio Manager (Global Macro)\nRelationship to manager: Former PM on the Citadel Tactical Trading team; reported to Michael Sanderson\nPeriod of overlap: 2015-2022\nReference type: Manager-provided\nReference provided by: Sophia Bennett, Head of Investor Relations, Citadel\n\n1. Investment process and discipline\n- Repeatable process: macro views expressed through rates, FX and commodity options\n- Every new idea goes through the weekly risk committee before sizing; no exceptions for senior PMs\n2. Risk management\n- Drawdown limits per book (5% soft, 7.5% hard); central risk can cut positions without PM sign-off\n- Saw it enforced in March 2020 - books cut within a day, fund recovered by Q3\n3. Team and key person\n- Michael Sanderson runs the book day to day; deputy CIO cover since 2024 is credible\n- Junior PM turnover is high, senior team stable\n4. Culture and governance\n- Demanding and performance-driven; compliance strong and independent of the investment team\n5. Capacity and scalability\n- Main concern: fund has soft-closed twice; strategy works best below current size\n- Recommends securing capacity in writing before allocating\n6. Would you invest with or work with them again?\n- Yes - would allocate; rates the risk culture above most multi-strategy peers\n\nRed flags:\n- None on integrity or operations. Watch capacity and pass-through expenses\nOther managers mentioned:\n- ExodusPoint Capital Management - two former Tactical Trading PMs moved there in 2023\nOverall view: Positive\n\nFollow-ups:\n- Confirm capacity reservation wording in the side letter - Robert Lozano\n- Share reference summary with IC members before the final vote - Lauren Murphy';

/* Related To of the reference-call interaction created on first Save */
const REF_CITADEL_RELATED_TO = 'Citadel';

/* Import Notes text used by the original Events notes */
const IMPORT_NOTES_DEFAULT = 'Meeting with Tiago Brown Christine and I met with Tiago at their office in New York City. This was out first in-person meeting with Tiago – we have been in touch with him for the past couple of years, mainly through email.Taskdesk is an interesting company. It is trying to be a disrupter in an industry that typically has been very conservative about adopting any new technology. Our takeaway was that, in order to make any headway, they will need to get a flagship customer in 2023. Otherwise, they run the risk of running out of cash.Tiago has done quite well taking the company to its current state. While he gave no indication about raising capital, Christine and I felt that we need to figure out a way to stay close to him. I will try to set up another meeting towards the end of Q1. In addition, we should add Taskdesk to our active watchlist and keep tabs on any news / developments';

/* JPMC demo v2 (Home page): rich text Notes - formats shown in the toolbar
   (header and table have no button; they keep template headings and pasted tables) */
const JPMC_NOTE_FORMATS = ['font', 'size', 'bold', 'italic', 'underline', 'strike', 'list', 'indent', 'align', 'link', 'clean', 'header', 'table'];

// @mention list: size used to place it next to the typed text
const MENTION_LIST_WIDTH = 300;
const MENTION_LIST_HEIGHT = 230;
// placeholder typed at the cursor while a paste is being inserted (never left in the notes)
const PASTE_MARKER_PATTERN = /JPMCPASTEMARK\d+/;
const PASTE_MARKER_GLOBAL = /JPMCPASTEMARK\d+/g;

// fallback when the cursor can't be measured: bottom-right inside the Notes box
const MENTION_DEFAULT_STYLE = 'top:auto;bottom:12px;left:auto;right:24px;min-width:18rem;margin:0;';

// @mention tag icon per object (Funds use the account icon, as on the Home page HTML)
const TAG_ICONS = {
    Account: 'standard:account',
    Contact: 'standard:contact',
    navpeII__Fund__c: 'standard:account',
    navpeII__Pipeline__c: 'custom:custom47',
    Theme__c: 'custom:custom20'
};

const escapeHtml = (value) => String(value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* Plain text -> formatted rich text (same rules as textToRich() in Home_Page_JPMC_v2a.html):
   first line in CAPS -> heading; "1. ..." -> bold section; "- x" -> bullet list;
   "Label: value" (label up to 40 chars) -> bold label; blank line -> spacing */
const textToRich = (text) => {
    if (!text) {
        return '';
    }
    const lines = String(text).replace(/\r/g, '').split('\n');
    let out = '';
    let bullets = null;
    const flushBullets = () => {
        if (bullets) {
            out += '<ul>' + bullets.map(item => `<li>${item || '<br>'}</li>`).join('') + '</ul>';
            bullets = null;
        }
    };
    lines.forEach((raw, index) => {
        const line = raw.trim();
        if (/^[-•·*]\s?/.test(line)) {
            (bullets = bullets || []).push(escapeHtml(line.replace(/^[-•·*]\s?/, '')));
            return;
        }
        flushBullets();
        if (!line) {
            out += '<p><br></p>';
            return;
        }
        if (index === 0 && line === line.toUpperCase() && /[A-Z]/.test(line)) {
            out += `<h3>${escapeHtml(line)}</h3>`;
            return;
        }
        if (/^\d+\.\s/.test(line)) {
            out += `<p><b>${escapeHtml(line)}</b></p>`;
            return;
        }
        const labelMatch = line.match(/^([^:]{2,40}):\s*(.*)$/);
        if (labelMatch && !/^https?$/i.test(labelMatch[1])) {
            out += `<p><b>${escapeHtml(labelMatch[1])}:</b>${labelMatch[2] ? ' ' + escapeHtml(labelMatch[2]) : ''}</p>`;
            return;
        }
        out += `<p>${escapeHtml(line)}</p>`;
    });
    flushBullets();
    return out.replace(/(<p><br><\/p>)+$/, '');
};

/* Pasted HTML (Word / Outlook / browser) -> clean rich text (same rules as cleanPaste() in
   Home_Page_JPMC_v2a.html): keeps p, br, b/strong, i/em, u, s, lists, links (http/https/mailto),
   h1-h4 and tables; Word list paragraphs become real bullets; fonts, colours, classes and
   inline styles are removed */
const KEEP_TAGS = {
    P: 1, BR: 1, B: 1, STRONG: 1, I: 1, EM: 1, U: 1, S: 1, STRIKE: 1, UL: 1, OL: 1, LI: 1, A: 1,
    H1: 1, H2: 1, H3: 1, H4: 1, DIV: 1, BLOCKQUOTE: 1, TABLE: 1, TBODY: 1, THEAD: 1, TR: 1, TD: 1, TH: 1
};
const cleanPaste = (html) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    doc.querySelectorAll('style,script,meta,link,title,xml').forEach(node => node.remove());
    [...doc.querySelectorAll('span')].forEach(span => {
        if (/mso-list:\s*ignore/i.test(span.getAttribute('style') || '')) {
            span.remove();
        }
    });
    // Word list paragraphs -> <ul><li>
    [...doc.querySelectorAll('p')].forEach(paragraph => {
        if (!/MsoListParagraph/i.test(paragraph.className || '') && !/mso-list/i.test(paragraph.getAttribute('style') || '')) {
            return;
        }
        const item = doc.createElement('li');
        item.innerHTML = paragraph.innerHTML.replace(/^(\s|&nbsp;|[·•o§-])+/, '');
        const previous = paragraph.previousElementSibling;
        if (previous && previous.tagName === 'UL' && previous.dataset.word) {
            previous.appendChild(item);
        } else {
            const list = doc.createElement('ul');
            list.dataset.word = '1';
            list.appendChild(item);
            paragraph.before(list);
        }
        paragraph.remove();
    });
    const walk = (node) => [...node.childNodes].forEach(child => {
        if (child.nodeType === 8) {
            child.remove();
            return;
        }
        if (child.nodeType !== 1) {
            return;
        }
        walk(child);
        const tag = child.tagName;
        if (!KEEP_TAGS[tag]) {
            // keep bold / italic written as inline style on spans
            const style = child.getAttribute('style') || '';
            let wrapper = null;
            if (/font-weight:\s*(bold|[6-9]00)/i.test(style)) {
                wrapper = doc.createElement('b');
            } else if (/font-style:\s*italic/i.test(style)) {
                wrapper = doc.createElement('i');
            }
            if (wrapper) {
                while (child.firstChild) {
                    wrapper.appendChild(child.firstChild);
                }
                child.replaceWith(wrapper);
            } else {
                child.replaceWith(...child.childNodes);
            }
            return;
        }
        const href = tag === 'A' ? child.getAttribute('href') : null;
        [...child.attributes].forEach(attribute => child.removeAttribute(attribute.name));
        if (href && /^(https?:|mailto:)/i.test(href.trim())) {
            child.setAttribute('href', href.trim());
        }
        if (tag === 'DIV') {
            const paragraph = doc.createElement('p');
            while (child.firstChild) {
                paragraph.appendChild(child.firstChild);
            }
            child.replaceWith(paragraph);
        }
    });
    walk(doc.body);
    [...doc.body.querySelectorAll('p')].forEach(paragraph => {
        if (!paragraph.textContent.replace(/ /g, '').trim() && !paragraph.querySelector('br')) {
            paragraph.innerHTML = '<br>';
        }
    });
    return doc.body.innerHTML.trim();
};

// Text of rich text HTML (fallback for @mention when the cursor can't be read)
const richToText = (html) => String(html || '')
    .replace(/<\/(p|h[1-6]|li|div)>/gi, '\n').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');


export default class AddNotesPopupHomeNotification extends LightningElement {
    @track closefirsttask = true; 
    @track islistvisible = false;
    /* @ save */
    @track isQuickAccountContact = false;
    /* @ save */
    /*add deal*/
    @track isaddContactToDealTeam = false;
    value = 'role';
    @track isModalOpen=true;
    @track currentTagString = '';
    @track isStillAt = false;
    @track lstResult = [];
    data = [];
    selectedRows = [];
    isNoRecordFind = false;
    // store changed notes in variable
    handleChangeNotes(event) {
        this.commentStr = event.target.value;
    }
    searchableObjectStr;

    formats = [
        'font',
        'size',
        'bold',
        'italic',
        'underline',
        'strike',
        'list',
        'indent',
        'align',
        'link',
        'image',
        'clean',
        'table',
        'header',
        'color',
    ];

    recordData=[
        {"objectName":null,"Name":"Polyzen","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
        {"objectName":null,"Name":"Disruptel","isUser":true,"Id":"001DN000002RwupYAC","iconName":"standard:account"},
        {"objectName":null,"Name":"Talkdesk","isUser":true,"Id":"001DN000002RwumYAC","iconName":"standard:account"},
        {"objectName":null,"Name":"Senture","isUser":true,"Id":"001DN000002RwulYAC","iconName":"standard:account"},
        {"objectName":null,"Name":"Spinitar","isUser":true,"Id":"001DN000002RwukYAC","iconName":"standard:account"},
        {"objectName":null,"Name":"Houlihan Lokey","isUser":true,"Id":"001DN000002RwuQYAS","iconName":"standard:account"},
        {"objectName":null,"Name":"Piper Sandler","isUser":true,"Id":"001DN000002RwuLYAS","iconName":"standard:account"},
        {"objectName":null,"Name":"William Blair & Company","isUser":true,"Id":"001DN000002RwuGYAS","iconName":"standard:account"},
        {"objectName":null,"Name":"D. A. Davidson","isUser":true,"Id":"001DN000002RwuCYAS","iconName":"standard:account"},
        {"objectName":null,"Name":"Deutche Bank","isUser":true,"Id":"001DN000002RwuBYAS","iconName":"standard:account"},
        {"objectName":null,"Name":"Peter Walter","isUser":true,"Id":"001DN000002Rwu7YAC","iconName":"standard:contact"},
        {"objectName":null,"Name":"Mark Fisher","isUser":true,"Id":"001DN000002Rwu6YAC","iconName":"standard:contact"},
        {"objectName":null,"Name":"David Kindred","isUser":true,"Id":"001DN000002RwsAYAS","iconName":"standard:contact"},
        {"objectName":null,"Name":"Darryl Santos","isUser":true,"Id":"001DN000002Rws5YAC","iconName":"standard:contact"},
        {"objectName":null,"Name":"Erin Gruber","isUser":true,"Id":"001DN000002Rws0YAC","iconName":"standard:contact"},
        {"objectName":null,"Name":"Steven Malone","isUser":null,"Id":"001DN000002RunfYAC","iconName":"standard:contact"},
        {"objectName":null,"Name":"Project Screens","isUser":null,"Id":"001DN000002RufqYAC","iconName":"custom:custom47"},
        {"objectName":null,"Name":"Project Morada","isUser":null,"Id":"003DN000001n6UrYAI","iconName":"custom:custom47"},
        {"objectName":null,"Name":"Project Cue","isUser":null,"Id":"a0qDN0000004CGuYAM","iconName":"custom:custom47"},
        {"objectName":null,"Name":"Project Pearl","isUser":null,"Id":"a0qDN0000004CGkYAM","iconName":"custom:custom47"},
        {"objectName":null,"Name":"Project Radial","isUser":null,"Id":"a0qDN0000004CDYYA2","iconName":"custom:custom47"},
        {"objectName":null,"Name":"ESG – Energy","isUser":null,"Id":"a0p8c000007rmmsAAA","iconName":"custom:custom20"},
        {"objectName":null,"Name":"Payroll & Benefits Deals - $25 to $100mn","isUser":null,"Id":"a0p8c000007rkt5AAA","iconName":"custom:custom20"},
        {"objectName":null,"Name":"Senture - Early Look","isUser":null,"Id":"a0p8c000007rl23AAA","iconName":"custom:custom20"},
        {"objectName":null,"Name":"Customer Experience (AI)","isUser":null,"Id":"a0qDN0000004CCpYAM","iconName":"custom:custom20"},
        {"objectName":null,"Name":"Legal Process Outsourcing (LPO)","isUser":null,"Id":"a0qDN0000004CCkYAM","iconName":"custom:custom20"},
        {"objectName":null,"Name":"Procurement/Group Purchasing Organizations (GPO)","isUser":null,"Id":"a0BDN0000009IoF2AU","iconName":"custom:custom20"},
         ];

         fetchSearchableObjects(){
            getSearchableObjName().then(data => {
                this.searchableObjectStr = data;
               
            }).catch(error => {
                this.isLoading = false;
            });
        }

        value = 'BusinessDevelopment';
        get interactionTypeOption() {
            return [
                { label: 'Business Development', value: 'BusinessDevelopment' },
                { label: 'Deal', value: 'deal' },
                { label: 'Relationship', value: 'relationship' },
                { label: 'Other', value: 'Other' },
            ];
        }

    test(event) {
        //alert('onkeyPres')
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
        
            let arr = this.recordData.filter(e=> e.Name.toLocaleLowerCase().match(this.currentTagString.toLocaleLowerCase()));
            if(arr.length==0){
                this.isNoRecordFind = true;
            }
            else{
                this.isNoRecordFind = false;
            }
            
            console.log('arrr='+arr);
            this.lstResult = [...arr]
            let hover = this.template.querySelector('.hover');
            hover.style.display = 'block';
            
        }else{
            this.lstResult = [];
        }
    }


    @track key;
    @track keyCode;
    test1(event) {
        //alert('oninput')
        if(event.key == '@')
        {
          setTimeout(()=>{
            // this.update(event.target,this,this.textIndex)
          },100)
        }
        else
        {
          if(event.target.keyCode ){
            this.template.querySelector('.hover').style.display='none';
          }else{
            this.test2(event.target,this,this.textIndex);
          }
          
        }
    }

    test2(param1,param2,param3){
        setTimeout(()=>{
          if(this.keyCode == 32){
              this.currentTagString = '';
            this.isStillAt = false;
            this.template.querySelector('.hover').style.display='none';
            this.lstResult = [];
          }
          else if(this.key == 2 || this.keyCode == 50)
          {
            //this.update(param1,param2,param3);
            this.isStillAt = true;
          }
          
          this.key = '';
          this.keyCode = '' 
        },500)
      }

      update(element,parentThis,index) {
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
            div.textContent = element.value.replace(/<p><br><\/p>/g,"\n").replace(/<p>/g,"\n").replace(/<\/p>/g,"").replace(/<br>/g,"\n").replace(/<[^>]*>/g, '').substring(0, position);
            if (isInput)
              div.textContent = div.textContent.replace(/\s/g, '\u00a0');
            var span = document.createElement('span');
            span.textContent = element.value.replace(/<p><br><\/p>/g,"\n").replace(/<p>/g,"\n").replace(/<\/p>/g,"").replace(/<br>/g,"\n").replace(/<[^>]*>/g, '').substring(position) || '.';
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
        var coordinates = getCaretCoordinates(element, index != 0?index:undefined, { debug: false });
        let hover = parentThis.template.querySelector('.hover');
        
        /*function myPosition(position) {
            var x = position.clientX;
            var y = position.clientY;
            alert(x, y);
        }*/

       //alert(coordinates.top);
        if(Number(coordinates.top) > 240)
        {
            //hover.style.top = "265px"
            //hover.style.left = "265px"
            //hover.style.zIndex  = 1
            hover.style.top = "126px"
            hover.style.left = "131px"
            hover.style.zIndex  = 1
        }
        else {
          hover.style.top = Number(coordinates.top)+40+"px"
          hover.style.left = Number(coordinates.left)+46+"px"
          hover.style.zIndex  = 1
        }
      }

      /*myPosition(event){
        var x = event.clientX;
        var y = event.clientX;
        alert(x,y)
      }*/


      

    selectedRecord=[];
    handleSelectLookup(event){
        let selectedRecord = JSON.parse(event.detail);
        this.handleAddTaggedRecord(selectedRecord);
        //this.allTaggedRecords.push({Name:selectedRecord.Name, Id:selectedRecord.Id, icon:selectedRecord.iconName, objectName:selectedRecord.objectName});
    }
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

    handleNoRecordFound(event){        
        this.isNoRecordFind = false;    
        //const textBox = this.template.querySelector('[data-id="textAreaBox"]');
        //textBox.value="";    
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
            { label: 'New', value: 'new' },
            { label: 'Role', value: 'role' },
            { label: 'Finished', value: 'finished' },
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
    closeQuickAccountContact() {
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
            { label: 'Select Value', value: 'selectValue' },
            { label: 'Record 1', value: 'record1' },
            { label: 'Record 2', value: 'record2' },
            { label: 'Record 3', value: 'record3' },
        ];
    }

    ShowAccountPiclist(event) {
        this.isAccountPiclist = true;
        this.isContactLookup = false;
        event.target.variant = "brand";
    }

    ShowAccountPiclist2() {
        this.isAccountPiclist2 = true;
        this.isContactLookup2 = false;
    }

    ShowAccountPiclist3() {
        this.isAccountPiclist3 = true;
        this.isContactLookup3 = false;
    }

    ShowContactLookup() {
        this.isContactLookup = true;
        this.isAccountPiclist = false;
    }

    ShowContactLookup2() {
        this.isContactLookup2 = true;
        this.isAccountPiclist2 = false;
    }

    ShowContactLookup3() {
        this.isContactLookup3 = true;
        this.isAccountPiclist3 = false;
    }

    handleChecked() {
        this.Item = true;
    }

    handleaAddContactToDealTeam() {
        // const objChild = this.template.querySelector('c-add-Contact-To-Deal-Team');
        // objChild.openModal();
        this.isQuickAccountContact = false;
        this.isDiscoverOpen = true;
    }
    /*add Deal*/
    addDeal() {

        // const event = new ShowToastEvent({
        //     //title: 'Get Help',
        //     variant: 'success',
        //     message:
        //         'These records has been created',
        // });
        // this.dispatchEvent(event);

        this.isQuickAccountContact = false;
        this.isModalOpen = false;
        this.isDiscoverOpen = true;

    }
    openDiscover() {
        this.isaddContactToDealTeam = false;
        this.isDiscoverOpen = false;
        this.isaddContactToFundraising = true;
    }
    /*add Deal*/


    handleRadioButton1(event) {
        this.value = event.target.value;
        if (this.value == 'radio-1') {
            this.isAccountPiclist = true;
            this.isContactLookup = false;
            this.Item = true;
        }
        else if (this.value == 'radio-2') {
            this.isContactLookup = true;
            this.isAccountPiclist = false;
            this.Item = true;
        }
    }

    handleRadioButton2(event) {
        this.value = event.target.value;
        if (this.value == 'radio-3') {
            this.isAccountPiclist2 = true;
            this.isContactLookup2 = false;
            this.Item2 = true;
        }
        else if (this.value == 'radio-4') {
            this.isContactLookup2 = true;
            this.isAccountPiclist2 = false;
            this.Item2 = true;
        }
    }

    handleRadioButton3(event) {
        this.value = event.target.value;
        if (this.value == 'radio-5') {
            this.isAccountPiclist3 = true;
            this.isContactLookup3 = false;
            this.Item3 = true;
        }
        else if (this.value == 'radio-6') {
            this.isContactLookup3 = true;
            this.isAccountPiclist3 = false;
            this.Item3 = true;
        }
    }
    /* @save */
    @track options = [
        {
            value: 'Polyzen',
            label: 'Polyzen',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Disruptel',
            label: 'Disruptel',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Talkdesk',
            label: 'Talkdesk',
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
            value: 'Spinitar',
            label: 'Spinitar',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Houlihan Lokey',
            label: 'Houlihan Lokey',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Piper Sandler',
            label: 'Piper Sandler',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'William Blair & Company',
            label: 'William Blair & Company',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'D. A. Davidson',
            label: 'D. A. Davidson',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Deutche Bank',
            label: 'Deutche Bank',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Peter Walter',
            label: 'Peter Walter',
            isSelected: false,
            iconName: "standard:contact"
        },
        {
            value: 'Mark Fisher',
            label: 'Mark Fisher',
            isSelected: false,
            iconName: "standard:contact"
        },
        
        {
            value: 'David Kindred',
            label: 'David Kindred',
            isSelected: false,
            iconName: "standard:contact"
        },
        {
            value: 'Darryl Santos',
            label: 'Darryl Santos',
            isSelected: false,
            iconName: "standard:contact"
        },
        {
            value: 'Erin Gruber',
            label: 'Erin Gruber',
            isSelected: false,
            iconName: "standard:contact"
        },
        {
            value: 'Steven Malone',
            label: 'Steven Malone',
            isSelected: false,
            iconName: "standard:contact"
        },
        {
            value: 'Project Screens',
            label: 'Project Screens',
            isSelected: false,
            iconName: "custom:custom47"
        },
        {
            value: 'Project Morada',
            label: 'Project Morada',
            isSelected: false,
            iconName: "custom:custom47"
        },
        {
            value: 'Project Cue',
            label: 'Project Cue',
            isSelected: false,
            iconName: "custom:custom47"
        },
        {
            value: 'Project Pearl',
            label: 'Project Pearl',
            isSelected: false,
            iconName: "custom:custom47"
        },
        {
            value: 'Project Radial',
            label: 'Project Radial',
            isSelected: false,
            iconName: "custom:custom47"
        },
        {
            value: 'ESG – Energy',
            label: 'ESG – Energy',
            isSelected: false,
            iconName: "custom:custom20"
        },
        {
            value: 'Payroll & Benefits Deals - $25 to $100mn',
            label: 'Payroll & Benefits Deals - $25 to $100mn',
            isSelected: false,
            iconName: "custom:custom20"
        },
        {
            value: 'Senture - Early Look',
            label: 'Senture - Early Look',
            isSelected: false,
            iconName: "custom:custom20"
        },
        {
            value: 'Customer Experience (AI)',
            label: 'Customer Experience (AI)',
            isSelected: false,
            iconName: "custom:custom20"
        },
        {
            value: 'Legal Process Outsourcing (LPO)',
            label: 'Legal Process Outsourcing (LPO)',
            isSelected: false,
            iconName: "custom:custom20"
        },
        {
            value: 'Procurement/Group Purchasing Organizations (GPO)',
            label: 'Procurement/Group Purchasing Organizations (GPO)',
            isSelected: false,
            iconName: "custom:custom20"
        },
    ];

    value = '';

    get options1() {
        return [
            { label: 'Company', value: 'new' },
            { label: 'Intermediary', value: 'inProgress' },
            { label: 'Service Provider', value: 'finished' },
        ];
    }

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
    handleChange(event) {
        setTimeout(() => {
            this.islistvisible = false;
            this.value = "";
        }, 200)
        console.log("listvisble@@@@@@@@@@@");
    }
    handleRemoveOnly(event) {
        console.log("sss")
        console.log(JSON.parse(JSON.stringify(event)))
        let clickedItem = event.target.getAttribute("data-value")
        console.log(clickedItem)
        this.selectedItems = this.selectedItems.filter(item => item !== clickedItem);
        this.tempOptions.forEach((item, i) => {
            if (item.value == clickedItem) {
                this.tempOptions[i].isSelected = false;
            }
        })
        this.finalOption = [...this.tempOptions]
    }


    @api
    recordId;
    @track isModalOpen = false;
    @track isDiscoverOpen = false;
    @track followuptaskremove = false;
    @track moreTask = false;
    @track isaddContactToFundraising = false;
    isFollowup = false;
    itemCount = '3';
    subject = '';
    tags1 = true;
    tags2 = true;
    tags3 = true;
    // notesValue='';
    // notesValue='';
    // Notes shown in the editor. Declared so every change refreshes the editor
    // (pasted text, saved notes loaded on reopen).
    notesValue;
    columns = columns;
    tempOptions = []
    connectedCallback() {
        this.fetchSearchableObjects();
        this.isModalOpen=false;
        this.tempOptions = this.options;
        this.finalOption = [...this.tempOptions]
        if (this.recordId == '0038V00002VjXgJQAV') {
            this.subject = 'Add Meeting notes with Chin';

        }


    }
    showmoreTask(event) {
        if (this.moreTask) {
            this.closefirsttask = true;
        }
        this.moreTask = true;
    }
    closeMoreTask() {
        this.moreTask = false;
    }
    closefirstTaskmethod() {
        this.closefirsttask = false;
    }


    data1 = [
        {
            id: 1,
            Deals: 'TLK Group',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id: 2,
            Deals: 'ResultsCX',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id: 3,
            Deals: 'Alex Wong',
            name: 'Contact',
            dynamicIcon: 'standard:contact'
        }

    ];
    selectedRows1 = [1, 2, 3];

    data2 = [
        {
            id: 1,
            Deals: 'Sterling Solutions',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id: 2,
            Deals: 'Abridge',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id: 3,
            Deals: 'Ryan Cooper',
            name: 'contact',
            dynamicIcon: 'standard:contact'
        },

        {
            id: 4,
            Deals: 'Brittany Jordan',
            name: 'contact',
            dynamicIcon: 'standard:contact'
        },

        {
            id: 5,
            Deals: 'Shiv Rao',
            name: 'contact',
            dynamicIcon: 'standard:contact'
        }
    ];
    selectedRows2 = [1, 2, 3, 4, 5];

    data3 = [
        {
            id: 1,
            Deals: 'Houlihan Lokey',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id: 2,
            Deals: 'Chris Powers',
            name: 'Contact',
            dynamicIcon: 'standard:contact',
        }
    ];
    selectedRows3 = [1, 2];

    /* JPMC demo: Suggested Tags after Save on the reference call note */
    dataRefCitadel = [
        { id: 1, Deals: 'Citadel', name: 'Company', dynamicIcon: 'standard:account' },
        { id: 2, Deals: 'Sophia Bennett', name: 'Contact', dynamicIcon: 'standard:contact' },
        { id: 3, Deals: 'Michael Sanderson', name: 'Contact', dynamicIcon: 'standard:contact' },
        { id: 4, Deals: 'Citadel Tactical Trading Fund', name: 'Fund', dynamicIcon: 'standard:account' },
        { id: 5, Deals: 'Project Screens', name: 'Deal', dynamicIcon: 'custom:custom47' },
        { id: 6, Deals: 'Millennium Management', name: 'Company', dynamicIcon: 'standard:account' },
        { id: 7, Deals: 'ExodusPoint Capital Management', name: 'Company', dynamicIcon: 'standard:account' }
    ];
    selectedRowsRefCitadel = [1, 2, 3, 4, 5, 6, 7];

    /* JPMC demo: Note Template picklist (shown only when the parent sets show-note-template) */
    @api showNoteTemplate = false;
    noteTemplateValue = '';
    isRefCitadel = false;
    isMeetingNote = false;
    jpmcPrevTags;
    @track refCitadelDetails = {};

    // Home page: let the Notes box grow with long template text so it doesn't cover the Tag icon below
    get notesEditorStyle() {
        return this.showNoteTemplate
            ? 'width: 95%;min-height: 200px;border-color: #c3c3c3;border-radius: 4px;'
            : 'width: 95%;height: 200px;border-color: #c3c3c3;border-radius: 4px;';
    }

    get noteTemplateOptions() {
        return [{ label: '--None--', value: '' }].concat(
            Object.keys(NOTE_TEMPLATES).map(k => ({ label: k, value: k }))
        );
    }

    handleNoteTemplateChange(event) {
        this.noteTemplateValue = event.detail.value;
        if (this.noteTemplateValue) {
            this.notesValue = textToRich(NOTE_TEMPLATES[this.noteTemplateValue]);
        }
    }

    /* ---------- JPMC demo v2: rich text Notes (Home page only) ---------- */
    jpmcNoteFormats = JPMC_NOTE_FORMATS;
    mentionQuery = '';
    mentionTimer;
    @track mentionResults = [];
    showMention = false;
    mentionStyle = MENTION_DEFAULT_STYLE;

    get hasNoMentionResults() {
        return this.mentionResults.length === 0;
    }

    get jpmcNotesEditor() {
        return this.template.querySelector('.jpmc-rte lightning-input-rich-text');
    }

    handleJpmcNotesChange(event) {
        const value = event.target.value || '';
        // a paste is waiting for its placeholder to reach the editor: swap it now
        if (this.pendingPaste && value.includes(this.pendingPaste.marker)) {
            this.applyPendingPaste(value);
            return;
        }
        // never leave a placeholder behind in the notes
        if (PASTE_MARKER_PATTERN.test(value)) {
            this.notesValue = value.replace(PASTE_MARKER_GLOBAL, '');
            return;
        }
        this.notesValue = value;
        this.checkMention();
    }

    // Paste keeps formatting: HTML (Word / Outlook / browser) is cleaned, plain text is formatted
    handleJpmcPaste = (event) => {
        const clipboard = event.clipboardData;
        if (!clipboard) {
            return;
        }
        const html = clipboard.getData('text/html');
        const text = clipboard.getData('text/plain');
        if (!html && !text) {
            return;
        }
        let rich;
        try {
            rich = html ? cleanPaste(html) : textToRich(text);
        } catch (e) {
            rich = textToRich(text || richToText(html));
        }
        event.preventDefault();
        event.stopPropagation();
        this.insertRichAtCursor(rich);
    };

    // Puts rich text where the cursor is: a placeholder is typed at the cursor, then swapped for
    // the HTML as soon as the editor reports it (it can arrive a moment later).
    pendingPaste = null;

    insertRichAtCursor(rich) {
        const editor = this.jpmcNotesEditor;
        const marker = 'JPMCPASTEMARK' + Date.now();
        this.pendingPaste = { marker, rich };
        try {
            editor.insertTextAtCursor(marker);
        } catch (e) {
            // cursor position not available: add the pasted notes at the end
            this.pendingPaste = null;
            this.notesValue = (this.notesValue || '').replace(PASTE_MARKER_GLOBAL, '') + rich;
            return;
        }
        this.applyPendingPaste(editor.value);
        // last resort: if the placeholder never shows up, add the notes at the end
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        setTimeout(() => this.applyPendingPaste(editor.value, true), 400);
    }

    applyPendingPaste(current, isFinalTry) {
        const pending = this.pendingPaste;
        if (!pending) {
            return;
        }
        if (current && current.includes(pending.marker)) {
            this.pendingPaste = null;
            // the notes were already added at the end (placeholder came very late): just drop it
            if (pending.isAppended && this.containsPaste(current, pending.rich)) {
                this.notesValue = current.replace(PASTE_MARKER_GLOBAL, '');
                return;
            }
            const [left, right] = current.split(pending.marker);
            const openTags = left.match(/<(p|h[1-6]|li)(\s[^>]*)?>/gi) || [];
            const lastOpen = openTags.length ? openTags[openTags.length - 1] : '<p>';
            const block = lastOpen.replace(/^<([a-z0-9]+).*$/i, '$1').toLowerCase();
            this.notesValue = (left + `</${block}>` + pending.rich + `<${block}>` + right)
                .replace(PASTE_MARKER_GLOBAL, '')
                .replace(/<(p|h[1-6]|li)>\s*<\/\1>/gi, '');
            return;
        }
        if (isFinalTry && !pending.isAppended) {
            // placeholder not reported yet: add the notes at the end, but keep watching for it
            // so a late placeholder is removed (or swapped) instead of losing the pasted text
            pending.isAppended = true;
            this.notesValue = (current || this.notesValue || '').replace(PASTE_MARKER_GLOBAL, '') + pending.rich;
            // eslint-disable-next-line @lwc/lwc/no-async-operation
            setTimeout(() => {
                if (this.pendingPaste === pending) {
                    this.pendingPaste = null;
                }
            }, 5000);
        }
    }

    // Is the pasted text already in the notes? (compares the start of its plain text)
    containsPaste(html, rich) {
        const probe = richToText(rich).replace(/\s+/g, ' ').trim().slice(0, 40);
        return !probe || richToText(html).replace(/\s+/g, ' ').includes(probe);
    }

    // "@" + 2 characters before the cursor opens the tag list
    checkMention() {
        let before = '';
        try {
            const selection = window.getSelection();
            if (selection && selection.rangeCount && selection.anchorNode && selection.anchorNode.nodeType === 3) {
                before = selection.anchorNode.textContent.slice(0, selection.anchorOffset);
            }
        } catch (e) {
            before = '';
        }
        const caretRect = this.getCaretRect();
        if (!before) {
            const lines = richToText(this.notesValue).replace(/\n+$/, '').split('\n');
            before = lines[lines.length - 1] || '';
        }
        const match = before.match(/@([\w .&()/'-]{2,})$/);
        if (!match) {
            this.closeMention();
            return;
        }
        const query = match[1];
        this.positionMention(caretRect);
        if (query === this.mentionQuery) {
            return;
        }
        this.mentionQuery = query;
        clearTimeout(this.mentionTimer);
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this.mentionTimer = setTimeout(() => {
            searchTags({ searchTerm: query })
                .then(rows => {
                    if (this.mentionQuery !== query) {
                        return;
                    }
                    this.mentionResults = rows.map(row => ({ ...row, iconName: TAG_ICONS[row.objectName] || 'standard:record' }));
                    this.showMention = true;
                })
                .catch(() => {
                    this.mentionResults = [];
                    this.showMention = true;
                });
        }, 300);
    }

    // On-screen box of the cursor, tried several ways (some browsers / security layers hide one
    // or another): the letter just before the cursor, the selection's own boxes, the line's box.
    // Returns { top, bottom, right, isLine } or null when the cursor can't be measured.
    getCaretRect() {
        const hasSize = rect => rect && (rect.width || rect.height);
        let range;
        try {
            const selection = window.getSelection();
            if (!selection || !selection.rangeCount) {
                return null;
            }
            range = selection.getRangeAt(0);
        } catch (e) {
            return null;
        }
        try {
            const node = range.startContainer;
            const offset = range.startOffset;
            if (node && node.nodeType === 3 && offset > 0) {
                const charRange = document.createRange();
                charRange.setStart(node, offset - 1);
                charRange.setEnd(node, offset);
                const charRect = charRange.getBoundingClientRect();
                if (hasSize(charRect)) {
                    return { top: charRect.top, bottom: charRect.bottom, right: charRect.right, isLine: false };
                }
            }
        } catch (e) {
            // try the next way
        }
        try {
            const rects = range.getClientRects();
            const rect = rects && rects.length ? rects[rects.length - 1] : range.getBoundingClientRect();
            if (hasSize(rect)) {
                return { top: rect.top, bottom: rect.bottom, right: rect.right, isLine: false };
            }
        } catch (e) {
            // try the next way
        }
        try {
            const container = range.startContainer;
            const element = container.nodeType === 1 ? container : container.parentElement;
            const rect = element ? element.getBoundingClientRect() : null;
            if (hasSize(rect)) {
                // the line's box: its height is right, but not where the text ends
                return { top: rect.top, bottom: rect.bottom, right: rect.right, isLine: true };
            }
        } catch (e) {
            // cursor can't be measured
        }
        return null;
    }

    // Places the tag list inside the Notes box: just right of the "@text" when there is room,
    // otherwise just below (or above) that line. Unknown cursor: bottom-right inside the box.
    positionMention(caret) {
        const wrapper = this.template.querySelector('.jpmc-rte');
        const box = wrapper ? wrapper.getBoundingClientRect() : null;
        if (!box || !caret || caret.bottom <= box.top || caret.top >= box.bottom) {
            this.mentionStyle = MENTION_DEFAULT_STYLE;
            return;
        }
        const lineTop = caret.top - box.top;
        const lineBottom = caret.bottom - box.top;
        const rightOfText = caret.right - box.left + 6;
        const roomOnRight = !caret.isLine && rightOfText + MENTION_LIST_WIDTH <= box.width - 8;
        let vertical;
        let left;
        if (roomOnRight) {
            left = rightOfText;
            // start level with the line, or end level with it when there is no room below in the box
            vertical = box.height - lineTop >= MENTION_LIST_HEIGHT
                ? `top:${Math.round(lineTop)}px;bottom:auto;`
                : `top:auto;bottom:${Math.round(box.height - lineBottom)}px;`;
        } else {
            left = Math.max(8, Math.min(caret.right - box.left - 40, box.width - MENTION_LIST_WIDTH - 8));
            vertical = box.height - lineBottom >= MENTION_LIST_HEIGHT
                ? `top:${Math.round(lineBottom + 2)}px;bottom:auto;`
                : `top:auto;bottom:${Math.round(box.height - lineTop + 2)}px;`;
        }
        this.mentionStyle = `${vertical}left:${Math.round(left)}px;right:auto;min-width:18rem;margin:0;`;
    }

    closeMention() {
        clearTimeout(this.mentionTimer);
        this.mentionQuery = '';
        this.mentionResults = [];
        this.showMention = false;
    }

    // Picking a name puts it in Notes in place of "@text" and adds the tag pill
    handleMentionPick(event) {
        event.preventDefault();
        const option = this.mentionResults.find(row => row.recordId === event.currentTarget.dataset.id);
        if (!option) {
            return;
        }
        const typed = '@' + escapeHtml(this.mentionQuery);
        const html = this.notesValue || '';
        const at = html.lastIndexOf(typed);
        if (at >= 0) {
            this.notesValue = html.slice(0, at) + escapeHtml(option.name) + '&nbsp;' + html.slice(at + typed.length);
        }
        if (!this.allTaggedRecords.some(tagged => tagged.Id === option.recordId)) {
            this.allTaggedRecords.push({ Name: option.name, Id: option.recordId, iconName: option.iconName, objectName: option.objectName });
        }
        this.closeMention();
        const editor = this.jpmcNotesEditor;
        if (editor) {
            editor.focus();
        }
    }

    resetJpmcState() {
        this.noteTemplateValue = '';
        if (this.showNoteTemplate) {
            this.closeMention();
            this.allTaggedRecords = [];
        }
        if (this.isRefCitadel || this.isMeetingNote) {
            this.isRefCitadel = false;
            this.isMeetingNote = false;
            this.tags1 = this.jpmcPrevTags.tags1;
            this.tags2 = this.jpmcPrevTags.tags2;
            this.tags3 = this.jpmcPrevTags.tags3;
        }
    }

    /* JPMC demo: "Edit Note" from the Upcoming Meetings pop-up - standard Events note,
       subject and contact pre-filled, no template pre-selected; Save shows the toast */
    @api
    openModalMeetingNote(meetingNote) {
        this.jpmcPrevTags = { tags1: this.tags1, tags2: this.tags2, tags3: this.tags3 };
        this.isMeetingNote = true;
        this.noteTemplateValue = '';
        this.datevalAssignTo = meetingNote.activityDate;
        this.recordId = meetingNote.recordId;
        this.isModalOpen = true;
        this.subject = meetingNote.subject;
        this.myPlaceHolder = 'Search';
        this.notesValue = '';
        this.iconTag1 = 'standard:contact';
        this.tag = meetingNote.contactName;
        this.tags1 = !!meetingNote.contactName;
        this.tags2 = false;
        this.tags3 = false;
        this.noteEventId = meetingNote.recordId;
        this.loadSavedNote();
    }

    @api
    openModalRefCitadel(recordsID) {
        this.jpmcPrevTags = { tags1: this.tags1, tags2: this.tags2, tags3: this.tags3 };
        this.isRefCitadel = true;
        this.noteTemplateValue = '';
        this.datevalAssignTo = '2026-10-29';
        this.recordId = recordsID;
        this.isModalOpen = true;
        this.subject = 'Reference Call – Thomas Hale (Millennium) re: Citadel';
        this.myPlaceHolder = 'Search';
        this.notesValue = '';
        this.iconTag1 = 'standard:contact';
        this.tag = 'Thomas Hale';
        this.tags1 = true;
        this.tags2 = false;
        this.tags3 = false;
        this.noteEventId = null;
        this.loadSavedNote();
    }

    /* ---------- JPMC demo v2 item 8: save notes on the interaction ---------- */
    noteEventId;
    jpmcNoteSaved = false;
    isSavingNote = false;

    // Reopening a JPMC note loads what was saved (formatted; plain-text notes show as before)
    loadSavedNote() {
        getInteractionNote({ eventId: this.noteEventId, subject: this.subject, activityDate: this.datevalAssignTo })
            .then(saved => {
                if (!saved || !saved.eventId) {
                    return;
                }
                this.noteEventId = saved.eventId;
                if (saved.richNotes) {
                    this.notesValue = saved.richNotes;
                } else if (saved.plainNotes) {
                    this.notesValue = saved.plainNotes.split('\n').map(line => (line ? `<p>${escapeHtml(line)}</p>` : '<p><br></p>')).join('');
                }
            })
            .catch(error => this.showSaveError(error));
    }

    // Save the notes first; on success the normal Save (toast / Suggested Tags) carries on
    saveJpmcNote() {
        if (this.isSavingNote) {
            return;
        }
        const editor = this.jpmcNotesEditor;
        this.isSavingNote = true;
        saveInteractionNote({
            eventId: this.noteEventId,
            subject: this.subject,
            activityDate: this.datevalAssignTo,
            relatedToName: this.isRefCitadel ? REF_CITADEL_RELATED_TO : null,
            richNotes: editor ? editor.value : this.notesValue
        })
            .then(eventId => {
                this.noteEventId = eventId;
                this.jpmcNoteSaved = true;
                this.handleSave();
            })
            .catch(error => this.showSaveError(error))
            .finally(() => {
                this.isSavingNote = false;
                this.jpmcNoteSaved = false;
            });
    }

    showSaveError(error) {
        const message = error && error.body && error.body.message ? error.body.message : 'The notes could not be saved.';
        this.dispatchEvent(new ShowToastEvent({ variant: 'error', mode: 'sticky', title: 'Notes not saved', message }));
    }

    // "Details" under Suggested Tags show the note just saved
    captureRefCitadelDetails() {
        const subjectInput = this.template.querySelector('[data-id="combobox-id-1"]');
        const notesInput = this.template.querySelector('lightning-input-rich-text');
        const dateInput = this.template.querySelector('[data-id="interactionDate"]');
        const dateVal = dateInput ? dateInput.value : this.datevalAssignTo;
        const tags = [{ key: 'tag-main', label: this.tag, iconName: this.iconTag1 }];
        this.tempOptions.filter(o => o.isSelected).forEach(o => tags.push({ key: 'opt-' + o.value, label: o.label, iconName: o.iconName }));
        (this.allTaggedRecords || []).forEach(r => tags.push({ key: 'rec-' + r.Id, label: r.Name, iconName: r.iconName }));
        this.refCitadelDetails = {
            subject: subjectInput ? subjectInput.value : this.subject,
            notes: notesInput ? notesInput.value : this.notesValue,
            user: this.isAssign,
            date: dateVal ? new Date(dateVal + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : '',
            tags
        };
    }

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }
    datevalAssignTo;

    @api
    openModalRoomCapital(recordsID){
        this.datevalAssignTo = 'Jan 4, 2023';
        this.recordId = recordsID;
        this.isModalOpen = true;
        this.subject = 'Introductory Discussion – Sterling Solutions Capital Raise & Market Insights';
        this.myPlaceHolder = 'Search';
        this.notesValue = '';
        this.iconTag1 = 'standard:contact';
        this.iconTag2 = 'standard:contact';
        this.iconTag3 = 'standard:contact';
        this.tag = 'Christine Wilkinson';
        this.tag2 = 'Chris Powers';
        this.tag3 = ''

        this.tags3 = false;
    }

    @api
    openModalIntroCall(recordsID){
        this.datevalAssignTo = 'Jan 4, 2023';
        this.recordId = recordsID;
        this.isModalOpen = true;
        this.subject = 'Intro Call – Cirrus Capital & Sterling Solutions';
        this.myPlaceHolder = 'Search';
        this.notesValue = '';
        this.iconTag1 = 'standard:contact';
        this.iconTag2 = 'standard:contact';
        this.iconTag3 = 'standard:contact';
        this.tag = 'Christine Wilkinson';
        this.tag2 = 'Ryan Cooper';
        this.tag3 = ''

        this.tags3 = false;
        
    }

    @api
    openModal(recordsID) {
        //alert('Inside openModal: '+recordsID);
        // to open modal set isModalOpen tarck value as true
        //if(recordsID!=undefined || recordsID==''){
            this.datevalAssignTo = 'Jan 4, 2023';
            this.recordId = recordsID;
            this.isModalOpen = true;
            this.subject = 'Discuss BPO Opportunities';
            this.myPlaceHolder = 'Search';
            //this.notesValue = 'In late April 2025, our San Francisco team engaged HL in a strategic call to align on market trends and refine our BPO objectives — namely, first, to have HL present their view of the market and, second, to explain what we’re looking for in the BPO space. The discussion provided valuable insights into HL’s evolving practice, highlighted emerging technology-driven competitors, and paved the way for targeted follow-up actions.<br><b>Background</b><br>&nbsp;&nbsp;&nbsp;• New Practice: HL has been building its BPO practice over the past two years.<br>&nbsp;&nbsp;&nbsp;•	Market Study: Commissioned in 2024, leading to a decision to allocate more resources.<br>&nbsp;&nbsp;&nbsp;•	Driving Force: Their Technology Practice is spearheading the initiative, given the rise of tech-focused BPO entrants.<br><b>Key Discussion Points</b><br>&nbsp;&nbsp;&nbsp;• Emerging Tech-Based Players<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;o	Polyzen<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;o Fuze<br>&nbsp;&nbsp;&nbsp;• BPO and CX Intersection<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;o	Recommended Contact: Alex Wong (Results CX)<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;o Other Notable CX Expansions:<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; TLK<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;	Talkdesk<br>The call ran over; HL will likely schedule a follow-up next month.';
            this.notesValue = '';
            this.iconTag1 = 'standard:contact';
            this.iconTag2 = 'standard:contact';
            this.iconTag3 = 'standard:contact';
            this.tag = 'Eric Siegert';
            this.tag2 = 'Chris Powers';
            this.tag3 = 'Todd Carter'
        //}
        // else if(recordsID==''){
        //     this.datevalAssignTo = '';
        //     this.recordId = recordsID;
        //     this.isModalOpen = true;
        //     this.subject = '';
        //     this.myPlaceHolder = '';
        //     this.notesValue = '';
        //     this.iconTag1 = 'standard:contact';
        //     this.tag = '';
        //     this.tag2 = '';
        //     this.tag3 = ''
        // }

        // setTimeout(() => {

        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);

        if (this.recordId == '0038V00002VjXgJQAV') {
            this.subject = 'Add Meeting notes with Chin';
            // this.notesValue='Good call with Chin. Knows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. He’s clearly pitching some M&A synergies in this space aligned with our own thesis of consolidation in the BPO. He told me that TLK Group focus on front end BPO, which is the gap ResultsCX have in becoming end to end BPO provider. Also mentioned USA 800 as a Healthcare BPO specialist.Will follow up with Chin shortly. Best,Christine Wilkinson ';
        }
        else if (this.recordId == '0018c00002KHLpBAAX') {
            this.datevalAssignTo = '2022-08-08';
            this.subject = 'BPO Connect';
            this.myPlaceHolder = 'Search';
            this.notesValue = 'Spoke to Chris. He\'s recovered from a bad back which he injured while skiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. Will connect again in a month.';
            this.iconTag1 = 'standard:contact';
            this.tag = 'Chris Powers';
            this.tag2 = 'Danny Gross';
            this.tag3 = 'TLK Group'
        }
        else if (this.recordId == '0018c00002TNXjcAAH') {

        }
        else if (this.recordId == '0038c00002noffhAAA') {
            this.datevalAssignTo = '2022-08-08';
        }

        else if (this.recordId == 'a0F8c00000jfUxmEAE') {
            this.subject = 'Call Peter Walter';
            // this.notesValue='Good call with Chin. Knows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. He’s clearly pitching some M&A synergies in this space aligned with our own thesis of consolidation in the BPO. He told me that TLK Group focus on front end BPO, which is the gap ResultsCX have in becoming end to end BPO provider. Also mentioned USA 800 as a Healthcare BPO specialist.Will follow up with Chin shortly. Best,Christine Wilkinson ';
        }

    }

    

    @api 
    openModalAI(recordsID){
        this.datevalAssignTo = 'Jan 4, 2023';
        this.recordId = recordsID;
        this.isModalOpen = true;
        this.subject = 'Project Screens, Market Opportunities, and AI Impact';
        this.myPlaceHolder = 'Search';
        this.notesValue = 'Meeting Overview: The meeting, led by Houlihan Lokey and Chris Powers, focused on the ongoing evaluation of Project Screens, with Cirrus Capital having submitted an indication of interest (IOI). Discussions centered around potential market opportunities and the impact of AI on the target company and its broader competitive landscape.\n\nKey Points:\n 1. Project Screens - Deal Status: Cirrus Capital has submitted its IOI and is exploring strategic synergies with Project Screens. Key areas of focus include the company’s market position and operational efficiencies, especially in light of industry changes driven by AI.\n\n2. Potential Companies Coming to Market:\no ServiceTitan: This SaaS provider is gaining interest from private equity due to its scalable model.\no GreenTech Innovations (hypothetical): A leader in renewable energy, rumored to be considering a market exit due to rising demand in sustainable tech.\no FleetCor Technologies: A payments firm attracting interest as the sector consolidates.\n\n3. AI Impact on the Industry:\no Target Company: AI has enhanced operational efficiencies in data analytics and maintenance for Project Screens.\no	Competitors: Companies like Datadog are leveraging AI for competitive advantage in monitoring and analytics.\no	Suppliers: AI innovations from firms like Nvidia are transforming supply chains and manufacturing efficiencies.\n\nAction Items:\n• Cirrus Capital to assess AI-driven efficiencies in Project Screens and competitors\' use of AI.\n• Chris Powers to follow up on acquisition candidates, including ServiceTitan and FleetCor.';
        this.iconTag1 = 'standard:contact';
        this.iconTag3 = 'standard:user';
        this.tag = 'Christine Wilkinson';
        this.tag2 = 'Chris Powers';
        this.tag3 = 'Robert Lozano' 
    }

    @api
    openModel_CirrusCapital(recordsID) {
        this.datevalAssignTo = '01/04/2023';
        this.recordId = recordsID;
        this.isModalOpen = true;
        this.subject = 'Cirrus Capital / TalkDesk Introduction';
        this.myPlaceHolder = 'Tiago Brown ';
        this.notesValue = '';
    }

    @api
    openModel_IODraft(recordsID) {
        this.datevalAssignTo = '01/04/2023';
        this.recordId = recordsID;
        this.isModalOpen = true;
        this.subject = 'Review IOI Draft – Project Screen';
        this.notesValue = '';
    }


    @api
    openAddNoteModal(recordsID) {
        // to open modal set isModalOpen tarck value as true

        // this.datevalAssignTo='';
        this.recordId = recordsID;
        this.isModalOpen = true;
        this.subject = 'EMAIL: Senture';
        this.notesValue = '';
        if (this.recordId == 'a0F8c00000jfUxmEAE') {
            this.subject = '';
            // this.notesValue='Good call with Chin. Knows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. He’s clearly pitching some M&A synergies in this space aligned with our own thesis of consolidation in the BPO. He told me that TLK Group focus on front end BPO, which is the gap ResultsCX have in becoming end to end BPO provider. Also mentioned USA 800 as a Healthcare BPO specialist.Will follow up with Chin shortly. Best,Christine Wilkinson ';
        }

        else if (this.recordId == '0018c00002KHLpBAAX') {
            this.datevalAssignTo = '01/04/2023';
            this.recordId = recordsID;
            this.isModalOpen = true;
            this.subject = 'Discuss BPO Opportunities 1';
            this.myPlaceHolder = 'Eric Siegert; Chris Powers; Todd Carter ';
            this.notesValue = '';
        }

        // setTimeout(() => {

        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);



    }
    closeModal() {

        // const event = new ShowToastEvent({
        //     //title: 'Get Help',
        //     variant: 'success',
        //     message:
        //         'Activity has been updated',
        // });
        // this.dispatchEvent(event);

        // to close modal set isModalOpen tarck value as false
        this.isModalOpen = false;
        this.isDiscoverOpen = false;
        this.isaddContactToDealTeam = false;
        this.isaddContactToFundraising = false;
        this.isaddContactToFundraising = false;
        this.resetJpmcState();
        // let sectmodal = this.template.querySelector(".slds-modal");
        // let bodyClose = sectmodal.closest('body');
        // bodyClose.style.overflow = "auto";
        // console.log(bodyClose,'bodyClose');
    }

    handleSave() {
        // const event = new ShowToastEvent({
        //     //title: 'Get Help',
        //     variant: 'success',
        //     message:
        //         'Firm "test" was updated.',
        // });
        // this.dispatchEvent(event);

        // JPMC notes are saved on the interaction before the normal Save carries on
        if ((this.isMeetingNote || this.isRefCitadel) && !this.jpmcNoteSaved) {
            this.saveJpmcNote();
            return;
        }
        if(this.isMeetingNote){
            this.isModalOpen = false;
            this.resetJpmcState();
            this.dispatchEvent(new ShowToastEvent({
                variant: 'success',
                message: 'Interaction successfully saved',
            }));
            return;
        }
        if(this.isRefCitadel){
            this.captureRefCitadelDetails();
            this.data = this.dataRefCitadel;
            this.itemCount = this.selectedRowsRefCitadel.length;
            this.selectedRows = this.selectedRowsRefCitadel;
        }
        else if(this.subject == 'Introductory Discussion – Sterling Solutions Capital Raise & Market Insights'){
            this.data = this.data2;
            this.itemCount = this.selectedRows2.length;
            this.selectedRows = this.selectedRows2;
        }
        else if(this.subject == 'Intro Call – Cirrus Capital & Sterling Solutions'){
            this.data = this.data3;
            this.itemCount = this.selectedRows3.length;
            this.selectedRows = this.selectedRows3;
           
        }
        else{
            this.data = this.data1;
            this.itemCount = this.selectedRows1.length;
            this.selectedRows = this.selectedRows1;
        }

        
        
        this.isModalOpen = false;
        this.isQuickAccountContact = false;
        this.isDiscoverOpen = true;
        
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        console.log(selectedRecords);
        this.itemCount = selectedRecords.length;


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


    handleCheck(event) {
        let i;
        let checkboxes = this.template.querySelectorAll('[data-id="checkbox"]')
        for (i = 0; i < checkboxes.length; i++) {
            checkboxes[i].checked = event.target.checked;
            if (event.target.checked) {
                checkboxes[i].closest('.clrChange').classList.add('red');
            } else {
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


    handleFollowup() {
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
    isAssign = 'Robert Lozano';
    dateval;
    get dateValue() {
        if (this.dateval == undefined) {
            this.dateval = new Date().toISOString().substring(0, 10);
        }

        return this.dateval;
    }
    activeSections = ['Task'];
    handleAdvance() {
        // const accordion = this.template.querySelector('.example-accordion2');

        // accordion.activeSectionName = 'Task';
    }



    showDropDown() {
        let sldsIsOpenClass = this.template.querySelector(".slds-dropdown-trigger_click");
        // sldsIsOpenClass.classList.add("slds-is-open");

        const dropDown = this.template.querySelector('[data-id="listbox-id-1"]');
        const inputField = this.template.querySelector('[data-id="combobox-id-1"]');

        document.getElementById('combobox-id-1-730').onclick = function () {
            alert('div');
        };

    }
    alertmsglookup() {
        // alert("Take dropdown UI code from phase1, customlookuplwc, check in Dev Org");
    }
    hideDropDown() {
        let sldsIsOpenClass = this.template.querySelector(".slds-dropdown-trigger_click");
        sldsIsOpenClass.classList.remove("slds-is-open");

    }
    /* add contact to deal */
    clrChange(event) {
        let bgWhite = event.target.closest('.clrChange')
        bgWhite.classList.toggle('red');

    }
    handleQuickCreateAccountContact() {
        // const objChild = this.template.querySelector('c-quic-Create-Account-Contact');
        // objChild.openModal();
        this.isModalOpen = false;
        this.isaddContactToDealTeam = false;
        this.isDiscoverOpen = false;
        this.resetJpmcState();

        const event = new ShowToastEvent({
            //title: 'Get Help',
            variant: 'success',
            message: 'Interaction successfully saved',
        });
        this.dispatchEvent(event);
    }
    // handleaAddContactToDealTeam(){
    //     const objChild = this.template.querySelector('c-add-Contact-To-Deal-Team');
    //     objChild.openModal();
    //     this.isModalOpen = false;
    // }

    // UI-fix to handle scroll on drop down and calendar - jagriti//
    tobottom() {
        window.setTimeout(() => {
            this.template.querySelector('.slds-modal__content').scrollTop = 10000;
        }, 100)
    }

    @track inputFiles;

    fileSelected(event) {
        this.inputFiles = event.target;
    }

    get disableImport() {
        return !this.inputFiles || this.inputFiles.files.length === 0;
    }

    isImportNote = false;

    handleImportNote() {
        this.isImportNote = true;
        this.isModalOpen = false;
    }

    closeImportModal() {
        this.isImportNote = false;
        this.isModalOpen = true;

    }


    /*expand logic*/
    expandIcon = true;
    // contarstIcon = false;
    expandPopup(event) {
        let popModal = this.template.querySelector('.customize');
        if (popModal.classList.contains('slds-modal_large')) {
            popModal.classList.remove("slds-modal_large")
            this.expandIcon = true;
        } else {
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
        for (let i = 0; i < uploadedFiles.length; i++) {
            uploadedFileNames += uploadedFiles[i].name + ', ';
        }
        // this.dispatchEvent(
        //     new ShowToastEvent({
        //         title: 'Success',
        //         message: ' Files Imported Successfully',
        //         variant: 'success',
        //     }),
        // );
        this.notesValue = IMPORT_NOTES_DEFAULT;//add by tushant set new notes value 28-12-2022

        this.isImportNote = false;
        this.isModalOpen = true;
    }

    /* JPMC demo (Home page): Import works like the HTML - the file is not uploaded;
       the note gets its import text and a toast confirms it */
    handleJpmcImportFile(event) {
        const file = event.target.files && event.target.files[0];
        // imported text loads formatted (same rules as templates)
        if (this.isRefCitadel) {
            this.notesValue = textToRich(REF_CITADEL_IMPORT_NOTES);
        } else if (this.isMeetingNote) {
            this.notesValue = textToRich('Imported notes from ' + (file ? file.name : 'file'));
        } else {
            this.notesValue = textToRich(IMPORT_NOTES_DEFAULT);
        }
        this.isImportNote = false;
        this.isModalOpen = true;
        this.dispatchEvent(new ShowToastEvent({
            variant: 'success',
            message: 'Files Imported Successfully',
        }));
    }


    renderedCallback() {
        const style = document.createElement('style');
        style.innerText = ` .task-box .slds-accordion__section{
            padding: 10px 5px 0px !important;}
        .slds-rich-text-editor__toolbar.slds-shrink-none{display:none !important;}
        }
        .suggest-css .slds-icon_small{
            width: 20px !important;
            height: 20px !important;
        }
        .suggest-css span.slds-media__figure.slds-listbox__option-icon{
            margin-right: 4px !important;
        }
        .pillsHide .slds-pill__remove{
            display: none !important;
        }
        .slds-rich-text-editor__toolbar.slds-shrink-none{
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
        .jpmc-import .slds-file-selector__dropzone{
           padding: 0.125rem;
        }
        .jpmc-import .slds-file-selector__body{
           max-width: none;
           max-height: none;
           overflow: visible;
           border: none;
           flex-direction: column;
           gap: 6px;
        }
        .jpmc-import .slds-file-selector__button{
           padding-left: 1rem;
        }

        .slds-rich-text-editor__toolbar.slds-shrink-none{
            display:none !important;
    
        }
        .slds-rich-text-editor__toolbar.slds-shrink-none {
            display: none;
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
        .seletedtag-datatable .slds-table_bordered tbody td, .slds-table_bordered tbody th, .slds-table--bordered tbody td, .slds-table--bordered tbody th{
            height: 41px !important;
        }
        .seletedtag-datatable .slds-table tbody tr.slds-is-selected>td, .slds-table tbody tr.slds-is-selected>th{
            box-shadow: none !important;   
        }
        .seletedtag-datatable td.slds-text-body_regular:hover, .seletedtag-datatable td.slds-text-body_regular:focus, .seletedtag-datatable .slds-table tbody tr.slds-is-selected>td:hover, .slds-table tbody tr.slds-is-selected>th:hover{
            box-shadow: none !important;
        }
        .seletedtag-datatable .slds-table th:focus, .seletedtag-datatable .slds-table th.slds-has-focus, .seletedtag-datatable .slds-table [role=gridcell]:focus, .seletedtag-datatable .slds-table [role=gridcell].slds-has-focus, .seletedtag-datatable .slds-has-focus .slds-th__action{
            box-shadow:none !important;
        }
        .seletedtag-datatable span.slds-th__action, .seletedtag-datatable span.slds-th__action:hover,.seletedtag-datatable span.slds-th__action:focus ,.seletedtag-datatable slds-th__action:focus, .seletedtag-datatable .slds-th__action:hover{
            background-color:#f3f3f3;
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
        .slds-rich-text-editor__toolbar.slds-shrink-none{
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
        .creatrecord_css .slds-radio .slds-form-element__label{
            display: none !important;
        }
        .creatrecord_css .radio_grp .slds-form-element__control{
            display: flex !important;
            justify-content: center;
            gap: 60px;
            padding-left: 1rem;
        }
        .creatrecord_css .slds-dropdown-trigger .slds-dropdown{
            max-height: 192px;
        }
        .creatrecord_css .slds-form-element__label:empty{
            display:none;
        }
        .lookup_css_h .pillwidth lightning-button-icon.slds-pill__remove {
            position: absolute;
            right: 2px;
            top: 0px;
        }
        .jpmc-rte .slds-rich-text-editor__toolbar.slds-shrink-none{
            display: flex !important;
        }
        .jpmc-rte .slds-rich-text-area__content{
            min-height: 220px;
            max-height: 340px;
            overflow-y: auto;
        }
        .jpmc-rte h1, .jpmc-rte h2, .jpmc-rte h3, .jpmc-rich h1, .jpmc-rich h2, .jpmc-rich h3{
            font-size: 14px !important;
            font-weight: 700 !important;
            color: #032d60 !important;
            margin: 0 0 6px !important;
        }
        .jpmc-rich ul, .jpmc-rich ol{
            margin: 0 0 6px;
            padding-left: 22px;
        }`;

        this.template.querySelector('.main-Container-addnotemeetingemailcallHomeNotification')?.appendChild(style);

        // JPMC demo v2: paste into Notes keeps formatting (listener runs before the editor's own)
        const jpmcRte = this.template.querySelector('.jpmc-rte');
        if (jpmcRte && !jpmcRte.dataset.pasteBound) {
            jpmcRte.dataset.pasteBound = 'true';
            jpmcRte.addEventListener('paste', this.handleJpmcPaste, true);
        }
    }
    // jagriti : 10nov : 9pm
}