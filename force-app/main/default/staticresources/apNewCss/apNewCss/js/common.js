$(function(){		
		$('#access_tolltip').poshytip();
        $('#demo-tip-yellow').poshytip();
        $('#demo-tip-violet').poshytip({
            className: 'tip-violet',
            bgImageFrameSize: 9
        });			
        
    });
	
	$(function(){		
		$('#TransactionTypes').poshytip();
		$('#GeographicRegions').poshytip();
		$('#Industries').poshytip();
		$('#Revenue').poshytip();
		$('#EBITDA').poshytip();
        $('#demo-tip-violet').poshytip({
            className: 'tip-violet',
            bgImageFrameSize: 9
        });			
        
    });

function widowPopup() {
    var myWindow = window.open("NonRegisterWindowpopup.html", "", "width=950, height=500, resizable=no, left=380,top=200'");
	
}