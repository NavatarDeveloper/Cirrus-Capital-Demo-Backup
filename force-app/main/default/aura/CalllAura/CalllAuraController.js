({
	doInit: function (component, event, helper) {
		component.find('lWCComponent').openModal('');
	},
	handleModalClose : function(component, event, helper) {
		component.find("overlayLib").notifyClose();
		
	}
})