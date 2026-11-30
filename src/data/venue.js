// Single source of truth for venue facts shown across the site.
// Hours are minutes after midnight, America/Los_Angeles. close 1440 = midnight.

export const TIME_ZONE = 'America/Los_Angeles';

export const VENUE = {
  name: 'The Roxy Encinitas',
  address1: '517 S Coast Hwy 101',
  address2: 'Encinitas, CA 92024',
  phone: '760.230.2899',
  phoneHref: 'tel:+17602302899',
  email: 'info@roxyencinitas.com',
  booking: 'booking@roxyencinitas.com',
};

export const LINKS = {
  reserve: 'https://www.opentable.com/restref/client/?rid=393748&lang=en-US',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=The+Roxy+Encinitas%2C+517+S+Coast+Hwy+101%2C+Encinitas%2C+CA+92024',
  map:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1672.2023423089427!2d-117.29443066941882!3d33.04581115499584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dc0c42515d331d%3A0xaccec1e35e94b68d!2sThe+Roxy+Encinitas!5e0!3m2!1sen!2sus!4v1561927336268!5m2!1sen!2sus',
  giftCards: 'https://egift.technology/Main.aspx?key=theroxy',
  shop: 'https://www.toasttab.com/the-roxy-encinitas-517-s-coast-hwy-101',
  restaurantGuru: 'https://restaurantguru.com/The-Roxy-Encinitas-San-Diego',
  denver: 'http://broadwayroxy.com',
};

const t = (h, m = 0) => h * 60 + m;

// Index 0 = Sunday.
export const HOURS = [
  { day: 'Sunday', open: t(10), close: t(22) },
  { day: 'Monday', closed: true },
  { day: 'Tuesday', open: t(11, 30), close: t(22) },
  { day: 'Wednesday', open: t(11, 30), close: t(22) },
  { day: 'Thursday', open: t(11, 30), close: t(23) },
  { day: 'Friday', open: t(11, 30), close: t(24) },
  { day: 'Saturday', open: t(11), close: t(24) },
];

export const SERVICE_HOURS = [
  { label: 'Happy hour', value: '3–6 PM, Tue–Sun' },
  { label: 'Lunch', value: 'Tue–Sat 11:30–3 · Sun 10–3' },
  { label: 'Brunch', value: 'Sat 11–3 · Sun 10–3' },
];
