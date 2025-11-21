import { Translation } from "../translations";

type PartialTranslation = Partial<Translation>;

const en: PartialTranslation = {
  langLabel: "English",
  dir: "ltr",
  nav: {
    home: "Home",
    services: "Services",
    tourist: "Tourist",
    prices: "Prices",
    gallery: "Gallery",
    contact: "Contact",
  },
  hero: {
    title: "Taxi in Voss – 24/7 all year",
    subtitle:
      "Safe and reliable taxi based in Voss. We drive you day and night, all year round.",
    callNow: "Call now",
    bookNow: "Book a taxi",
    phoneLabel: "Booking",
  },
  badges: [
    "Local taxi company in Voss",
    "Experienced and professional drivers",
    "Modern, eco-friendly vehicles",
  ],
  stats: [
    { label: "Service", value: "24/7" },
    { label: "Base", value: "Voss" },
    { label: "Years", value: "30+" },
  ],
  services: {
    title: "Services",
    intro:
      "From short trips in the centre to long-distance transfers – we help you get where you need to go.",
    items: [
      {
        title: "Standard taxi",
        text: "Transport to and from Voss centre, hotels, train station and private addresses.",
      },
      {
        title: "Airport transfers",
        text: "Reliable transfers to and from Bergen Airport Flesland and other airports.",
      },
      {
        title: "Ski & winter transfers",
        text: "Direct transport to Voss Resort, Myrkdalen and other ski destinations.",
      },
      {
        title: "Tourist & sightseeing",
        text: "Tailor-made tours to fjords, mountains and local attractions.",
      },
      {
        title: "Minibus & groups",
        text: "Transport for groups, companies and events on request.",
      },
      {
        title: "Wheelchair transport",
        text: "Vehicles adapted for wheelchair users and passengers with special needs.",
      },
    ],
  },
  tourist: {
    title: "Tourist information",
    intro:
      "Voss is a perfect base for exploring fjords, mountains and ski areas. We help you get there safely.",
    routesTitle: "Popular routes",
    routes: [
      "Voss → Gudvangen (Nærøyfjord)",
      "Voss → Flåm (Flåm Railway & fjord cruise)",
      "Voss → Bergen Airport Flesland",
      "Voss → Myrkdalen ski resort",
    ],
  },
  prices: {
    title: "Prices & fares",
    text:
      "We drive according to official Norwegian taxi fares. The final price depends on distance, time of day and any extras (larger vehicle, special transport etc.).",
    button: "View fares / taxi calculator",
  },
  gallery: {
    title: "On the road",
    text:
      "A glimpse of our everyday work – cars, winter conditions, summer tours and adapted transport.",
  },
  contact: {
    title: "Contact",
    text:
      "Call us anytime for bookings or price estimates. You can also send us an email for tour requests, agreements and offers.",
    phone: "Phone",
    email: "E-mail",
    address: "Address",
    org: "Organisation",
  },
  footer: {
    rights: "© Voss Taxi – all rights reserved.",
  },
};

export default en;
