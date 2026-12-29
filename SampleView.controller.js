sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/vbm/AnalyticMap"

], (Controller, JSONModel, AnalyticMap) => {
    "use strict";


    return Controller.extend("code2.cl2.code2.cl2.b11teamproject1.controller.SampleView", {
        onInit() {


            // 2. country.json 파일 경로를 네임스페이스 기반으로 정확히 지정
            var oGeoModel = new JSONModel("/json/country.json");
            this.getView().setModel(oGeoModel, "geo");
            console.log("SampleView init");
        },
        formatColor: function (sCurrency) 
        {
            var mColor = {
            EUR: "rgba(92,186,230,1.0)",
            USD: "rgba(182,217,87,1.0)",
            KRW: "rgba(250,195,100,1.0)",
            CNY: "rgba(240,120,100,1.0)",
            JPY: "rgba(180,140,220,1.0)",
            CHF: "rgba(100,200,200,1.0)"
        };
        return mColor[sCurrency] || "rgba(200,200,200,1.0)" ;
        },
        onRegionClick(oEvent)
        {   
             
              console.log("regionClick fired", oEvent.getParameters());  // 맨 윗줄에 둘 것
              const sCode = oEvent.getParameter("code");
              console.log(sCode);

            this.getOwnerComponent().getRouter().navTo("RouteSecondView", { code: sCode });
            

        }
    });
});


//미국,중국,일본,한국,스위스,프랑스