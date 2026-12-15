/* Blackstone Barber Co. settings.
   Change these values to rebrand the site for a real barbershop. Save, refresh, and every section updates.
   Also replace the same name and phone in index.html, because link previews and search engines read it directly. */
window.SITE = {
  name: "Blackstone Barber Co.",
  wordmark: "Blackstone",          // large part of the logo
  tagline: "Barber Co.",           // small line under it, followed by the city
  short: "Blackstone",
  city: "Denver",
  neighborhood: "RiNo",
  region: "Colorado",
  timezone: "America/Denver",      // used for the "open now" line

  phone: "(555) 555-5555",
  tel: "+15555555555",
  email: "hello@blackstonebarber.example",
  address: ["1847 Coalyard Street", "Denver, CO 80205"],
  // Map link for the "Get directions" button. In demo mode it opens a map of Denver, not a business.
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=Denver%2C+Colorado",

  // Online booking. Paste the shop's Booksy, Square Appointments or other booking page here.
  // While empty, the booking buttons say online booking isn't connected and offer the phone number instead.
  bookingUrl: "",
  bookingName: "online booking",   // for example "Booksy" or "Square Appointments"

  // Opening hours, Sunday first. [open, close] in 24-hour time, or null when closed.
  hours: [null, [9, 19], [9, 19], [9, 19], [9, 19], [9, 19], [9, 17]],

  // Brand colors. Keep text pairs readable: cream on forest and burgundy, charcoal on parchment.
  colors: {
    parchment: "#F1E8D8",
    cream: "#FAF6ED",
    forest: "#24382D",
    burgundy: "#782D35",
    charcoal: "#222222"
  },

  // true shows the "fictional portfolio concept" notices. Set to false for a real client.
  demo: true,
  agency: "Rivalto Media"
};
