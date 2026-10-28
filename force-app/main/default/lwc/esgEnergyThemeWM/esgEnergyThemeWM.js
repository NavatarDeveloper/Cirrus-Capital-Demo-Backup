import { LightningElement, api, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { dataFor, PILL_ICON } from 'c/esgEnergyThemeWMData';

// Acuity tab of the Cirrus WM theme pages for dmatthews: "ESG – Energy" (Theme_ESG_Energy_v1a.html), "Healthcare
// Technology", "Global Macro" and "Emerging Markets – Asia" (Theme_*_v1.html). Theme_Landing_Page_WM shows it instead
// of landingPageThemeWM only for that user and those records; it also renders nothing on any other record. All content is static demo data and nothing is written to the org.
const pillOf = (name, type, key) => ({ key: key || name + type, name, icon: PILL_ICON[type] || PILL_ICON.account });
const VA_FILTERS = ['All Type', 'Emails', 'Meetings', 'Calls', 'Tasks', 'Events'];
const AR_OBJECTS = ['Firm', 'Contact', 'Deal', 'Fundraising', 'Fund', 'Theme', 'Clip'];

export default class EsgEnergyThemeWM extends LightningElement {
    @api recordId;

    @track notifOpen = false;
    @track curCat = 'all';
    @track removeMode = false;
    @track sortSel = {};
    @track sortOpenKey = '';
    @track checked = {};

    @track viewerOpen = false;
    @track viewAllOpen = false;
    @track taggedOpen = false;
    @track clipOpen = false;
    @track addRecOpen = false;
    @track notifyOpen = false;

    @track vMode = 'card';
    @track vIdx = 1;
    @track vFilesOpen = false;
    @track vaFltOpen = false;
    @track vaFilters = VA_FILTERS.map((label) => ({ key: label, label, checked: true }));
    @track cIdx = 0;
    @track cFilesOpen = false;
    @track arObj = 'Firm';
    @track arQuery = '';
    @track arListOpen = false;
    @track arPicks = [];

    arObjects = AR_OBJECTS;

    // record data set (ESG – Energy, Healthcare Technology, Global Macro or Emerging Markets – Asia)
    get D() { return dataFor(this.recordId); }
    get show() { return !!this.D; }
    get rec() { return this.D.REC; }
    get viewAllTitle() { return `All Interactions With ${this.D.REC.name}.`; }
    get cards() { return this.D.CARDS.map((c, i) => ({ ...c, key: 'card' + i })); }
    get interactions() { return this.D.INTERACTIONS.map((r, i) => ({ ...r, key: 'int' + i })); }
    get tagged() { return this.D.TAGGED.map(([n, t], i) => pillOf(n, t, 'tg' + i)); }

    /* ---------- notification ---------- */
    toggleNotif(e) { e.stopPropagation(); this.notifOpen = !this.notifOpen; }
    closeNotif() { this.notifOpen = false; }
    stop(e) { e.stopPropagation(); }
    rootClick() { this.notifOpen = false; this.sortOpenKey = ''; this.vaFltOpen = false; }

    /* ---------- categories ---------- */
    get navItems() {
        return [{ key: 'all', label: 'All', count: this.D.REC.allCount }]
            .concat(this.D.CATS.map((c) => ({ key: c.key, label: c.label, count: this.D.DS[c.key].length })))
            .map((i) => ({ ...i, cls: i.key === this.curCat ? 'on' : '' }));
    }
    get isGrid() { return this.curCat === 'all'; }
    get sections() { return this.D.CATS.map((c) => this.buildSection(c, this.D.DS[c.key].slice(0, 5), false)); }
    get viewSection() { return this.buildSection(this.D.CATS.find((c) => c.key === this.curCat), this.D.DS[this.curCat], true); }

    buildSection(c, rows, inView) {
        const opts = inView ? this.D.SORT_VIEW : this.D.SORT_GRID;
        const sel = this.sortSel[c.key] || opts[0];
        const open = this.sortOpenKey === c.key;
        return {
            key: c.key,
            title: `${c.label} (${this.D.DS[c.key].length})`,
            sortLabel: sel,
            sortDdClass: open ? 'sort-dd open' : 'sort-dd',
            sortOpts: opts.map((o) => ({ key: o, label: o, cls: o === sel ? 'sel' : '' })),
            cols: c.cols.map((col, i) => ({ key: 'h' + i, label: col[0], style: col[2] ? `width:${col[2]}px` : '', thClass: col[3] === 'log' ? 'c' : '' })),
            rows: rows.map((r, ri) => ({
                key: c.key + ri,
                idx: ri,
                checked: !!this.checked[ri],
                cells: c.cols.map((col, ci) => {
                    const kind = col[3];
                    const value = r[col[1]] == null ? '' : String(r[col[1]]);
                    return { key: 'c' + ci, value, tdClass: kind === 'log' ? 'c' : '', isLog: kind === 'log', isTxt: kind === 'txt', isUrl: kind === 'url', isBtn: kind === 'btn' || kind === 'tb', btnClass: kind === 'tb' ? 'lk tb' : 'lk' };
                })
            }))
        };
    }
    get allChecked() {
        const n = this.D.DS[this.curCat] ? this.D.DS[this.curCat].length : 0;
        return n > 0 && Object.values(this.checked).filter(Boolean).length === n;
    }

    showGrid() { this.curCat = 'all'; this.removeMode = false; this.checked = {}; }
    showView(key, removeMode) {
        this.curCat = key;
        this.removeMode = removeMode;
        this.checked = {};
        window.scrollTo({ top: 0 });
    }
    catClick(e) {
        const k = e.currentTarget.dataset.cat;
        if (k === 'all') this.showGrid(); else this.showView(k, false);
    }
    sortToggle(e) {
        e.stopPropagation();
        const k = e.currentTarget.dataset.sec;
        this.sortOpenKey = this.sortOpenKey === k ? '' : k;
    }
    sortPick(e) {
        e.stopPropagation();
        const { sec, opt } = e.currentTarget.dataset;
        this.sortSel = { ...this.sortSel, [sec]: opt };
        this.sortOpenKey = '';
    }
    sectionViewAll(e) { this.showView(e.currentTarget.dataset.sec, false); }
    sectionRemove(e) { this.showView(e.currentTarget.dataset.sec, true); }
    sectionAdd() { this.arObj = 'Firm'; this.arQuery = ''; this.arPicks = []; this.addRecOpen = true; }
    viewCancel() { this.showGrid(); }
    viewRemove() {
        const n = Object.values(this.checked).filter(Boolean).length;
        this.showGrid();
        if (n) this.toast(`${n} record(s) removed from the Theme.`);
    }
    chkAll(e) {
        const v = e.target.checked;
        const m = {};
        this.D.DS[this.curCat].forEach((r, i) => { m[i] = v; });
        this.checked = m;
    }
    chkRow(e) { this.checked = { ...this.checked, [e.target.dataset.idx]: e.target.checked }; }
    logNote() { this.note.openEvents('log'); }
    rowClick(e) {
        // clip names in the grid open the clip carousel; other names navigate in Salesforce (inert in the demo)
        const { sec, idx } = e.currentTarget.dataset;
        if (sec === 'clips' && this.isGrid) this.openClip(+idx);
    }

    /* ---------- interaction cards / viewer ---------- */
    get note() { return this.template.querySelector('c-esg-energy-theme-w-m-note'); }
    editNote() { this.note.openEvents('card'); }
    openNotify() { this.notifyOpen = true; }
    closeNotify() { this.notifyOpen = false; }
    cardSubject() { this.openViewer('card'); }

    get vList() { return this.vMode === 'va' ? this.D.VA_SLIDES : this.D.CARD_SLIDES; }
    get vSlide() {
        const s = this.vList[this.vIdx];
        return { ...s, tags: s.tags.map(([n, t]) => pillOf(n, t)) };
    }
    get vUserLabel() { return this.vMode === 'va' ? 'Assigned To' : 'User'; }
    get vPrevDisabled() { return this.vIdx === 0; }
    get vNextDisabled() { return this.vIdx === this.vList.length - 1; }
    get viewerClass() {
        return 'mdl viewer ' + (this.vMode === 'va' ? 'mdl-medium' : 'mdl-small') + (this.viewAllOpen ? ' lvl2' : '');
    }
    get viewerBackdropClass() { return 'mdl-backdrop' + (this.viewAllOpen ? ' lvl2' : ''); }
    openViewer(mode) {
        this.vMode = mode;
        this.vIdx = 1;   // source opens on slide 2
        this.vFilesOpen = false;
        this.viewerOpen = true;
    }
    closeViewer() { this.viewerOpen = false; }
    vPrev() { if (this.vIdx > 0) this.vIdx--; }
    vNext() { if (this.vIdx < this.vList.length - 1) this.vIdx++; }
    vToggleFiles() { this.vFilesOpen = !this.vFilesOpen; }
    vEdit() {
        const m = this.vMode;
        this.viewerOpen = false;
        if (m === 'card') this.note.openTask(); else this.note.openEvents('card');
    }
    noop() {}

    /* ---------- View All ---------- */
    openViewAll() { this.vaFltOpen = false; this.viewAllOpen = true; }
    closeViewAll() { this.viewAllOpen = false; }
    toggleVaFlt(e) { e.stopPropagation(); this.vaFltOpen = !this.vaFltOpen; }
    closeVaFlt() { this.vaFltOpen = false; }
    vaFilterChange(e) {
        const k = e.target.dataset.key;
        const v = e.target.checked;
        let next = this.vaFilters.map((f) => (k === 'All Type' || f.key === k ? { ...f, checked: v } : f));
        const allOn = next.slice(1).every((f) => f.checked);
        next = next.map((f) => (f.key === 'All Type' ? { ...f, checked: allOn } : f));
        this.vaFilters = next;
    }
    vaSubject() { this.openViewer('va'); }
    openTagged() { this.taggedOpen = true; }
    closeTagged() { this.taggedOpen = false; }

    /* ---------- Clip carousel ---------- */
    get clip() { return this.D.DS.clips[this.cIdx]; }
    get cPrevDisabled() { return this.cIdx === 0; }
    get cNextDisabled() { return this.cIdx === this.D.DS.clips.length - 1; }
    openClip(i) { this.cIdx = i; this.cFilesOpen = false; this.clipOpen = true; }
    closeClip() { this.clipOpen = false; }
    cPrev() { if (this.cIdx > 0) this.cIdx--; }
    cNext() { if (this.cIdx < this.D.DS.clips.length - 1) this.cIdx++; }
    cToggleFiles() { this.cFilesOpen = !this.cFilesOpen; }

    /* ---------- Add To Theme ---------- */
    get arSource() {
        return {
            Firm: this.D.SDG.firms.rows.map((r) => [r[0], 'account']),
            Contact: this.D.EMAIL_CONTACT_NAMES.map((n) => [n, 'contact']),
            Deal: this.D.DS.deals.map((r) => [r.entityType, 'c47']),
            Fundraising: [],
            Fund: this.D.DS.fund.map((r) => [r.DealName, 'c47']),
            Theme: this.D.THEMES.map((t) => [t, 'c20']),
            Clip: this.D.DS.clips.map((r) => [r.entityType, 'c34'])
        }[this.arObj];
    }
    get arOptions() {
        const q = this.arQuery.trim().toLowerCase();
        const l = this.arSource.filter(([n]) => !q || n.toLowerCase().includes(q)).slice(0, 12).map(([n, t]) => ({ ...pillOf(n, t), type: t }));
        return l.length ? l : [{ key: 'none', name: 'No results found', none: true }];
    }
    get arPlaceholder() { return 'Search ' + this.arObj; }
    arObjChange(e) { this.arObj = e.target.value; this.arQuery = ''; }
    arFocus() { this.arListOpen = true; }
    arInput(e) { this.arQuery = e.target.value; this.arListOpen = true; }
    arBlur() {
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        setTimeout(() => { this.arListOpen = false; }, 200);
    }
    arPick(e) {
        const { name, type } = e.currentTarget.dataset;
        if (!name) return;
        if (!this.arPicks.some((p) => p.name === name)) this.arPicks = [...this.arPicks, pillOf(name, type)];
        this.arQuery = '';
        const inp = this.template.querySelector('.ar-search');
        if (inp) inp.value = '';
    }
    arRemove(e) { const n = e.currentTarget.dataset.name; this.arPicks = this.arPicks.filter((p) => p.name !== n); }
    closeAddRec() { this.addRecOpen = false; }

    toast(title, variant) { this.dispatchEvent(new ShowToastEvent({ title, variant: variant || 'success' })); }
}