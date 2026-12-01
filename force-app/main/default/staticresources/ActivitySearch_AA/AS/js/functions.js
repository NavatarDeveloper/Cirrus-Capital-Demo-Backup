// JavaScript Document

//common functions
function show(id){
	document.getElementById(id).style.display = '';
}
function hide(id){
	document.getElementById(id).style.display = 'none';
}

//function to load page in iframe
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
$("#cal_1").click(function(){
	if($(".inputDate1").attr('disabled') == ''){
  		$(".inputDate1").val(curDate);
	}
});
$("#cal_2").click(function(){
	if($(".inputDate1").attr('disabled') == ''){
  		$(".inputDate2").val(curDate);
	}
});
$("#amount").click(function(){
  $(".amount").attr("disabled","");
  $(".percentage").attr("disabled","disabled");
});
$("#percentage").click(function(){
  $(".percentage").attr("disabled","");
  $(".amount").attr("disabled","disabled");
});
$(".drawdown_summary").click(function(){
  //$(".percentage").attr("disabled","disabled");
  //$("#inputDate1").attr("disabled","disabled");
  //$("#inputDate2").attr("disabled","disabled");
  //$(".amount").attr("disabled","disabled");
  //$("#amount").attr("disabled","disabled");
  //$("#percentage").attr("disabled","disabled");
  //$("#cc_head").show();
  //$("#cc_cont").show();
  //$("#btn_cc").hide();
});
$(".cancel_cap_calls").click(function(){
	if($("#amount").attr('checked')===true){
		$(".percentage").attr("disabled","disabled");
 		 $(".amount").attr("disabled","");
	}else if($("#percentage").attr('checked')===true){
		$(".percentage").attr("disabled","");
 		 $(".amount").attr("disabled","disabled");
	}
  $("#amount").attr("disabled","");
  $("#percentage").attr("disabled","");
  $("#inputDate1").attr("disabled","");
  $("#inputDate2").attr("disabled","");
  $("#cc_head").hide();
  $("#cc_cont").hide();
  $("#btn_cc").show();
});
$(".investor_distributions").click(function(){
  //$("#inputDate1").attr("disabled","disabled");
  //$(".amount").attr("disabled","disabled");
  //$("#sid_head").show();
  //$("#sid_cont").show();
  //$("#btn_sid").hide();
});
$(".cancel_investor_distribution").click(function(){
  $("#inputDate1").attr("disabled","");
  $(".amount").attr("disabled","");
  $("#sid_head").hide();
  $("#sid_cont").hide();
  $("#btn_sid").show();
});



 
// add multiple select / deselect functionality
$(".checkAll").click(function () {
	  $('.all').attr('checked', this.checked);
});

// if all checkbox are selected, check the selectall checkbox
// and viceversa
$(".all").click(function(){
	if($(".all").length == $(".all:checked").length) {
		$(".checkAll").attr("checked", "checked");
	} else {
		$(".checkAll").removeAttr("checked");
	}
});


$('table.widget tr:gt(0)').hover(function() {
	$(this).find('td').css({'background-color' : '#daecfc'});
}, function() {
	if($(this).attr('class') == 'alt'){
		$(this).find('td').css({'background-color' : '#f5f5f5'});
	}else{
		$(this).find('td').css({'background-color' : '#fff'});
	}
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

$(".Date").keypress(function (e)  
{ 
  //if the letter is not digit then don't type anything
  if( e.which!=8 && e.which!=47 && e.which!=0 && (e.which<48 || e.which>57))
  {
	return false;
  }	
});


$(".single").each(function()
	{
		$(this).change(function()
		{
			if(this.checked == true){
				$(".single").attr('checked',false);
				$(this).attr('checked',true);
			}else{
				return true;
		}
	});
});


});
















