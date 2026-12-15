# Barbershop demo: Blackstone Barber Co.

A one-page portfolio concept by Rivalto Media, sized to the **$199 Essential** package. The business is fictional.
Plain HTML, CSS and JavaScript. There's nothing to install: open `index.html` in a browser. It works on any static host. This demo is published on Cloudflare.

The visual system (vintage Americana barbershop meets editorial magazine) is documented in `DESIGN.md`.

## What it does

- A sticky shop-sign header with a centered wordmark. On phones it becomes a Menu button with a drop-down list, which closes on Escape, on a link tap or on a tap outside.
- In-page links glide to each section and leave room for the header. They jump instantly for visitors who've turned on reduced motion.
- Live "open now" and today's hours, worked out in Denver time, in the burgundy hours band and on the hours sign.
- The price board, magazine-style About spread, numbered gallery, booking ticket, and the hours and location section.
- The booking button never pretends to book. With no booking link set, it explains that online booking isn't connected and offers the phone number.

## Rebrand it for a real shop

1. **Open `settings.js`.** It holds the name, wordmark, city, phone, email, address, map link, booking link, hours and colors. Save it and refresh.
2. **Connect booking.** Paste the shop's Booksy, Square Appointments or other booking page into `bookingUrl`. Every booking button then opens it, and the "preview" panel disappears.
3. **Set the map link.** Put the shop's real Google Maps link into `directionsUrl`.
4. **Edit the wording** of services, prices and the About text directly in `index.html`.
5. **Swap the photos** in `images/`. Keep the same file names, or update them in `index.html`.

## Before a real client goes live

- [ ] Set `demo: false` in `settings.js`. This hides the fictional-business notices.
- [ ] Delete `<meta name="robots" content="noindex, nofollow">` from `index.html`.
- [ ] Find and replace the sample name, phone, email and address in `index.html` too, because link previews and search engines read it before `settings.js` runs.
- [ ] Change the `og:url` and `og:image` lines to the client's web address. They currently point to `blackstone.rivaltomedia.com`. Replace `images/share.jpg` too.
- [ ] Replace the stock photos with the shop's own if possible. Real photos of the actual barbers build more trust.
- [ ] Have the client confirm every price, duration, hour and promise, such as walk-ins, "the coffee" and kids' ages.


## Put it online (Cloudflare)

This demo is published by Cloudflare from its GitHub repository, at **https://blackstone.rivaltomedia.com/**. The repository can be private: Cloudflare reads it directly.

- `wrangler.jsonc` holds the Cloudflare settings. The Worker is named `blackstone-demo`, and the name must match the project in the Cloudflare dashboard.
- `.assetsignore` keeps the README, notes and settings files from being published as web pages.

To set it up:
1. Upload everything inside this folder to the repository (Ctrl + A, then drag in), and commit.
2. In Cloudflare, go to **Workers & Pages > Create application > Import a repository**. Pick the repository, name the project `blackstone-demo`, leave the build command empty, and keep the deploy command as `npx wrangler deploy`.
3. When the deploy finishes, open the Worker, go to **Settings > Domains & Routes > Add > Custom domain**, and enter `blackstone.rivaltomedia.com`.

After that, every commit to the repository updates the live demo.
