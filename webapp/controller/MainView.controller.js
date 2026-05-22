sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("com.training.exer5magallanes.controller.MainView", {

        onInit: function () {},

        _t: function (sKey) {
            return this.getOwnerComponent().getModel("i18n").getResourceBundle().getText(sKey);
        },

        onAddItem: function () {
            var sMsg = this._t("addButtonMsg");
            MessageToast.show(sMsg);
        },

        onChangeMOP: function (oEvent) {
            var oSelectedItem = oEvent.getParameter("selectedItem");
            if (!oSelectedItem) {
                return;
            }

            MessageToast.show(oSelectedItem.getText());
            var sSelectedKey = oSelectedItem.getKey();

            var oMobileLabel = this.byId("idLblPhone");
            var oMobileInput = this.byId("idInputPhone");

            var oCCLabel = this.byId("idLblCCDetails");
            var oCCInput = this.byId("idInputCCDetails");

            oMobileLabel.setVisible(false);
            oMobileInput.setVisible(false);

            oCCLabel.setVisible(false);
            oCCInput.setVisible(false);
            if (sSelectedKey === "GCASH") {
                oMobileLabel.setVisible(true);
                oMobileInput.setVisible(true);
            } else if (sSelectedKey === "CC") {
                oCCLabel.setVisible(true);
                oCCInput.setVisible(true);
            }
        },

        onPressCheckout: function () {
            var sFName = (this.byId("idInptFName").getValue() || "").trim();
            var sLName = (this.byId("idInptLName").getValue() || "").trim();

            if (sFName === "" && sLName === "") {
                MessageBox.error(this._t("checkoutNameBlankError"));
                return;
            }

            MessageToast.show(this._t("checkoutSuccessMsg"));
        }

    });
});