// JavaScript Document
function show(id){
	document.getElementById(id).style.display = '';
}
function hide(id){
	document.getElementById(id).style.display = 'none';
}
function loader(path, id){
	document.getElementById(id).src = path;
}


// function for current Date
var monthNames = new Array("01","02","03","04","05","06","07","08","09","10","11","12");
var dt = new Date();
var y  = dt.getYear();
// Y2K compliant
if (y < 1000) y +=1900;
var curDate = (monthNames[dt.getMonth()] + "/" + dt.getDate() + "/" + y);


//function for Drawdown summary section of Funds Drawdown page
$(document).ready(function() {
		$(".fil_1").attr("disabled","disabled");
		$(".fil_2").attr("disabled","disabled");
	$("#cal_1").click(function(){
	  $(".inputDate1").val(curDate);
	});
	$("#cal_2").click(function(){
	  $(".inputDate2").val(curDate);
	});
	$("#cal_3").click(function(){
	  $(".inputDate3").val(curDate);
	});
	$("#cal_4").click(function(){
	  $(".inputDate4").val(curDate);
	});
	$("#cal_5").click(function(){
	  $(".inputDate5").val(curDate);
	});
	$("#cal_6").click(function(){
	  $(".inputDate6").val(curDate);
	});
	$("#cal_7").click(function(){
	  $(".inputDate7").val(curDate);
	});
	$("#cal_8").click(function(){
	  $(".inputDate8").val(curDate);
	});
	$("#cal_9").click(function(){
	  $(".inputDate9").val(curDate);
	});
	$("#cal_10").click(function(){
	  $(".inputDate10").val(curDate);
	});
	$("#cal_21").click(function(){
	  $(".inputDate21").val(curDate);
	});
	$("#cal_22").click(function(){
	  $(".inputDate22").val(curDate);
	});
	$("#cal_23").click(function(){
	  $(".inputDate23").val(curDate);
	});
	$("#cal_24").click(function(){
	  $(".inputDate24").val(curDate);
	});
	$("#cal_25").click(function(){
	  $(".inputDate25").val(curDate);
	});
	$("#cal_26").click(function(){
	  $(".inputDate26").val(curDate);
	});
	$("#cal_27").click(function(){
	  $(".inputDate27").val(curDate);
	});
	$("#cal_28").click(function(){
	  $(".inputDate28").val(curDate);
	});
	$("#cal_29").click(function(){
	  $(".inputDate29").val(curDate);
	});
	$("#cal_210").click(function(){
	  $(".inputDate210").val(curDate);
	});
	$(".deselect").click(function(){
	  $(".checkbox").attr("checked","");
	});
	$(".selectall").click(function(){						
		if($(".selectall").attr('checked')==true){
			$(".checkbox").attr("checked","checked");
		}else{
		$(".checkbox").attr("checked","");
		}						   
	});
	
	$('a#filter_logic').click(function() {
		if($('#filterLogic').is(':hidden')){	
			$('#filterLogic').show();
			$('.and').hide();
			$(this).html('Clear Filter Logic');							   
		}else{
			$('#filterLogic').hide();
			$('.and').show();
			$(this).html('Add Filter Logic');	
		}
	});
	
	$('a#filter_logic2').click(function() {
		if($('#filterLogic2').is(':hidden')){	
			$('#filterLogic2').show();
			$(this).html('Clear Filter Logic');							   
		}else{
			$('#filterLogic2').hide();
			$(this).html('Add Filter Logic');	
		}
	});
	
	$("input[name='filterRadio']").click(function(){
		$("#filter_1").hide();										
		$("#filter_2").hide();										
		$("#filter_3").hide();										  
		if ($("input[name='filterRadio']:checked").val() == 'a'){
			$("#filter_1").show();
		}
		else if ($("input[name='filterRadio']:checked").val() == 'b'){
			$("#filter_2").show();
		}
		else{
			$("#filter_3").show();
		}
     	$(".SearchBtn").show();
	    $("select").val("");
		$(".cal").hide();
		$(".cal").val('');
		$(".date").hide();
		$(".date").val('');
		$(".default").show();
		$(".default").val('');
		$('#filterLogic').hide();
		$('#filterLogic2').hide();
		$('#filter_logic').html('Add Filter Logic');
		$('#filter_logic2').html('Add Filter Logic');
	});
	$("input[name='filterRad']").click(function(){
		$(".fil_1").attr("disabled","disabled");
		$(".fil_1").val('');
		$(".fil_2").attr("disabled","disabled");
		$(".fil_2").val('');
		if ($("input[name='filterRad']:checked").val() == 'a'){
			$(".fil_1").attr("disabled","");
		}
		else{
			$(".fil_2").attr("disabled","");
		}
	});
	
	$('table.aw tr:gt(0)').hover(function() {
	$(this).find('td').css({'background-color' : '#daecfc'});
	}, function() {
		if($(this).attr('class') == 'alt'){
			$(this).find('td').css({'background-color' : '#f5f5f5'});
		}else{
			$(this).find('td').css({'background-color' : '#fff'});
		}
	});
	
	//Remove row buttons
	$(".add_row1").click(function(){
	  $(".remove_row1").show();
	});
	$(".add_row2").click(function(){
	  $(".remove_row2").show();
	});
	
	//called when key is pressed in textbox
	$(".numericOnly").keypress(function (e)  
	{ 
	  //if the letter is not digit then don't type anything
	  if( e.which!=8 && e.which!=46 && e.which!=0 && (e.which<48 || e.which>57))
	  {
		return false;
	  }	
});

});

// one --> Select box 
// two --> Search magnifier
// three --> Current date link
// four --> Simple Text box
// five --> Date Text box

function changeOptions(one, two, three, four, five){
		document.getElementById(four).value = '';
		document.getElementById(five).value = '';
		document.getElementById(two).style.display = 'none';
		document.getElementById(three).style.display = 'none';
		document.getElementById(four).style.display = 'none';
		document.getElementById(five).style.display = 'none';
		if (document.getElementById(one).value == "Option 1"){
			document.getElementById(two).style.display = 'block';
			document.getElementById(four).style.display = 'block';
			}else if(document.getElementById(one).value == "Option 2"){
			document.getElementById(three).style.display = 'block';
			document.getElementById(five).style.display = 'block';
		}else{
			document.getElementById(four).style.display = 'block';
			}
}


 (function($) {
     $.fn.MessageBox = function() {
      if($(".checkin").length == $(".checkin:checked").length) {
		$(".checkmain").attr("checked", "checked");
	} else {
		$(".checkmain").removeAttr("checked");
	}
     };
    })(jQuery);
	
	function checkAll(){
		if($(".checkmain").attr('checked')==true){
			$(".checkin").attr("checked","checked");
		}else{
		$(".checkin").attr("checked","");
		}
	}

//functions for popup open and close
function openPop(id){
	document.getElementById(id).style.display = 'block';
}
function closePop(id){
	document.getElementById(id).style.display = 'none';
}