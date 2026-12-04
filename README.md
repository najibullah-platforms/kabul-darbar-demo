# Kabul Darbar – Digital Menu Demo

A static, mobile-first restaurant menu demonstration built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the ZIP.
2. Open the `kabul-darbar-demo` folder in VS Code.
3. Open `index.html` in your browser, or use the VS Code Live Server extension.

## Before showing the owner
- Open `config.js`.
- Replace `WHATSAPP_NUMBER_HERE` with the owner's WhatsApp number in international format, digits only. Example format for Pakistan: `923001234567`.
- Verify every menu spelling, price, currency, serving size and availability with the owner.
- Replace the decorative CSS food illustrations with genuine restaurant food photographs only after the owner supplies them.
- Confirm the exact address, opening hours and ordering/delivery arrangements.

## Menu notes
Menu names and prices were transcribed from the supplied menu image. A few words and the small superscript marks beside some barbecue items are unclear. They are marked in the interface/code for owner confirmation. The website does not claim a dish serves a particular number of people: customers can state the number of people in the order enquiry.

## Deploy to Netlify
1. Create a GitHub repository and upload the contents of this folder (not the ZIP itself).
2. In Netlify, choose **Add new site → Import an existing project**.
3. Connect GitHub and select the repository.
4. Build command: leave blank. Publish directory: `.` (the repository root).
5. Deploy. Netlify will provide a public `netlify.app` URL.
6. Test the website and WhatsApp flow on a phone.

## QR code
The project loads a small QRCode.js library from a CDN. After deployment, open the Netlify URL and use any trusted QR-code generator to create a QR code whose destination is the exact deployed URL. Download as SVG or PNG, test it on multiple phones, then print it. The QR code should point to the public website URL, not a local `localhost` address.

## Important demo limitations
- This is a demonstration, not a confirmed live ordering system. WhatsApp opens a pre-filled enquiry; the restaurant must confirm availability, final prices and the order.
- No backend, database, online payment, order dashboard or reservation system is included.
- Prices shown are provisional pending owner confirmation.
- External Google Fonts and the QRCode.js CDN need an internet connection.
