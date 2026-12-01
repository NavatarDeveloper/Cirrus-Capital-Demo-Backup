 // Start Error, Warning and Success Message
 
 $(document).ready(function(){
      
      $('.error_div').hide();
      $('.warning_div').hide();
      $('.success_div').hide();
      
      $(".click_for_error_div").click(function(){
        $('.error_div').show();
        $('.warning_div').hide();
        $('.success_div').hide();
      });
      
       $(".click_for_warning_div").click(function(){
        $('.error_div').hide();
        $('.warning_div').show();
        $('.success_div').hide();
      });
      
       $(".click_for_success_div").click(function(){
        $('.error_div').hide();
        $('.warning_div').hide();
        $('.success_div').show();
      });
      
      
      
      $(".click_for_close_error_div").click(function(){
        $('.error_div').hide();
      });
      $(".click_for_close_warning_div").click(function(){
        $('.warning_div').hide();
      });
      $(".click_for_close_success_div").click(function(){
        $('.success_div').hide();
      });
      
    }); 
	
 // End Error, Warning and Success Message