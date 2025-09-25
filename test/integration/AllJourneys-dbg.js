/* global QUnit*/

sap.ui.define([
	"sap/ui/test/Opa5",
	"transfer/approval/zgbcfleet/test/integration/pages/Common",
	"sap/ui/test/opaQunit",
	"transfer/approval/zgbcfleet/test/integration/pages/TransferApproval",
	"transfer/approval/zgbcfleet/test/integration/navigationJourney"
], function (Opa5, Common) {
	"use strict";
	Opa5.extendConfig({
		arrangements: new Common(),
		viewNamespace: "transfer.approval.zgbcfleet.view.",
		autoWait: true
	});
});