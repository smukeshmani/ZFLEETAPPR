var string = "";
sap.ui.define([
	"sap/ui/core/mvc/Controller"
], function (Controller) {
	"use strict";

	return Controller.extend("transfer.approval.zgbcfleet.controller.TransferApproval", {
		onInit: function () {

			debugger;
			var url = window.location.href;
			//var pieces = complete_url.split("?");
			var pieces = url.split("ccc");

			//var val = pieces[1];
			//var to = pieces[1].split("=");
			//var val = to[0];
			//	this.zrecord = pieces[1].slice(1, 10);

			if (pieces.length === 2) {
				string = pieces[1];
				this.zrecord = string.substr(1, 9);
			}

			var that = this;
			var oModel = that.getOwnerComponent().getModel();
			var sPath = "/transferRequestDownloadSet('" + this.zrecord + "')";
			//this.getView().byId("idBtnsave").setVisible(false);
			//read odata service n make a call to get employee 

			oModel.read(sPath, {
				success: function (oData, response) {
					debugger;
					var oModel5 = new sap.ui.model.json.JSONModel(oData);
					that.getView().byId("idTransfer").setText(oModel5.oData.Zrecord);
					that.getView().byId("idRequestor").setText(oModel5.oData.Zrequestor);
					that.getView().byId("idDate").setText(oModel5.oData.ZrequestDate);
					that.getView().byId("idempId").setText(oModel5.oData.Ztransferor);
					that.getView().byId("idEmpName").setText(oModel5.oData.Ztransferor_n);

					that.getView().byId("idEmpVehicle").setText(oModel5.oData.Zequnr);
					that.getView().byId("idVehDescr").setText(oModel5.oData.Zequipdescr);
					that.getView().byId("idVehPlate").setText(oModel5.oData.Zplate);

					if (oModel5.oData.Ztransferee != "00000000") {
						that.getView().byId("idempId1").setText(oModel5.oData.Ztransferee);
						that.getView().byId("idEmpName1").setText(oModel5.oData.Ztransferee_n);
					} else {
						that.getView().byId("idempId1").setVisible(false);
						that.getView().byId("idEmpName1").setVisible(false);
					}

					//	var osf1 = that.getView().byId("LeaveRequest1");
					//var osf2 = that.getView().byId("LeaveRequest2");
					//	osf1.setModel(oModel5);
					//	osf2.setModel(oModel5);
					/* contractType = oModel5.oData.Contract;
					 that.getView().byId("CB").setSelectedKey(oModel5.oData.LEAVETYPE); 
					 that.getView().byId("DP1").setValue(oModel5.oData.FROMDATE);
					 that.getView().byId("DP2").setValue(oModel5.oData.TODATE);
					 that.getView().byId("idMobile").setValue(oModel5.oData.Mobile);
					 that.getView().byId("idFBalance").setText(oModel5.oData.Future);
					 that.getView().byId("idTotal").setText(oModel5.oData.TOTALDAYS);
					 that.getView().byId("IdAvailable").setText(oModel5.oData.Available);
					 that.getView().byId("idCity1").setValue(oModel5.oData.CITY1);
					 that.getView().byId("idCity2").setValue(oModel5.oData.CITY2);
					 that.getView().byId("idExit").setValue(oModel5.oData.ZEXITDAYS);
					 that.getView().byId("idSwitch").setState(oModel5.oData.Advance); */
				},
				error: function (oError) {
					// debugger;
					// sap.m.MessageToast.show("No Data retreived");
				}

			});

		},

		onSubmit: function (oEvent) {
			debugger;
			var iPenality = this.getView().byId("idPenality").getValue();

			if (iPenality != "") {
				var iRecord = this.getView().byId("idTransfer").getText();

				var UpdateEntry = {
					Zrecord: iRecord,
					Zpenality: iPenality
				};

				var oModel = this.getOwnerComponent().getModel();

				oModel.create("/updatePenalitySet",
					UpdateEntry, {

						success: function (data) {
							debugger;
							sap.m.MessageToast.show("Penality amount updated successfully");
						},
						error: function (oError) {
							debugger;
							sap.m.MessageToast.show("Error while submitting request. Please Try again.");
						}
					}

				);

			} else {
				//message handling
			debugger;
							sap.m.MessageToast.show("Please enter the penality amount if applicable");		
			}

		}
	});
});