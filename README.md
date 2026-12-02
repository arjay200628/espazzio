# Espazzio Café

A responsive student redesign for Espazzio, a neighborhood café featured in the supplied San Fernando, Pampanga references. The references show coffee, all-day breakfast, indoor seating, and a brand centered on quiet study breaks and meeting friends. The reference for this submission is the café's [Facebook page](https://www.facebook.com/p/Espazzio-61576575276889/). A separate official website, opening hours, and a street address could not be verified, so the visit page points to Espazzio's Facebook page for current information.

## Why redesign the online experience?

The supplied posts introduced the café through individual photos and announcements. A visitor trying to plan a visit would need to look through separate posts for drinks, food, events, and directions. This redesign puts those tasks in a responsive site with an informative homepage and persistent navigation. The menu supports search, filtering, and price comparisons. The cart and reservation screens demonstrate how ordering and booking could work. The sage, warm cream, ivory, coffee brown, and charcoal palette comes from the supplied references.

## Run locally on Windows or macOS

Install Git and Node.js 22 or newer with npm. If you just installed Node.js, reopen your terminal. If you use the VS Code terminal on Windows, fully close and reopen VS Code so it picks up your updated PATH. [Node.js downloads](https://nodejs.org/en/download)

### Windows PowerShell

Check that Git, Node.js, and npm are available, then clone and start the project.

```powershell
git --version
node --version
npm.cmd --version

git clone https://github.com/arjay200628/espazzio.git
cd espazzio
npm.cmd ci
npm.cmd start
```

If you already cloned the project, open a terminal in the folder containing `package.json` and run the last two commands.

If PowerShell says `npm` or `npm.cmd` is not recognized, reopen VS Code or PowerShell first. If Node.js is installed in the default Windows location, you can add it to your current session and retry.

```powershell
$env:Path += ';C:\Program Files\nodejs'
npm.cmd --version
```

If `C:\Program Files\nodejs\npm.cmd` is missing, install Node.js or use the directory where you installed it. Use `npm.cmd` in PowerShell if its execution policy blocks `npm.ps1`.

### macOS Terminal

```sh
git --version
node --version
npm --version

git clone https://github.com/arjay200628/espazzio.git
cd espazzio
npm ci
npm start
```

If you already cloned the project, run `npm ci` and `npm start` from the folder containing `package.json`.

### Open the site

When the terminal prints the preview URL, open [http://localhost:3000](http://localhost:3000) in your browser. Keep the terminal open while using the preview. Press **Ctrl+C** to stop it. If port 3000 is already in use, open the existing preview or stop the process using that port before restarting.

### Build for production

Run `npm.cmd run build` in Windows PowerShell or `npm run build` on macOS. Webpack writes the production files to `dist/`. If you deploy that folder to a static host, configure it to serve `index.html` for SPA routes.

## Routes

| Route | Screen |
| --- | --- |
| `/` | Homepage with the Espazzio story, signature drinks, breakfast, interactive menu preview, a sample seasonal special, sample team and guest notes, gallery, FAQ, and visit information |
| `/menu` | Digital catalog with 11 categories, text search, price sorting, and product details |
| `/gallery` | Photo journal with a keyboard-dismissible preview and image navigation |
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
