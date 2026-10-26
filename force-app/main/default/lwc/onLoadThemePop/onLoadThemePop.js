import { LightningElement, api } from 'lwc';

export default class OnLoadThemePop extends LightningElement {
    openPop = true;
    @api recordId
    closeModal() {
        this.openPop = false;
    }
    connectedCallback() {
        if(this.recordId=='a0p8c000007sgM2AAI') {
            this.iconName="standard:date_input";
            this.iconTextName="Meeting";
            this.subject="Updates from Elon Musk";
            this.date="01/30/2023"
            this.note="Elon said he meet with Donal CEO of CleanBay Renewables. Elon shared the following intel about CleanBay:\n - CleanBay created utility-scale bioconversion facilities intended to fully recycle litter waste and produce clean power.\n - CleanBay looking to expand the offering to new parts of the state then expand to other states with the goal to head internationally.\n - CleanBay management team have indicated that they’re busy for the next 6 month then considering strategic investment interests Elon said he will share more information as he continues to engage with CleanBay management team Elon said he had a meeting last week with Waterford Services, they making waves in the Energy Storage space with new technology and offerings. Waterford’s strategic plan will be to expand their offerings through inorganic growth over the next 2 years.\n\nNothing will happen here for a while but will keep us posted. Elon also mentioned few other companies that he’ll be engaging with soon, Inprova Group and Cloudity. Elon said he will share more information in our next meeting."
            this.user="Robert Lozano";
            this.tag="Lauren Murphy";
            this.tag2="Elon Musk";
            this.tag3="ESG -Energy";
            this.tag4="CleanBay Renewables";
            this.tag5="Houlihan Lokey";
            this.tag6="Waterford Services";
            this.tag7="Inprova Group";
            this.tag8="Cloudity";
            this.iconTag1="standard:contact";
            this.iconTag2="standard:contact";
            this.iconTag3="custom:custom20";
            this.iconTag4="custom:custom20";
            this.iconTag5="standard:account";
            this.iconTag6="standard:account";
            this.iconTag7="standard:account";
            this.iconTag8="standard:account";
            this.isPills1 = true;
            this.isPills2 = true;
            this.isPills3 = true;
            this.isPills4 = true;
            this.isPills5 = true;
            this.isPills6 = true;
            this.isPills7 = true;
            this.isPills8 = true;
        }


        //HF USER - Here no need to create another seprate component becuase id are diffrent. (Renewables Energy Page 3)
        if(this.recordId=='a0p8c00000C01yIAAR') {
            this.iconName="standard:email";
            this.iconTextName="Email";
            this.subject="GreenTech Innovations Ltd. Options";
            this.date="01/05/2024"
            this.note="Today, we received exclusive insights from one of our seasoned traders at Morgan Stanley regarding the potential game-changer, GreenTech Innovations Ltd. options. In a captivating exchange, our trader shared intricate details about market sentiment, emerging trends, and competitor strategies. Their expertise illuminated the unique investment thesis behind GreenTech, capturing the attention of our discerning client. As our trader painted a vivid picture of opportunity, it became evident that GreenTech is not just another option; it's a catalyst for sustainable innovation with substantial upside potential. Our client, known for their strategic foresight, is now eager to explore this promising avenue further. Morgan Stanley continues to lead the way in uncovering lucrative opportunities that transcend conventional wisdom."
            this.user="Lauren Murphy";
            this.tag="Morgan Stanley";
            this.tag2="Värde Partners";
            this.tag3="BlackRock";
            this.tag4="GreenTech Innovations Ltd.";
            this.tag5="";
            this.tag6="";
            this.tag7="";
            this.tag8="";
            this.iconTag1="standard:contact";
            this.iconTag2="standard:account";
            this.iconTag3="standard:account";
            this.iconTag4="standard:account";
            this.iconTag5="standard:account";
            this.iconTag6="standard:account";
            this.iconTag7="standard:account";
            this.iconTag8="standard:account";
            this.isPills1 = true;
            this.isPills2 = true;
            this.isPills3 = true;
            this.isPills4 = true;
            this.isPills5 = false;
            this.isPills6 = false;
            this.isPills7 = false;
            this.isPills8 = false;
        }
    }
}