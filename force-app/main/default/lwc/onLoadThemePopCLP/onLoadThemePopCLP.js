import { LightningElement, api } from 'lwc';

export default class OnLoadThemePopCLP extends LightningElement {

    openPop = true;
    @api recordId
    closeModal() {
        this.openPop = false;
    }
    connectedCallback() {
        if(this.recordId=='a0p8c000007sgM2AAI') {
            this.iconName="standard:date_input";
            this.iconTextName="Meeting";
            this.subject="Evaluation of Hedge Fund for ESG - Energy Theme";
            this.date="01/25/2025"
            this.note="Lauren Murphy met with representatives from GreenBridge Capital, a hedge fund specialising in renewable energy investments, to evaluate their suitability for inclusion in the ESG - Energy theme. The fund demonstrated strong performance and alignment with ESG goals. Key points discussed included:- Performance Highlights: GreenBridge delivered a 15% ROI in 2024 and maintained a 1.9 Sharpe Ratio, with 80% of assets allocated to renewable energy infrastructure.- ESG Alignment: The fund achieved a 30% reduction in carbon emissions since 2022 and showed strong commitment to net-zero goals.- Future Plans: Expansion into offshore wind energy and emerging markets.The fund will be added to the ESG - Energy theme record in Navatar. Notifications will be sent to the ESG - Energy team."
            this.user="Lauren Murphy";
            this.tag="Mark Taylor";
            this.tag2="Jessica Lee";
            this.tag3="ESG - Energy";
            this.tag4="GreenBridge Capital";
            this.tag5="Jessica Lee";
            this.tag6="";
            this.tag7="";
            this.tag8="";
            this.tag9="";
            this.tag10="";
            this.tag11="";
            this.tag12="";
            this.tag13="";
            this.iconTag1="standard:contact";
            this.iconTag2="standard:contact";
            this.iconTag3="custom:custom20";
            this.iconTag4="standard:account";
            this.iconTag5="standard:account";
            this.iconTag6="standard:account";
            this.iconTag7="standard:account";
            this.iconTag8="standard:account";
            this.iconTag9="standard:account";
            this.iconTag10="standard:account";
            this.iconTag11="standard:account";
            this.iconTag12="standard:account";
            this.iconTag13="standard:account";
            this.isPills1 = true;
            this.isPills2 = true;
            this.isPills3 = true;
            this.isPills4 = true;
            this.isPills5 = true;
            this.isPills6 = false;
            this.isPills7 = false;
            this.isPills8 = false;
            this.isPills9 = false;
            this.isPills10 = false;
            this.isPills11 = false;
            this.isPills12 = false;
            this.isPills13 = false;
        }
    }

}