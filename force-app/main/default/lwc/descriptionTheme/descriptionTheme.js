import { LightningElement, api } from 'lwc';

export default class DescriptionTheme extends LightningElement {
    @api recordId;
    
    actionRequired = true;
    expand = false;
    showless = false;

    connectedCallback() {
        if(this.recordId == 'a0p8c000007rmmsAAA' ||  this.recordId == 'a0p8c000007sgM2AAI' || this.recordId == 'a0p8c00000COVh8AAH') {
            //alert(this.recordId)
            this.descriptionText = 'Energy space is seeing huge transformational changes with new technologies, market entrances, changes in regulation, and geopolitical winds.\n\nThis place is to centralize our business development efforts, find investors, and track experts.'
            this.teamName = 'Christine Wilkinson, Robert Lozano, Lauren Murphy'
        } 
        else if(this.recordId == 'a0p8c000007se6OAAQ') {
            //alert(this.recordId)
            this.descriptionText = 'Energy space is seeing huge transformational changes with new technologies, market entrances, changes in regulation, and geopolitical winds.\n\nThis place is to centralize our business development efforts, find investors, and track experts.'
            this.teamName = 'Christine Wilkinson, Robert Lozano'
        } 

        
        else if(this.recordId == 'a0p8c000007rkt5AAA') {
            this.descriptionText = 'The Payroll & Benefits sector is responsible for overseeing and managing a company’s compensation procedures, ensuring accuracy and timeliness.\n\nTheme that contains all early stage opportunities, all deals, companies, intermediaries, and clips involved in deal size $250 to $500mn'
            this.teamName = 'Christine Wilkinson, Robert Lozano, Michele Chandler'
        }
        else if(this.recordId == 'a0pKa00000cExJdIAK') {
            this.descriptionText = 'Add-On campaign for portfolio company - Sumo Logic'
            this.teamName = 'Christine Wilkinson, Robert Lozano, Michele Chandler'
        }
        else if(this.recordId == 'a0p8c000007rl23AAA') {
            this.descriptionText = 'Senture is making waves in the tech market with ground breaking technology and we\'re hearing that they\'re preparing to be on the market soon.\n\nWe need to organise ourselves to ensure that we\'re in the best possible position to buy the company by collating our market intelligcen by collecting all their major vendor and suppliers, competitors, investment banks and bankers, experts and clips.'
            this.teamName = 'Mark Stanley, Lauren Murphy, Richard Fisher'
        }
        else if(this.recordId == 'a0p8c000007szbXAAQ') {
            this.descriptionText = 'Overview of all activities related to co-investment opportunities for the Tech-Enabled Services market. This includes all investors, consultants, companies, products and opportunities being pursued'
            this.teamName = 'Warren Knapp, Michael Callahan, Scott Goldchain, Mihir Kothari'
        }
        else if(this.recordId == 'a0p8c000006xKvJAAU') {
            this.descriptionText = 'Top 100 investment banks firms for holiday greetings.'
            this.teamName = 'Michele Chandler'
        }
        else if(this.recordId == 'a0p8c00000BSToxAAH') {
            this.descriptionText = 'Executive team'
            this.teamName = 'Mark Stanley, Lauren Murphy, Richard Fisher'
        }

        else if(this.recordId == 'a0p8c00000BnQ2LAAV') {
            this.descriptionText = 'This theme has been created to keep track of anyone who may be interested in the OTC event. It will be used to send invitations and conduct outreach'
            this.teamName = 'Robert Lozano, Christine Wilkinson, Michele Chandler'
        }

        else if(this.recordId == 'a0p8c00000BnT8oAAF') {
            this.descriptionText = 'Overview of all our relationships, conversations, deal activity, and intelligence in the Asian market'
            this.teamName = 'Robert Lozano, Christine Wilkinson, Michele Chandler'
        }

        //Top 100 Private Equity holiday greetings list - CLP User 
        else if(this.recordId == 'a0p8c00000BV0buAAD') {
            this.descriptionText = 'Area to maintain top 100 private equity firms for holiday greetings.'
            this.teamName = ''
        }

        //Emerging Markets - CLP User 
        else if(this.recordId == 'a0p8c00000BufaWAAR') {
            this.descriptionText = 'This theme provides an overview of the activity going on in emerging markets across all our relationships'
            this.teamName = 'Robert Lozano, Christine Chandler'
        }

        //Large PE Funds (over $1bn) - CLP User 
        else if(this.recordId == 'a0p8c00000BVGeZAAX') {
            this.descriptionText = 'Consolidation of internal intelligence around large PE investments that we have evaluated'
            this.teamName = 'Robert Lozano, Christine Chandler'
        }

        //Fund Investments - CLP User 
        else if(this.recordId == 'a0p8c00000BV0rnAAD') {
            this.descriptionText = 'Energy space is seeing huge transformational changes with new technologies, market entrances, changes in regulation, and geopolitical winds.\n\nThis place is to centralize our business development efforts, find investors, and track experts.'
            this.teamName = 'Christine Wilkinson, Robert Lozano, Michele Chandler'
        }

         //ESG – Energy - CLP User 
         else if(this.recordId == 'a0p8c00000B7CcYAAV') {
            //alert(this.recordId);
            this.descriptionText = 'Energy space is seeing huge transformational changes with new technologies, market entrances, changes in regulation, and geopolitical winds. This place is to centralize our business development efforts, find investors, and track experts.'
            this.teamName = 'Christine Wilkinson, Robert Lozano, Lauren Murphy'
        }

        //CLP User 
        else if(this.recordId == 'a0p8c00000CCjV4AAL') {
            //alert(this.recordId);
            this.descriptionText = 'All our key Debt Fund managers.'
            this.teamName = 'Robert Lozano, Christine Chandler'
        }

        //CLP User 
        else if(this.recordId == 'a0p8c00000CCjV5AAL') {
            //alert(this.recordId);
            this.descriptionText = 'All Fund managers who are doing pre-marketing for funds they will raise in 2025.'
            this.teamName = 'Christine Wilkinson, Robert Lozano'
        }

        //CLP User 
        else if(this.recordId == 'a0p8c00000CCjX5AAL') {
            //alert(this.recordId);
            this.descriptionText = 'All Fund managers who are doing pre-marketing for funds they will raise in 2025.'
            this.teamName = 'Christine Wilkinson, Robert Lozano'
        }
        
        //CLP User
        else if(this.recordId == 'a0p8c00000CCw5NAAT') {
            //alert(this.recordId)
            this.descriptionText = 'Energy space is seeing huge transformational changes with new technologies, market entrances, changes in regulation, and geopolitical winds.\n\nThis place is to centralize our business development efforts, find investors, and track experts.'
            this.teamName = 'Christine Wilkinson, Robert Lozano'
        }

        //HF User
        else if(this.recordId == 'a0p8c00000COhiEAAT') {
            //alert(this.recordId)
            this.descriptionText = 'Energy space is seeing huge transformational changes with new technologies, market entrances, changes in regulation, and geopolitical winds.\n\nThis place is to centralize our business development efforts, find investors, and track experts.'
            this.teamName = 'Christine Wilkinson, Robert Lozano'
        }

        //CRM USER  
        else if(this.recordId == 'a0p8c00000Bd96UAAR' || this.recordId == 'a0p8c00000Bd96VAAR') {
            //alert(this.recordId)
            this.descriptionText = 'The upcoming HealthTech Investor Summit will be held in Bruges, Belgium, from December 9-11, 2024. It provides European companies and innovators a venue to connect with investors from various backgrounds, including venture capitalists, family offices, and banking institutions, all interested in transformative healthcare technologies. Participating companies have the chance to gain visibility, secure funding, and collaborate with other healthcare innovators on shared industry challenges.'
            this.teamName = 'Christine Wilkinson, Robert Lozano'
        }

        else if(this.recordId == 'a0p8c00000Bd96ZAAR') {
            //alert(this.recordId)
            this.descriptionText = 'Purespring Therapeutics portfolio corp dev activities.'
            this.teamName = 'Christine Wilkinson, Robert Lozano'
        }

        else if(this.recordId == 'a0p8c00000Bd96eAAB') {
            //alert(this.recordId)
            this.descriptionText = 'The upcoming HealthTech Investor Summit will be held in Bruges, Belgium, from December 9-11, 2024. It provides European companies and innovators a venue to connect with investors from various backgrounds, including venture capitalists, family offices, and banking institutions, all interested in transformative healthcare technologies. Participating companies have the chance to gain visibility, secure funding, and collaborate with other healthcare innovators on shared industry challenges.'
            this.teamName = 'Christine Wilkinson, Robert Lozano'
        }
    }
  
    renderedCallback(){
        if(this.actionRequired){
            let liContentLength = this.template.querySelector('.desc_li_theme').innerHTML;
            
            let li_length = liContentLength.length;
            console.log("liContentLength",li_length);
            this.actionRequired = false;
            if(li_length < 326){
                console.log("16")
                this.expand = false;
                this.showless = false;
            }else{
                console.log("20")
                this.expand = true;
                this.showless = false;
                
            }
        }
       
    }
    showmoretext(){
        let popModal = this.template.querySelector('.desc_li_theme');
        if(popModal.classList.contains('description_li')){
            popModal.classList.remove("description_li")
            this.expand = false;
            this.showless = true;
            console.log("con1")
        }else{
            popModal.classList.add("description_li")
            this.expand = false;
            this.showless = true;
            console.log("con2")
        }
    } 
    showlesstext(){
        let popModal = this.template.querySelector('.desc_li_theme');
        if(popModal.classList.contains('description_li')){
            popModal.classList.remove("description_li")
            this.expand = true;
            this.showless = false;
            console.log("con1")
        }else{
            popModal.classList.add("description_li")
            this.expand = false;
            this.showless = true;
            console.log("con2")
        }
    } 
   
      
}