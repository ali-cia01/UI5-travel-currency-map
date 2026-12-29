# 🗺️ UI5 Travel Currency Map

![SAPUI5](https://img.shields.io/badge/SAPUI5-Freestyle-blue?style=flat-square&logo=sap)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![XML](https://img.shields.io/badge/XML-Views-orange?style=flat-square)
![JSON](https://img.shields.io/badge/JSON-Data-green?style=flat-square&logo=json)
![API](https://img.shields.io/badge/API-ExchangeRate--API-red?style=flat-square)

---

## 📌 Overview

A SAPUI5 mini project that helps travelers compare destinations. Pick a country on the world map to see exchange rates, Big Mac prices, signature dishes, and booking links on one page.

**Supported countries:** United States (USD), China (CNY), Japan (JPY), South Korea (KRW), Switzerland (CHF), France (EUR)

> The app's interface text is mostly in Korean.

---

## ✨ Features

- **World map:** Colors each country by currency using `sap.ui.vbm.AnalyticMap`. Clicking a country opens its detail page.
- **Exchange rate and price comparison:** Shows live exchange rates (against USD) and Big Mac price ratios in a chart and a table.
- **Signature menu:** Shows two well-known dishes for the selected country, with photos and descriptions.
- **Booking links:** Opens Skyscanner flights from Incheon for today's date and Airbnb stays in a new window.

---

## 📂 Project Structure

| File | Description |
| --- | --- |
| `SampleView.view.xml` | World map page |
| `SampleView.controller.js` | Loads map data, sets currency colors, and handles country clicks |
| `SecondView.view.xml` | Detail page with the chart, table, dishes, and booking links |
| `SecondView.controller.js` | Calls the exchange rate API, filters dishes, and opens booking links |
| `country.json` | Countries, country codes, and currencies shown on the map |
| `chn.json` | Signature dishes for all six countries |
| `LO.json` | Simplified country shapes in GeoJSON (not currently used) |

---

## ⚙️ Setup

This repository contains only the views, controllers, and data. It does not include `manifest.json`, `Component.js`, or `index.html`, so the files need to be added to an existing SAPUI5 project.

1. Place the files under `webapp`:
   - `*.view.xml` → `webapp/view/`
   - `*.controller.js` → `webapp/controller/`
   - `country.json`, `chn.json` → `webapp/json/`
2. Change the namespace `code2.cl2.code2.cl2.b11teamproject1` to match your project.
3. Register these routes in `manifest.json`:
   - `RouteSampleView`: map page
   - `RouteSecondView`: detail page, with a `{code}` parameter in its pattern
4. Get a key from [ExchangeRate-API](https://www.exchangerate-api.com/) and set it as `sApiKey` in `SecondView.controller.js`. **Do not commit your real key.**

> The data paths use different letter cases: `/json/country.json` and `/Json/chn.json`. Use the same case for both on case-sensitive servers.

---

## 🛠️ Tech Stack

- **Framework:** SAPUI5 (`sap.m`, `sap.ui.vbm`, `sap.viz`, `sap.ui.table`)
- **Languages:** JavaScript, XML
- **Data:** JSON, ExchangeRate-API

---

## 📚 Credits

- Big Mac prices are fixed values in the code. Source: [LiveBigMac - Big Mac Index 2026](https://www.livebigmac.com/big-mac-index-2026)
- Food photos, icons, and logos are linked from external sites and belong to their respective owners.
