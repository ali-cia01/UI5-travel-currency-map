# UI5-travel-currency-map

세계 지도에서 국가를 선택하면 환율, 빅맥 가격, 대표 음식, 여행 예약 링크를 한 화면에서 보여주는 SAPUI5 미니 프로젝트입니다.

## 주요 기능

- **세계 지도**: `sap.ui.vbm.AnalyticMap`에 국가별 통화를 색으로 구분해 표시하고, 국가를 클릭하면 상세 화면으로 이동합니다.
- **환율과 물가 비교**: 실시간 환율(USD 기준)과 빅맥 USD 가격 비율을 차트와 표로 보여줍니다.
- **대표 음식**: 선택한 국가의 대표 음식 2가지를 사진, 설명과 함께 보여줍니다.
- **예약 링크**: 인천 출발 항공권(Skyscanner, 오늘 날짜 기준)과 숙소(Airbnb) 검색 페이지를 새 창으로 엽니다.

지원 국가: 미국(USD), 중국(CNY), 일본(JPY), 한국(KRW), 스위스(CHF), 프랑스(EUR)

## 파일 구성

| 파일 | 설명 |
| --- | --- |
| `SampleView.view.xml` | 세계 지도 화면 |
| `SampleView.controller.js` | 지도 데이터 로드, 통화별 색상, 국가 클릭 처리 |
| `SecondView.view.xml` | 상세 화면 (차트, 표, 음식, 예약) |
| `SecondView.controller.js` | 환율 API 호출, 음식 데이터 필터링, 예약 링크 |
| `country.json` | 지도에 표시할 국가, 국가 코드, 통화 |
| `chn.json` | 국가별 대표 음식 데이터 (6개국 전체) |
| `LO.json` | 국가 영역을 단순화한 GeoJSON (현재 코드에서는 사용하지 않음) |

## 실행 준비

이 저장소에는 화면과 데이터 파일만 있습니다. `manifest.json`, `Component.js`, `index.html`은 포함되어 있지 않으므로 기존 SAPUI5 프로젝트에 넣어 사용해야 합니다.

1. 파일을 프로젝트의 `webapp` 아래에 배치합니다.
   - `*.view.xml` → `webapp/view/`
   - `*.controller.js` → `webapp/controller/`
   - `country.json`, `chn.json` → `webapp/json/`
2. 네임스페이스 `code2.cl2.code2.cl2.b11teamproject1`을 프로젝트에 맞게 변경합니다.
3. `manifest.json`에 다음 라우트를 등록합니다.
   - `RouteSampleView`: 지도 화면
   - `RouteSecondView`: 상세 화면, 패턴에 `{code}` 파라미터 필요
4. [ExchangeRate-API](https://www.exchangerate-api.com/)에서 키를 발급받아 `SecondView.controller.js`의 `sApiKey`에 입력합니다. **실제 키는 커밋하지 마세요.**

> 데이터 경로가 `/json/country.json`과 `/Json/chn.json`으로 대소문자가 다릅니다. 대소문자를 구분하는 서버에서는 한쪽으로 통일해야 합니다.

## 사용 기술

- SAPUI5 (`sap.m`, `sap.ui.vbm`, `sap.viz`, `sap.ui.table`)
- ExchangeRate-API

## 참고

- 빅맥 가격은 코드에 고정된 값입니다. 출처: [LiveBigMac - Big Mac Index 2026](https://www.livebigmac.com/big-mac-index-2026)
- 음식 사진, 아이콘, 로고는 외부 사이트의 이미지를 링크로 불러오며, 저작권은 각 소유자에게 있습니다.
