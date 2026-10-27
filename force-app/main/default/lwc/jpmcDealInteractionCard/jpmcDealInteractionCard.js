import { LightningElement, api } from 'lwc';
import * as DEAL from 'c/jpmcProjectScreensData';

// JPMC demo: Interactions cards for Deal "Project Screens" (Deal_Page_Project_Screens_v1j)
export default class JpmcDealInteractionCard extends LightningElement {
    @api recordId;
    interactions = DEAL.cardInteractions();
    isStyled = false;

    cardIndex(event) {
        return this.interactions.findIndex((it) => it.id === event.currentTarget.dataset.id);
    }

    // card subject -> viewer on the clicked card, arrows walk the 4 cards
    openViewer(event) {
        this.template.querySelector('c-jpmc-deal-interaction-viewer').openModal(DEAL.slides(), this.cardIndex(event), 'card');
    }

    // Edit Note -> Events note pre-filled with the interaction's subject, notes and tags (HTML: prepEvents)
    handleEditNote(event) {
        const s = DEAL.slides()[this.cardIndex(event)];
        this.template.querySelector('c-jpmc-deal-events-popup').openModalDealNote({
            recordId: this.recordId,
            subject: s.heading,
            notes: s.notes,
            tags: s.pills.map((p) => ({ label: p.pillsLabel, icon: p.pillsIcon }))
        });
    }

    // viewer Edit -> Task pop-up (as the Cirrus LP card viewer)
    handleViewerEdit() {
        this.template.querySelector('c-jpmc-deal-task-popup').openModal(this.recordId);
    }

    viewAll() {
        const compDefinition = {
            componentDef: 'c:jpmcDealViewAll',
            attributes: { recordId: this.recordId }
        };
        window.open('/one/one.app#' + btoa(JSON.stringify(compDefinition)), '_blank');
    }

    // Same base-component styling as interactionCardCLP
    renderedCallback() {
        if (this.isStyled) {
            return;
        }
        this.isStyled = true;
        const style = document.createElement('style');
        style.innerText = `.cls_butonSize1 .slds-button{
                white-space: nowrap !important;
                padding: 0px 10px 2px !important;
            }
            .cls_butonSize1 lightning-primitive-icon{
                display:flex;
            }
            .logcallbtn .slds-icon{
                fill:#0176d3;
            }
            button.slds-button.slds-button_neutral {
                border-color: #ccc !important;
            }
            .slds-popover.slds-popover_tooltip.slds-nubbin_bottom-left{background-color: #16325c !important;}
            .bg-color-blue .slds-icon{
                fill:#fff;
            }`;
        this.template.querySelector('.main-Container').appendChild(style);
    }
}
