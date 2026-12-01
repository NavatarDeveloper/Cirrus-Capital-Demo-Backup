import { LightningElement, api, track } from 'lwc';
import * as D from 'c/esgEnergyThemeWMData';

// Events note pop-up and the Task -> Create Records -> Suggested Tags flow for the ESG – Energy demo theme.
// Nothing is saved; Save/Create/Tag only move between the pop-ups.
const pillOf = (name, type, key) => ({ key: key || name + type, name, icon: D.PILL_ICON[type] || D.PILL_ICON.account });
let seq = 0;
const newTaskBox = () => ({ key: 'tb' + seq++, date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) });

export default class EsgEnergyThemeWMNote extends LightningElement {
    @track modal = '';          // events | import | task | createrec | suggested
    @track evMode = 'card';
    @track evExpanded = false;
    @track taskExpanded = false;
    @track evSubject = '';
    @track evNotes = '';
    @track evDate = '';
    @track evTags = [];
    @track taskTags = [];
    @track taskBoxes = [];
    @track advOpen = true;
    @track tasksOpen = true;
    @track tagWrap = { ev: false, task: false };
    @track tagQuery = { ev: '', task: '' };
    @track tagListOpen = { ev: false, task: false };
    @track mention = [];
    @track suggested = [];
    @track sgDetailsOpen = false;
    taskNotes = D.TASK_NOTES;
    syncNotes = false;          // push evNotes into the (native) notes textarea after the next render
    interactionTypes = ['Business Development', 'Mandate-Client', 'Mandate-Buyer', 'Other'];
    recordTypes = ['Company', 'Institution', 'Intermediary'];
    createRows = D.CREATE_RECORDS.map((n, i) => ({ key: 'cr' + i, name: n, group: 'cr' + i }));

    /* ---------- public ---------- */
    @api openEvents(mode) {
        const m = mode || 'card';
        this.evMode = m;
        this.evSubject = m === 'notify' ? 'Discuss BPO Opportunities' : m === 'card' ? 'Discuss BPO Opportunities test' : '';
        this.evNotes = '';
        this.evDate = m === 'log' ? new Date().toISOString().slice(0, 10) : 'Jan 4, 2023';
        this.evTags = m === 'card' || m === 'notify' ? D.CARD_NOTE_TAGS.map((n) => pillOf(n, 'contact')) : [];
        this.tagWrap = { ev: false, task: false };
        this.advOpen = !(m === 'log' || m === 'notify');
        this.tasksOpen = true;
        this.taskBoxes = [newTaskBox()];
        this.mention = [];
        this.showEvents();
    }
    showEvents() { this.modal = 'events'; this.syncNotes = true; }
    renderedCallback() {
        const ta = this.syncNotes && this.template.querySelector('.notes-ta');
        if (ta) { ta.value = this.evNotes; this.syncNotes = false; }
        // Task notes box is a native textarea (180px as the HTML): fill it once per opening
        const tn = this.template.querySelector('.task-notes');
        if (tn && !tn.dataset.filled) { tn.value = D.TASK_NOTES; tn.dataset.filled = '1'; }
    }
    @api openTask() {
        this.taskTags = [];
        this.tagWrap = { ev: false, task: false };
        this.modal = 'task';
    }

    /* ---------- getters ---------- */
    get isEvents() { return this.modal === 'events'; }
    get isImport() { return this.modal === 'import'; }
    get isTask() { return this.modal === 'task'; }
    get isCreateRec() { return this.modal === 'createrec'; }
    get isSuggested() { return this.modal === 'suggested'; }
    get evTitle() { return this.evMode === 'log' ? '' : 'Events'; }
    get evShowIcon() { return this.evMode !== 'log'; }
    get evNotesClass() { return this.evMode === 'log' || this.evMode === 'notify' ? 'notes-ta full' : 'notes-ta'; }
    get evShowAttach() { return this.evMode === 'notify'; }
    get evModalClass() { return 'mdl ' + (this.evExpanded ? 'mdl-large' : ''); }
    get taskModalClass() { return 'mdl ' + (this.taskExpanded ? 'mdl-large' : ''); }
    get evExpandIcon() { return this.evExpanded ? 'utility:contract' : 'utility:expand'; }
    get taskExpandIcon() { return this.taskExpanded ? 'utility:contract' : 'utility:expand'; }
    get advClass() { return this.advOpen ? 'acc' : 'acc closed'; }
    get tasksClass() { return this.tasksOpen ? 'acc' : 'acc closed'; }
    get sgClass() { return this.sgDetailsOpen ? 'acc' : 'acc closed'; }
    get showEvTagWrap() { return this.tagWrap.ev; }
    get showTaskTagWrap() { return this.tagWrap.task; }
    get evTagOptions() { return this.tagOptions('ev', D.TAG_LIST); }
    get taskTagOptions() { return this.tagOptions('task', D.TASK_TAGS); }
    get evTagListOpen() { return this.tagListOpen.ev; }
    get taskTagListOpen() { return this.tagListOpen.task; }
    get hasMention() { return this.mention.length > 0; }
    get sgCount() { return this.suggested.filter((s) => s.checked).length; }
    get sgAll() { return this.suggested.length > 0 && this.suggested.every((s) => s.checked); }

    tagOptions(box, src) {
        const q = this.tagQuery[box].trim().toLowerCase();
        const l = src.filter(([n]) => q.length < 2 || n.toLowerCase().includes(q)).map(([n, t]) => pillOf(n, t));
        return l.length ? l : [{ key: 'none', name: 'No record found', none: true }];
    }

    /* ---------- generic ---------- */
    close() { this.modal = ''; this.evExpanded = false; this.taskExpanded = false; }
    toggleEvExpand() { this.evExpanded = !this.evExpanded; }
    toggleTaskExpand() { this.taskExpanded = !this.taskExpanded; }
    toggleAdv() { this.advOpen = !this.advOpen; }
    toggleTasks() { this.tasksOpen = !this.tasksOpen; }
    toggleSg() { this.sgDetailsOpen = !this.sgDetailsOpen; }

    /* ---------- tags ---------- */
    toggleTagWrap(e) {
        const box = e.currentTarget.dataset.box;
        this.tagWrap = { ...this.tagWrap, [box]: !this.tagWrap[box] };
    }
    tagFocus(e) { const box = e.target.dataset.box; this.tagListOpen = { ...this.tagListOpen, [box]: true }; }
    tagInput(e) { const box = e.target.dataset.box; this.tagQuery = { ...this.tagQuery, [box]: e.target.value }; this.tagListOpen = { ...this.tagListOpen, [box]: true }; }
    tagBlur(e) {
        const box = e.target.dataset.box;
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        setTimeout(() => { this.tagListOpen = { ...this.tagListOpen, [box]: false }; }, 200);
    }
    tagPick(e) {
        const { box, name } = e.currentTarget.dataset;
        if (!name) return;
        const opt = (box === 'ev' ? D.TAG_LIST : D.TASK_TAGS).find(([n]) => n === name);
        const list = box === 'ev' ? this.evTags : this.taskTags;
        const next = list.some((p) => p.name === name) ? list.filter((p) => p.name !== name) : [...list, pillOf(name, opt[1])];
        if (box === 'ev') this.evTags = next; else this.taskTags = next;
    }
    removeEvTag(e) { const n = e.currentTarget.dataset.name; this.evTags = this.evTags.filter((p) => p.name !== n); }
    removeTaskTag(e) { const n = e.currentTarget.dataset.name; this.taskTags = this.taskTags.filter((p) => p.name !== n); }

    /* ---------- events ---------- */
    subjectChange(e) { this.evSubject = e.target.value; }
    notesInput(e) {
        const ta = e.target;
        this.evNotes = ta.value;
        const m = ta.value.slice(0, ta.selectionStart).match(/@([\w .&()/-]{2,})$/);
        if (!m) { this.mention = []; return; }
        const q = m[1].toLowerCase();
        const l = D.TAG_LIST.filter(([n]) => n.toLowerCase().includes(q)).map(([n, t]) => pillOf(n, t));
        this.mention = l.length ? l : [{ key: 'none', name: 'No record found', none: true }];
    }
    mentionPick(e) {
        e.preventDefault();
        const name = e.currentTarget.dataset.name;
        if (!name) return;
        const ta = this.template.querySelector('.notes-ta');
        const pos = ta.selectionStart;
        this.evNotes = ta.value.slice(0, pos).replace(/@[^@]*$/, name + ' ') + ta.value.slice(pos);
        ta.value = this.evNotes;
        this.mention = [];
        const t = D.TAG_LIST.find(([n]) => n === name);
        if (!this.evTags.some((p) => p.name === name)) this.evTags = [...this.evTags, pillOf(name, t[1])];
    }
    addTaskBox() { if (this.taskBoxes.length < 2) this.taskBoxes = [...this.taskBoxes, newTaskBox()]; }
    removeTaskBox(e) { const k = e.currentTarget.dataset.key; this.taskBoxes = this.taskBoxes.filter((b) => b.key !== k); }
    saveEvents() {
        if (this.evMode === 'log') this.toSuggested(D.LOG_SUGGESTED);
        else this.close();
    }

    /* ---------- import ---------- */
    openImport() { this.modal = 'import'; }
    // as the HTML: leaving Import reopens Events fresh in card mode
    backToEvents() { this.openEvents('card'); }
    importFile(e) {
        const f = e.target.files && e.target.files[0];
        this.openEvents('card');
        this.evNotes = 'Imported notes from ' + (f ? f.name : 'file');
    }

    /* ---------- task -> create records -> suggested ---------- */
    saveTask() { this.modal = 'createrec'; }
    toSuggestedDefault() { this.toSuggested(D.SUGGESTED); }
    toSuggested(list) {
        this.suggested = list.map(([n, t, ic], i) => ({ ...pillOf(n, ic, 'sg' + i), type: t, checked: true }));
        this.sgDetailsOpen = false;
        this.modal = 'suggested';
    }
    sgToggle(e) {
        const k = e.target.dataset.key;
        this.suggested = this.suggested.map((s) => (s.key === k ? { ...s, checked: e.target.checked } : s));
    }
    sgToggleAll(e) { this.suggested = this.suggested.map((s) => ({ ...s, checked: e.target.checked })); }
}