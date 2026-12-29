sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/library",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"

], (Controller, mobileLibrary,  JSONModel, MessageToast) => {
    "use strict";

    var URLHelper = mobileLibrary.URLHelper;
    var oToday = new Date(); //
    var sYY = String(oToday.getFullYear()).slice(-2);
    var sMM = String(oToday.getMonth() + 1).padStart(2, "0");  // 월은 0부터 시작하므로 +1
    var sDD = String(oToday.getDate()).padStart(2, "0");
    var sDate = sYY + sMM + sDD;  // otoday로 받아온 날짜를 년원일단위로 쪼갠뒤에 다시 조합    




    return Controller.extend("code2.cl2.code2.cl2.b11teamproject1.controller.SecondView",
         { 

             _aBigMacPrices: [
            {
                currency: "USD",
                countryCurrency: "미국 (USD)",
                localPrice: "6.22 USD",
                usdPrice: "$6.22",
                krwPrice: "₩8,304",
                indexPercent: "기준",
                localPriceValue: 6.22,
                usdPriceValue: 6.22
            },
            {
                currency: "CNY",
                countryCurrency: "중국 (CNY)",
                localPrice: "26.5 CNY",
                usdPrice: "$3.97",
                krwPrice: "₩5,300",
                indexPercent: "-36.2%",
                localPriceValue: 26.5,
                usdPriceValue: 3.97
            },
            {
                currency: "JPY",
                countryCurrency: "일본 (JPY)",
                localPrice: "500 JPY",
                usdPrice: "$3.17",
                krwPrice: "₩4,232",
                indexPercent: "-49.0%",
                localPriceValue: 500,
                usdPriceValue: 3.17
            },
            {
                currency: "KRW",
                countryCurrency: "한국 (KRW)",
                localPrice: "5,700 KRW",
                usdPrice: "$4.27",
                krwPrice: "₩5,700",
                indexPercent: "-31.4%",
                localPriceValue: 5700,
                usdPriceValue: 4.27
            },
            {
                currency: "CHF",
                countryCurrency: "스위스 (CHF)",
                localPrice: "7.3 CHF",
                usdPrice: "$8.85",
                krwPrice: "₩11,815",
                indexPercent: "+42.3%",
                localPriceValue: 7.3,
                usdPriceValue: 8.85
            },
            {
                currency: "EUR",
                countryCurrency: "프랑스 (EUR)",
                localPrice: "5.6 EUR",
                usdPrice: "$6.25",
                krwPrice: "₩8,344",
                indexPercent: "+0.5%",
                localPriceValue: 5.6,
                usdPriceValue: 6.25
            }
        ],
 

        onInit() {
                
            // 환율 조회
            this._fetchExchangeRates();

            // 라우트 매칭 처리
            const oRouter = this.getOwnerComponent().getRouter();
			oRouter.getRoute("RouteSecondView").attachPatternMatched(this.onShow, this);
            // 패넣 2 코드
             this._oFoodModel = new JSONModel("/Json/chn.json");
            this.getView().setModel(this._oFoodModel, "view");
        
        },

         _fetchExchangeRates: function () 
        {
            var sApiKey = "YOUR_API_KEY";
            var sApiUrl = "https://v6.exchangerate-api.com/v6/" + sApiKey + "/latest/USD";

            fetch(sApiUrl)
                .then(function (response) 
                {
                    // 응답받은 데이터를 JSON 객체로 변환
                    return response.json();
                })
                .then(function (data) 
                {
                    if (data.result === "success") 
                    {
                        var aChartData = [];

                        this._aBigMacPrices.forEach(function (oBigMac) 
                        {
                            var nLiveRate = data.conversion_rates[oBigMac.currency]; // conversion_rates는 api응답에 있는 필드임
                            if (nLiveRate) 
                            { 
                                aChartData.push(
                                {
                                    currency: oBigMac.currency,
                                    countryCurrency: oBigMac.countryCurrency,
                                    rate: nLiveRate, //지금 얘만 api로 받아온 것 
                                    bigMacPriceRatio: oBigMac.usdPriceValue / 6.22,
                                    liveRate: nLiveRate.toLocaleString("en-US", {maximumFractionDigits: 4}) + " " + oBigMac.currency,
                                    localPrice: oBigMac.localPrice,
                                    usdPrice: oBigMac.usdPrice,
                                    krwPrice: oBigMac.krwPrice,
                                    indexPercent: oBigMac.indexPercent
                                });
                            }
                        });

                        // JSONModel을 생성하여 가공한 차트 데이터를 담음
                        var oModel = new JSONModel({rates: aChartData});
                        // 뷰(View)에 "ratesModel" 이라는 이름으로 모델을 세팅 (XML View의 데이터 바인딩과 연결됨)
                        this.getView().setModel(oModel, "ratesModel");
                        //console.log(oModel);

                        var oVizFrame = this.getView().byId("idVizFrame");
                        oVizFrame.setVizProperties
                        ({
                            title: 
                            {
                                visible: true,
                                text: "실시간 환율과 빅맥 PPP 비교"
                            },
                            plotArea: 
                            {
                                dataLabel: { visible: true }
                            },
                            valueAxis:
                            {
                                title:
                                {
                                    visible: true,
                                    text: "실시간 환율 (통화 단위 / USD)"
                                }
                            },
                            valueAxis2:
                            {
                                scale:
                                {
                                    fixedRange: true,
                                    minValue: 0,
                                    maxValue: 7
                                },
                                title:
                                {
                                    visible: true,
                                    text: "빅맥 USD 가격 비율 (미국 = 1.0)"
                                }
                            },
                            legend:
                            {
                                visible: true
                            }
                        });
                    } 
                        
                    else 
                    {
                    MessageToast.show("API 데이터를 가져오는데 실패했습니다.");
                    }
                }.bind(this)) // 바깥쪽 컨트롤러의 `this` 컨텍스트를 유지하기 위해 bind 사용
                .catch(function (error) 
                {
                    console.error("Exchange Rate API Error:", error);
                    MessageToast.show("환율 API 호출 중 에러가 발생했습니다.");
                });
                
               
        },


         onShow(oEvent)
        {
            this._sCode = oEvent.getParameter("arguments").code

              this._oFoodModel.dataLoaded().then(() => 
                {
            this.setCountry(this._sCode);
                });

        },

        booking1()
        {
    
            //스위치로 code받아오기
            switch(this._sCode)
            {   



                case "JP": //1. 일본
                var sky_japan = "https://www.skyscanner.co.kr/transport/flights/icn/nrt/" + sDate + "/";
                URLHelper.redirect(sky_japan, true); // true를 주면 새창에서 열리고 false를 주면 기존창에서 열림 
                break;
            
                case "KR": // 2. 한국
                var sky_korea = "https://www.skyscanner.co.kr/transport/flights/icn/CJU/" + sDate + "/";
                URLHelper.redirect(sky_korea, true); // true를 주면 새창에서 열리고 false를 주면 기존창에서 열림
                break;
                case "CN": // 3. 중국
                 var sky_china = "https://www.skyscanner.co.kr/transport/flights/icn/PVG/" + sDate + "/";
                URLHelper.redirect(sky_china, true); // true를 주면 새창에서 열리고 false를 주면 기존창에서 열림
                break;
                case "FR": // 4.프랑스 
                var sky_france = "https://www.skyscanner.co.kr/transport/flights/icn/CDG/" + sDate + "/";
                URLHelper.redirect(sky_france, true); // true를 주면 새창에서 열리고 false를 주면 기존창에서 열림
                break;
                case "CH": // 5. 스위스 
                var sky_switz = "https://www.skyscanner.co.kr/transport/flights/icn/ZRH/" + sDate + "/";
                URLHelper.redirect(sky_switz, true); // true를 주면 새창에서 열리고 false를 주면 기존창에서 열림
                break;
                case "US": // 6. 미국 
                var sky_usa = "https://www.skyscanner.co.kr/transport/flights/icn/JFK/" + sDate + "/";
                URLHelper.redirect(sky_usa, true); // true를 주면 새창에서 열리고 false를 주면 기존창에서 열림
                break;
            }

        },
        booking2()
        {

            // 스위치로 각 국가들의 code 받기 
           switch(this._sCode)
           {
            case "JP":  // 1. 일본
                var air_japan = "https://www.airbnb.co.kr/s/Tokyo--Japan/homes"
                URLHelper.redirect(air_japan, true);
                break;
            
            case "KR": //2. 한국
                var air_korea = "https://www.airbnb.co.kr/s/Jeju--Korea/homes"
                URLHelper.redirect(air_korea, true);
                break;
            
            case "CN": //3. 중국
                var air_china = "https://www.airbnb.co.kr/s/Shanghai--China/homes"
                URLHelper.redirect(air_china, true);
                break;

            
            case "FR": // 4. 프랑스
                var air_france = "https://www.airbnb.co.kr/s/Paris--France/homes"
                URLHelper.redirect(air_france, true);
                break;
            
            case "CH": //5. 스위스
                var air_switz = "https://www.airbnb.co.kr/s/Zurich--Switzerland/homes"
                URLHelper.redirect(air_switz, true);
                break;
            case "US": // 6. 미국
                var air_usa = "https://www.airbnb.co.kr/s/NewYork--USA/homes"
                URLHelper.redirect(air_usa, true);
                break;


           }
                      

        },
         setCountry(sCode) {
            var sKey = (sCode || "").toUpperCase();
            var aCountries = this._oFoodModel.getProperty("/countries") || [];

            // 배열에서 code가 일치하는 나라 찾기
            var oCountry = aCountries.find((o) => o.code === sKey);

            // 없는 코드면 빈 배열
            this._oFoodModel.setProperty("/foods", oCountry ? oCountry.food : []);
            // console.log("셋프로퍼티 추가 됐는지 확인!");
            //  console.log(this._oFoodModel.getData());
        },
        Tomap()
        {
            const orouter = this.getOwnerComponent().getRouter();
            orouter.navTo("RouteSampleView");
        }
      
    });
});


//미국,중국,일본,한국,스위스,프랑스