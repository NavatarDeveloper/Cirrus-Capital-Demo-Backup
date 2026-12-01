var geopointe = geopointe || {};

//Customer exposed methods
geopointe.api = {
	closeAction: function () {
    // if invoked from record page or other non-map source
		if (typeof sf1 != 'undefined') {
      sf1.closeWindow();
    }
		parent.postMessage({ messageType: 'gpAction', action: "closeActionWindow" }, "*");
	},

	reloadRoute: function (opts) {
		parent.postMessage({
			messageType: 'gpAction',
			action: 'reloadRoute',
			args: opts
		}, '*');
	},

  reloadList: function (opts) {
		parent.postMessage({
			messageType: 'gpAction',
			action: 'reloadList',
			args: opts
		}, '*');
	},

  removeListAssignment: function (opts) {
		parent.postMessage({
			messageType: 'gpAction',
			action: 'removeListAssignment',
			args: opts
		}, '*');
	},

	refreshRouteFields: function () {
		parent.postMessage({ messageType: 'gpAction', action: "refreshRouteStopFields" }, "*");
	},

	updateMarker: function (opts) {
		parent.postMessage({ messageType: 'gpAction', action: "refreshMarkerAfterAction", args: opts }, "*");
	},

	setActionHeight: function (opts){
		parent.postMessage({ messageType: 'gpAction', action: "setActionHeight", args: opts }, "*");
	},

	setActionURL: function (opts) {
		parent.postMessage({ messageType: 'gpAction', action: "setActionURL", args: opts }, "*");
	},

	setCloseBarProperties: function (opts){
		parent.postMessage({ messageType: 'gpAction', action: "setCloseBarProperties", args: opts }, "*");
	},

	//Proxy to the parent sforce object for SF1 navigation
	sforce:{
		one:{
			navigateToSObject: function (recordId,view) {
				//Listener for post message is in this file below, this file is included in parent page and iframes
				try {
					parent.postMessage({ messageType: 'gpAction', action: "one.navigateToSObject", recordId: recordId, view: view }, "*");
				} catch (e) {
					geopointe.api._handleException(e);
				}
			},
			navigateToURL: function (url,isRedirect) {
				//Listener for post message is in this file below, this file is included in parent page and iframes
				try {
					parent.postMessage({ messageType: 'gpAction', action: "one.navigateToURL", url: url, isRedirect: isRedirect }, "*");
				} catch (e) {
					geopointe.api._handleException(e);
				}
			}
		}
	},

	_handleException: function (e) {
		var msg = e.message;
		alert(msg);
	}
}

//Geopointe listeners on the parent page
window.addEventListener("message", function (event) {
	if (event.data.messageType == 'gpAction') {
		if (event.data.action == 'setActionHeight') {
			if (typeof gp_setActionHeight != "undefined") {
        gp_setActionHeight(event.data.args);
      }
		} else if (event.data.action == 'setActionURL') {
      const geopointeIframes = document.querySelectorAll('iframe#actionIframe');

      if (!geopointeIframes || geopointeIframes?.length === 0) {
        const errorMessage = 'No geopointe action iframes found';
        window.alert(errorMessage);
        console.error(errorMessage);
        return;
      }

      let currentIframe = null;
      for (let iframe of geopointeIframes) {
        // Since this action is used as a helper method for a multi step process inside of an actionIframe
        // we want to ensure that we are setting the src to the correct iframe which would have a src that is not empty
        // and does not include '/apex/null' which is the default src value for the custom-actions-modal actionIframe
        if (iframe?.src !== '' && !iframe.src.includes('/apex/null')) {
          currentIframe = iframe;
          break;
        }
      }

      if (!currentIframe) {
        const errorMessage = 'No matching geopointe iframe found';
        window.alert(errorMessage);
        console.error(errorMessage);
        return;
      }

			currentIframe.src = event.data.args.url;
		} else if (event.data.action == 'closeActionWindow') {
			if (typeof gp_closeActionWindow != "undefined") {
        gp_closeActionWindow();
      }
		} else if (event.data.action === 'reloadRoute') {
			if (typeof gp_reloadActiveRoute !== 'undefined') {
				gp_reloadActiveRoute(event.data.args);
			}
		} else if (event.data.action === 'reloadList') {
      if (typeof gp_reloadList !== 'undefined') {
				gp_reloadList(event.data.args);
			}
    } else if (event.data.action === 'removeListAssignment') {
      if (typeof gp_removeListAssignment !== 'undefined') {
				gp_removeListAssignment(event.data.args);
			}
    } else if (event.data.action == 'refreshRouteStopFields') {
			gp_refreshRouteStopFields();
		} else if (event.data.action == 'refreshMarkerAfterAction') {
			gp_refreshMarkerAfterAction(event.data.args);
		} else if(event.data.action == 'setCloseBarProperties') {
			if (typeof gp_setCloseBarProperties !== 'undefined') {
				gp_setCloseBarProperties(event.data.args);
			}
		} else if(event.data.action == 'one.navigateToSObject') {
			//iOS work around for this issue https://success.salesforce.com/issues_view?id=a1p300000008ZjNAAU
			jQuery('.scrollableContent').removeClass('scrollableContentTouch');
			setTimeout(function () {
				jQuery('.scrollableContent').addClass('scrollableContentTouch');
			}, 5000);

			if (event.data.recordId && event.data.view) {
				sforce.one.navigateToSObject(event.data.recordId,event.data.view);
			} else {
				sforce.one.navigateToSObject(event.data.recordId);
			}

	  } else if (event.data.action == 'one.navigateToURL') {
			if (sforce && sforce.one) {
				if (event.data.url && event.data.isRedirect) {
					sforce.one.navigateToURL(event.data.url,event.data.isRedirect);
				} else {
					sforce.one.navigateToURL(event.data.url);
				}

			} else {
        //sforce.one object is not defined, must be in classic, navigate parent window to URL
				if (event.data.url) {
					window.top.location = event.data.url;
				}
			}
		}
	}
}, false);
