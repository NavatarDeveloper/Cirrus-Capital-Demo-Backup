
$$.fn.popup = function (settings) {

	if (this[0].dialogObj != null) {
		this[0].dialogObj.dialog('destroy');

		if (!this[0].settings.content.is(settings.content)) {
			this[0].settings.content.remove();
		}
	}

	var self = $$.extend(this[0], {

		// settings

		settings: $$.extend({
			'title': '',
			'content': '',

			'initCallback': null,
			'beforeShowCallback': null,
			'afterShowCallback': null,
			'hideCallback': null
		}, settings),

		dialogObj: null,


		// methods

		initPopup: function () {
			self.dialogObj = $$('<div></div>').append(self.settings.content).dialog({
				autoOpen: false,
				modal: true,
				resizable: false,
				closeOnEscape: false,
				dialogClass: 'snp-popup',
				minHeight: 0,

				title: self.settings.title,
				width: (parseInt($$(settings.content).css('width')) || 400),

				close: function (event, ui) {
					$$(self.settings.content).find('input, select, textarea, button').blur();

					if (self.settings.hideCallback && $$.isFunction(self.settings.hideCallback)) {
						self.settings.hideCallback(self);
					}
				},

				open: function (event, ui) {
					if (self.settings.afterShowCallback && $$.isFunction(self.settings.afterShowCallback)) {
						self.settings.afterShowCallback(self);
					}
				}
			});

			if (self.settings.initCallback && $$.isFunction(self.settings.initCallback)) {
				self.settings.initCallback(self);
			}
		},

		showPopup: function () {
			if (self.dialogObj == null) {
				self.initPopup();
			}


			if (self.settings.beforeShowCallback && $$.isFunction(self.settings.beforeShowCallback)) {
				if (self.settings.beforeShowCallback(self)) {
					$$(self.settings.content).show();
					self.dialogObj.dialog('open');
				}
			} else {
				$$(self.settings.content).show();
				self.dialogObj.dialog('open');
			}

			// fix overlay height

			var pageSize = getPageSize();
			if (self.dialogObj.dialog('widget').height() > pageSize[1]) {
				$$('.ui-widget-overlay').css({
					height: parseInt(self.dialogObj.dialog('widget').height()) + 2 + 'px'
				})
			} else {
				$$('.ui-widget-overlay').css({
					height: pageSize[1] + 'px'
				})
			}
		},

		hidePopup: function () {
			self.dialogObj.dialog('close');
		},

		setTitle: function (titleText) {
			if (titleText) {
				self.dialogObj.dialog("option", "title", titleText);
			}
		}

	});


	// init

	$$(self.settings.content).hide();

	$$(self).click(function () {
		self.showPopup();
		return false;
	});



	return self;
};



$$.fn.visibleTrigger = function (content, settings) {

	if ($$(this).length > 0) {
		var titleObj = $$(this);

		if (this[0].visibleTriggerInited === undefined) {
			//
			// init
			//

			var self = $$.extend(this[0], {

				visibleTriggerInited: true,
				content: $$(content),

				inputObj: null,
				blurTimeout: null,

				// settings

				settings: $$.extend({
					'autoHide': false,
					'defaultStatus': false,
					'showCallback': null,
					'hideCallback': null
				}, settings)
			});

			if (!titleObj.length || !self.content.length) return false;



			titleObj.unbind('click').click(function () {
				if (self.content.is(':visible')) _hide();
				else _show();

				return false;
			}).css({
				'cursor': 'pointer'
			});


			// init autohide
			if (self.settings.autoHide) {
				self.inputObj = $$('<input>', { 'type': 'text' })
					.css({
						'width': '0px',
						'height': '0px',
						'padding': '0px',
						'position': 'absolute',
						'left': '-2000px'
					})
					.appendTo(titleObj);

				self.content.find('input,select,textarea')
					.add(self.inputObj)
					.bind('focus', function () {
						clearTimeout(self.blurTimeout);
					})
					.bind('blur', function () {
						self.blurTimeout = setTimeout(function () {
							_hide();
						}, 200);
					});
				self.content.click(function () {
					clearTimeout(self.blurTimeout);
					self.inputObj.focus();
				});
			}


			// default state
			if (self.settings.defaultStatus) {
				_show();
			} else {
				_hide();
			}


		} else {
			var self = this[0];
		}


		//
		// methods
		//

		if (typeof (content) == 'string') {
			switch (content) {
				case 'show':
					_show();
					break;

				case 'hide':
					_hide();
					break;

				case 'refresh':
					if (self.settings.defaultStatus) {
						_show();
					} else {
						_hide();
					}
					break;
			}
		}
	}



	//
	// functions
	//

	function _show() {
		if (self.settings.autoHide) {
			self.inputObj.focus();
			clearTimeout(self.blurTimeout);
		}

		titleObj.removeClass('status-hide').addClass('status-show').blur();
		self.content.removeClass('status-hide').addClass('status-show').show();

		if (self.settings.showCallback && $$.isFunction(self.settings.showCallback)) self.settings.showCallback(titleObj, self.content);
	}
	function _hide() {
		if (self.settings.autoHide) {
			self.inputObj.blur();
			clearTimeout(self.blurTimeout);
		}

		titleObj.removeClass('status-show').addClass('status-hide').blur();
		self.content.removeClass('status-show').addClass('status-hide').hide();

		if (self.settings.hideCallback && $$.isFunction(self.settings.hideCallback)) self.settings.hideCallback(titleObj, self.content);
	}

	return $$(this);
};



$$.fn.statusLoader = function () {

	var self = $$.extend({

		overlayObj: $$('<div>', { 'class': 'snp-loader-overlay' }),
		tooltipObj: $$('<div>', { 'class': 'snp-loader-tooltip' }),
		orderLine: 0,

		showLoader: function () {
			if (self.tooltipObj.is(':visible')) {
				self.orderLine++;
			} else {
				var pageSize = getPageSize();

				self.overlayObj.css({
					width: pageSize[0] + 'px',
					height: pageSize[1] + 'px'
				}).show();

				self.tooltipObj.fadeIn(200);
			}
		},

		hideLoader: function () {
			if (self.orderLine > 0) {
				self.orderLine--;
			} else {
				self.overlayObj.hide();
				self.tooltipObj.hide();
			}
		}

	}, $$(this));

	$$('body').append(self.overlayObj);
	$$('body').append(self.tooltipObj);


	return self;
};
