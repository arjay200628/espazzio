# Espazzio Café

A responsive student redesign for Espazzio, a neighborhood café featured in the supplied San Fernando, Pampanga references. The references show coffee, all-day breakfast, indoor seating, and a brand centered on quiet study breaks and meeting friends. The reference for this submission is the café's [Facebook page](https://www.facebook.com/p/Espazzio-61576575276889/). A separate official website, opening hours, and a street address could not be verified, so the visit page points to Espazzio's Facebook page for current information.

## Why redesign the online experience?

The supplied posts introduced the café through individual photos and announcements. A visitor trying to plan a visit would need to look through separate posts for drinks, food, events, and directions. This redesign puts those tasks in a responsive site with an informative homepage and persistent navigation. The menu supports search, filtering, and price comparisons. The cart and reservation screens demonstrate how ordering and booking could work. The sage, warm cream, ivory, coffee brown, and charcoal palette comes from the supplied references.

## Run locally on Windows or macOS

Install Node.js 22 or newer with npm from [Node.js](https://nodejs.org/en/download) and install Git. The project was developed with Node.js 24. Run these commands in PowerShell, Command Prompt, or macOS Terminal.

```sh
git clone https://github.com/arjay200628/espazzio.git
cd espazzio
npm ci
npm start
```

Open http://localhost:3000. On Windows, use `npm.cmd ci` and `npm.cmd start` if PowerShell blocks npm scripts. On either platform, stop the preview with Ctrl+C. Run `npm run build` to create the production bundle in `dist/`. When hosting the bundle, configure the static host to serve `index.html` for SPA routes. The included preview server already does this for local development and serves only the built files.

## Routes

| Route | Screen |
| --- | --- |
| `/` | Homepage with signature drinks, breakfast, café experiences, interactive menu preview, promotions, sample team and guest notes, gallery, FAQ, and visit information |
| `/menu` | Digital catalog with 11 categories, text search, price sorting, and product details |
| `/about` | Café background and sample team roles |
| `/experience` | Six café experiences illustrated with alternating photos and text |
| `/gallery` | Photo journal with a keyboard-dismissible preview and image navigation |
| `/events` | Six sample events and promotions |
| `/reservation` | Validated booking form, review dialog, and simulated confirmation in Philippine time |
| `/contact` | Location overview and the café Facebook reference |
| `/cart` | Editable order, item quantities, subtotal, total, and simulated checkout |

## Features to demonstrate

1. Open **Our Menu**, search for Spanish Latte, sort by price, and switch categories. Try a search with no matches to see the empty state.
2. Open a drink, choose a size and temperature, add a note, and add it to your order. Try the Butter Croissant to see a sold-out item.
3. Open the shopping bag, adjust quantities, preview the order, and simulate checkout. Reload the page to see that the cart persists on this device.
4. Open **Reserve a Table**. Try a past date or time, then enter valid sample details and confirm the demo request.
5. On a narrow screen, open the mobile navigation, visit the gallery, and advance through images. On the homepage, expand a FAQ and try the back-to-top button.

## Implementation

React 19 uses `React.createElement()` and hooks. Bootstrap classes, Bootswatch Lux, and custom CSS style the manually built interface. The History API handles internal navigation, including browser Back and Forward. Native dialogs provide keyboard focus containment and Escape dismissal. Webpack bundles the JavaScript and CSS, and the reservation screen loads as a separate chunk. The project is organized by responsibility:

- `public/` holds the HTML template, café photos, and local fonts.
- `src/index.js` starts React and imports the site styles. `src/App.js` manages navigation, shared dialogs, and cart state.
- `src/pages/` contains one file per route, plus `NotFound.js` for unknown URLs.
- `src/components/` contains the reusable menu, gallery, dialog, and other UI components.
- `src/data/` contains illustrative content, image metadata, and product records.
- `src/styles/` contains global, component, and responsive CSS.

Products, prices, availability, promotions, staff profiles, and guest notes are examples. The cart is stored in browser `localStorage` under `espazzio-cart-v1`. Reservation details stay in React state and reset on page navigation or reload. The site has no payment flow, database, order submission, or live bookings.

## References

- [Espazzio on Facebook](https://www.facebook.com/p/Espazzio-61576575276889/)
- Illustrative photography from [Unsplash](https://unsplash.com/license). Original photo IDs and descriptions appear in `src/data/gallery.js`.
- [Project brief PDF](Espazzio-Project-Brief.pdf)
