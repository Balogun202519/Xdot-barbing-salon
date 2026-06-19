# Kingscut Barbing Saloon — HTML/CSS/JS E-commerce Site

A static, no-build, no-backend barbershop website with a working shopping cart and checkout flow, plus a service-booking flow — built in plain HTML, CSS and JavaScript.

## Run it

No installation needed. Either:

1. **Double-click `index.html`** to open it directly in a browser, or
2. **Serve it locally** (recommended, avoids any browser file:// quirks):
   ```
   cd barbing-ecommerce
   python3 -m http.server 8080
   ```
   then visit `http://localhost:8080`.

## What's inside

```
barbing-ecommerce/
├── index.html        Page structure — shop, services, barbers, booking, cart drawer, checkout modal
├── css/style.css      All styling (design tokens at the top of the file)
└── js/
    ├── data.js        Product catalog, services, and barbers — edit this to change what's for sale
    ├── cart.js         Cart state, persistence (localStorage), and rendering
    └── main.js         Page wiring: nav, shop grid, booking form, checkout flow
```

## Features

- **Shop** — product grid with category filters, "Add to cart" with stock-aware quantities.
- **Cart drawer** — slide-in panel, quantity +/-, remove items, running total. Cart persists across page reloads via `localStorage`.
- **Checkout** — order summary + delivery form, generates a mock order ID and clears the cart. **This is a demo checkout**: no payment is actually processed and no data is sent anywhere. See "Going live" below before using this for real orders.
- **Booking** — separate flow for booking a haircut appointment (service, barber, date, time), independent of the shop cart.
- Fully responsive down to mobile (sub-520px gets a single-column shop grid and full-width cart drawer).

## Customizing

- **Products, services, barbers** — all defined as plain arrays at the top of `js/data.js`. Add, remove, or edit entries there; the page re-renders from this data automatically.
- **Colors / fonts** — CSS custom properties (`--bg`, `--red`, `--gold`, etc.) are declared at the top of `css/style.css`.
- **Product images** — currently uses CSS gradient "swatches" (`swatch` field in `data.js`) instead of photos so the site has zero external image dependencies. To use real photos, add an `image: "products/pomade.jpg"` field per product and swap `style="background:${p.swatch}"` for an `<img>` tag in `js/main.js`.

## Going live

This site has no backend, so two things are simulated rather than real:

1. **Checkout/payment** — wire the checkout form to a real payment processor (e.g. Paystack, Flutterwave, Stripe) and a server endpoint to actually charge cards and record orders.
2. **Booking persistence** — bookings currently just show a confirmation message and aren't saved anywhere. Point the booking form at a backend (see the Node/Express version if you'd like one) or a form service (e.g. Formspree) to actually receive booking requests.
