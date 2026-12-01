import { LightningElement, api, track, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { getRecords } from 'lightning/uiRecordApi';
import { dataFor } from 'c/esgEnergyThemeWMData';

// Details / Theme Team / All Firms / All Contacts / My Lists tabs of the Cirrus WM theme pages for dmatthews
// ("ESG – Energy", "Healthcare Technology", "Global Macro", "Emerging Markets – Asia"), per the Theme_*.html files.
// Stands in for force:detailPanel, themeTeamTable and the navpeII:sdg grids on Theme_Landing_Page_WM for that user
// and those records only. Static demo data; edits stay in the page and are never saved.
const OPS = ['Equals', 'Not Equals', 'Starts with', 'Ends with', 'Contains', 'Does not contain'];
const titleCase = (s) => s[0] + s.slice(1).toLowerCase();
// profile photo next to each name in the Details tab (owner, creator, last modifier)
const PHOTO_FIELD = 'User.SmallPhotoUrl';
const match = (s, op, v) => {
    switch (op) {
        case 'Equals': return s === v;
        case 'Not Equals': return s !== v;
        case 'Starts with': return s.startsWith(v);
        case 'Ends with': return s.endsWith(v);
        case 'Contains': return s.includes(v);
        default: return !s.includes(v);
    }
};

export default class EsgEnergyThemeWMTab extends LightningElement {
    @api recordId;
    @api view = 'details';      // details | team | firms | contacts | lists

    @track modal = '';          // edit | owner | team | snote | stask | fields
    // record data set (ESG – Energy, Healthcare Technology, Global Macro or Emerging Markets – Asia)
    get D() { return dataFor(this.recordId); }
    get show() { return !!this.D; }
    get rec() { return this.D.REC; }
    get isDetails() { return this.view === 'details'; }
    get isTeam() { return this.view === 'team'; }
    get isGrid() { return this.show && !!this.D.SDG[this.view]; }

    connectedCallback() {
        if (!this.show) return;
        this.members = this.D.THEME_TEAM.map((m, i) => ({ key: 'm' + i, name: m[0], title: m[1], role: m[2] }));
        if (this.isGrid) this.initGrid();
    }
    closeModal() { this.modal = ''; }
    toast(title, variant) { this.dispatchEvent(new ShowToastEvent({ title, variant: variant || 'success' })); }

    /* ================= Details ================= */
    get photoRequest() {
        if (!this.show || !this.isDetails) return undefined;
        const d = this.D.REC.details;
        const ids = [...new Set([d.lastMod[0], d.owner, d.created[0]].map((n) => this.D.USER_IDS[n]).filter(Boolean))];
        return ids.length ? [{ recordIds: ids, fields: [PHOTO_FIELD] }] : undefined;
    }
    @wire(getRecords, { records: '$photoRequest' }) photoUsers;
    photoOf(name) {
        const id = this.D.USER_IDS[name];
        const res = this.photoUsers && this.photoUsers.data ? this.photoUsers.data.results : [];
        const hit = id && res.find((r) => r.result && r.result.id && r.result.id.substring(0, 15) === id.substring(0, 15));
        return hit ? hit.result.fields.SmallPhotoUrl.value : undefined;
    }
    get lastModPhoto() { return this.photoOf(this.D.REC.details.lastMod[0]); }
    get ownerPhoto() { return this.photoOf(this.D.REC.details.owner); }
    get createdPhoto() { return this.photoOf(this.D.REC.details.created[0]); }
    renderedCallback() {
        // native textarea (sized like the HTML): fill the Description when the Edit pop-up opens
        const ta = this.template.querySelector('.edit-desc');
        if (ta && !ta.dataset.filled) { ta.value = this.D.REC.description; ta.dataset.filled = '1'; }
    }
    get isEdit() { return this.modal === 'edit'; }
    get isOwner() { return this.modal === 'owner'; }
    get editTitle() { return 'Edit ' + this.D.REC.name; }
    get lastModBy() { return this.D.REC.details.lastMod[0]; }
    get createdBy() { return this.D.REC.details.created[0]; }
    get lastModText() { return ', ' + this.D.REC.details.lastMod[1]; }
    get createdText() { return ', ' + this.D.REC.details.created[1]; }
    openEdit() { this.modal = 'edit'; }
    openOwner() { this.modal = 'owner'; }
    saveEdit() { this.modal = ''; this.toast(`Recent "${this.D.REC.name}" was saved.`); }
    saveOwner() { this.modal = ''; this.toast('Owner was changed.'); }

    /* ================= Theme Team ================= */
    @track members = [];
    @track teamRemove = false;
    @track teamChecked = {};
    @track editRoleKey = '';
    @track tmQuery = '';
    @track tmListOpen = false;
    @track tmPick = '';
    tmRole = '--None--';
    roles = ['--None--', 'Lead', 'Team Member'];

    get teamRows() {
        return this.members.map((m, i) => ({ ...m, num: i + 1, checked: !!this.teamChecked[m.key], editing: this.editRoleKey === m.key }));
    }
    get showTeamAdd() { return !this.teamRemove; }
    get isTeamModal() { return this.modal === 'team'; }
    get tmOptions() {
        const q = this.tmQuery.toLowerCase();
        const l = this.D.PEOPLE.filter((p) => p.toLowerCase().includes(q)).map((p) => ({ key: p, name: p }));
        return l.length ? l : [{ key: 'none', name: 'No results', none: true }];
    }
    get tmShowSearch() { return !this.tmPick; }
    teamRmMode() { this.teamRemove = true; this.teamChecked = {}; this.editRoleKey = ''; }
    teamCancel() { this.teamRemove = false; }
    teamDoRemove() {
        const n = Object.values(this.teamChecked).filter(Boolean).length;
        if (!n) { this.toast('Please select at least one team member.', 'error'); return; }
        this.members = this.members.filter((m) => !this.teamChecked[m.key]);
        this.teamRemove = false;
        this.toast(`${n} team member(s) removed.`);
    }
    teamChkAll(e) {
        const m = {};
        this.members.forEach((x) => { m[x.key] = e.target.checked; });
        this.teamChecked = m;
    }
    teamChk(e) { this.teamChecked = { ...this.teamChecked, [e.target.dataset.key]: e.target.checked }; }
    get teamAllChecked() { return this.members.length > 0 && this.members.every((m) => this.teamChecked[m.key]); }
    editRole(e) {
        this.editRoleKey = e.currentTarget.dataset.key;
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        setTimeout(() => { const i = this.template.querySelector('.role-inp'); if (i) { i.focus(); i.select(); } }, 0);
    }
    roleKey(e) {
        if (e.key === 'Enter') e.target.blur();
        if (e.key === 'Escape') { this.editRoleKey = ''; }
    }
    roleBlur(e) {
        const k = this.editRoleKey;
        if (!k) return;
        this.members = this.members.map((m) => (m.key === k ? { ...m, role: e.target.value } : m));
        this.editRoleKey = '';
    }
    openTeamModal() { this.tmQuery = ''; this.tmPick = ''; this.tmRole = '--None--'; this.modal = 'team'; }
    tmFocus() { this.tmListOpen = true; }
    tmInput(e) { this.tmQuery = e.target.value; this.tmListOpen = true; }
    tmBlur() {
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        setTimeout(() => { this.tmListOpen = false; }, 200);
    }
    tmSelect(e) { const n = e.currentTarget.dataset.name; if (n) { this.tmPick = n; this.tmListOpen = false; } }
    tmClear() { this.tmPick = ''; this.tmQuery = ''; }
    tmRoleChange(e) { this.tmRole = e.target.value; }
    tmSave() {
        if (!this.tmPick) { this.toast('Please select a person.', 'error'); return; }
        if (!this.members.some((m) => m.name === this.tmPick)) {
            this.members = [...this.members, { key: 'm' + Date.now(), name: this.tmPick, title: '', role: this.tmRole === '--None--' ? '' : this.tmRole }];
        }
        this.modal = '';
        this.toast(`${this.tmPick} was added to the team.`);
    }

    /* ================= SDG grids ================= */
    @track g = {};
    @track gView = [];
    @track collapsed = false;
    @track filtersOpen = false;
    @track filterOn = false;
    @track spinning = false;
    @track ddKey = '';
    @track rowChecked = {};
    @track relName = '';
    @track mfVis = [];
    @track mfSel = -1;
    fText = {};
    fOp = {};
    fPick = {};

    initGrid() {
        const src = this.D.SDG[this.view];
        this.g = { ...src, sort: src.sortCol, dir: 1, page: 1, size: 10, vis: src.cols.map((c) => c[0]) };
        this.gView = src.rows.slice();
    }
    get gridTitle() { return this.g.title; }
    get sdgClass() { return 'sdgborder' + (this.collapsed ? ' collapsed' : ''); }
    get filtersClass() { return 'sdg-filters' + (this.filtersOpen ? ' open' : ''); }
    get filterBtnClass() { return this.filterOn ? 'sel' : ''; }
    get spinnerClass() { return 'spinner' + (this.spinning ? ' on' : ''); }
    get colCount() { return this.g.cols.length + 2; }
    get notesColStyle() { return 'width:' + this.g.notesW; }
    get gCols() {
        return this.g.cols.map((c, i) => ({
            key: 'gc' + i, idx: i, label: c[0], style: 'width:' + c[1],
            thClass: 'sort' + (this.g.sort === i ? (this.g.dir > 0 ? ' asc' : ' desc') : ''),
            filterLabel: titleCase(c[0]),
            isPick: !!this.g.picks[i],
            picks: (this.g.picks[i] || []).map((o) => ({ key: o, label: o })),
            ops: OPS.map((o) => ({ key: o, label: o, selected: o === 'Starts with' }))
        }));
    }
    get pages() { return Math.max(1, Math.ceil(this.gView.length / this.g.size)); }
    get gRows() {
        const start = (this.g.page - 1) * this.g.size;
        return this.gView.slice(start, start + this.g.size).map((r, ri) => {
            const key = 'r' + (start + ri) + r[0];
            return {
                key, name: r[0], checked: !!this.rowChecked[key],
                ddClass: 'dropdown' + (this.ddKey === key ? ' open' : ''),
                cells: this.g.cols.map((c, i) => ({ key: 'c' + i, value: r[i] || '', isLink: c[2] === 'link', isEmail: c[2] === 'email' && !!r[i], isText: !c[2] || (c[2] === 'email' && !r[i]) }))
            };
        });
    }
    get hasRows() { return this.gView.length > 0; }
    get hasAnyRows() { return this.g.rows.length > 0; }
    get pageOpts() { return Array.from({ length: this.pages }, (_, i) => ({ key: 'p' + i, value: String(i + 1), selected: i + 1 === this.g.page })); }
    get sizeOpts() { return [10, 20, 50, 100].map((n) => ({ key: 's' + n, value: String(n), selected: n === this.g.size })); }
    get allRowsChecked() { const r = this.gRows; return r.length > 0 && r.every((x) => x.checked); }

    spin(ms) {
        this.spinning = true;
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        setTimeout(() => { this.spinning = false; }, ms || 500);
    }
    toggleCollapse() { this.collapsed = !this.collapsed; }
    toggleFilters() { this.filtersOpen = !this.filtersOpen; }
    reload() {
        this.template.querySelectorAll('[data-fcol]').forEach((i) => { i.value = ''; });
        this.template.querySelectorAll('[data-fpick] option').forEach((o) => { o.selected = false; });
        this.fText = {}; this.fPick = {};
        this.g = { ...this.g, sort: this.g.sortCol, dir: 1, page: 1 };
        this.gView = this.g.rows.slice();
        this.filterOn = false;
        this.spin();
    }
    sortBy(e) {
        const i = +e.currentTarget.dataset.idx;
        const dir = this.g.sort === i ? -this.g.dir : 1;
        this.g = { ...this.g, sort: i, dir };
        this.gView = this.gView.slice().sort((a, b) => String(a[i]).localeCompare(String(b[i]), undefined, { numeric: true }) * dir);
        this.spin(300);
    }
    fTextInput(e) { this.fText[e.target.dataset.fcol] = e.target.value.trim().toLowerCase(); this.applyFilter(); }
    fOpChange(e) { this.fOp[e.target.dataset.fop] = e.target.value; this.applyFilter(); }
    fPickChange(e) { this.fPick[e.target.dataset.fpick] = [...e.target.selectedOptions].map((o) => o.value); this.applyFilter(); }
    applyFilter() {
        const txt = Object.keys(this.fText).filter((k) => this.fText[k]).map((k) => [+k, this.fText[k], this.fOp[k] || 'Starts with']);
        const pk = Object.keys(this.fPick).filter((k) => this.fPick[k].length).map((k) => [+k, this.fPick[k]]);
        this.gView = this.g.rows.filter((r) => txt.every(([i, v, op]) => match(String(r[i]).toLowerCase(), op, v)) && pk.every(([i, vals]) => vals.includes(String(r[i]))));
        this.filterOn = txt.length + pk.length > 0;
        this.g = { ...this.g, page: 1 };
        this.spin(300);
    }
    pageChange(e) { this.g = { ...this.g, page: +e.target.value }; this.spin(300); }
    sizeChange(e) { this.g = { ...this.g, size: +e.target.value, page: 1 }; this.spin(300); }
    rowChk(e) { this.rowChecked = { ...this.rowChecked, [e.target.dataset.key]: e.target.checked }; }
    rowChkAll(e) {
        const m = { ...this.rowChecked };
        this.gRows.forEach((r) => { m[r.key] = e.target.checked; });
        this.rowChecked = m;
    }
    toggleDd(e) {
        e.stopPropagation();
        const k = e.currentTarget.dataset.key;
        this.ddKey = this.ddKey === k ? '' : k;
    }
    gridClick() { this.ddKey = ''; }
    get isSnote() { return this.modal === 'snote'; }
    get isStask() { return this.modal === 'stask'; }
    get isFields() { return this.modal === 'fields'; }
    openNote(e) { this.relName = e.currentTarget.dataset.rel; this.ddKey = ''; this.modal = 'snote'; }
    openTask(e) { this.relName = e.currentTarget.dataset.rel; this.ddKey = ''; this.modal = 'stask'; }
    closeDd() { this.ddKey = ''; }
    saveNote() { this.modal = ''; this.toast('Note was created.'); }
    saveTask() { this.modal = ''; this.toast('Task was created.'); }

    /* manage fields */
    get ffOptions() { return this.g.ff.map((f) => ({ key: f, label: f })); }
    get mfRows() { return this.mfVis.map((f, i) => ({ key: 'v' + i, idx: i, label: titleCase(f), cls: i === this.mfSel ? 'sel' : '' })); }
    openFields() { this.mfVis = this.g.vis.slice(); this.mfSel = -1; this.modal = 'fields'; }
    mfPick(e) { this.mfSel = +e.currentTarget.dataset.idx; }
    mfRemove(e) {
        e.stopPropagation();
        const i = +e.currentTarget.dataset.idx;
        this.mfVis = this.mfVis.filter((_, j) => j !== i);
        this.mfSel = -1;
    }
    mfAdd() {
        const v = this.template.querySelector('.ff-sel').value.toUpperCase();
        if (!this.mfVis.includes(v)) this.mfVis = [...this.mfVis, v];
    }
    mfMove(e) {
        const d = +e.currentTarget.dataset.dir;
        const i = this.mfSel;
        const j = i + d;
        if (i < 0 || j < 0 || j >= this.mfVis.length) return;
        const t = this.mfVis.slice();
        [t[i], t[j]] = [t[j], t[i]];
        this.mfVis = t;
        this.mfSel = j;
    }
    mfSave() { this.modal = ''; this.spin(); }
}