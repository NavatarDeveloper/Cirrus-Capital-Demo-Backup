({
    handelopenmodalclip : function(component, event, helper) {
        // alert("hello clip");
        $A.createComponent("c:openclipboardsavemodals", {},
                           function(content, status) {
                               if (status === "SUCCESS") {
                                //    alert('statuc '+status);
                                   var modalBody = content;
                                   component.find('overlayLib').showCustomModal({
                                       header: "Create Clip",
                                       body : modalBody,
                                       showCloseButton: true,
                                       closeCallback: function() {
                                        //    alert('You closed the alert!');
                                       }
                                   })
                               }
                           });
        
    
    }
})