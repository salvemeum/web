import type { Translation } from "../translations";

const de: Translation = {
  langLabel: "Deutsch",
  dir: "ltr",
  nav: {
    home: "Startseite",
    services: "Leistungen",
    tourist: "Tourismus",
    prices: "Preise",
    gallery: "Galerie",
    contact: "Kontakt",
  },
  hero: {
    title: "Taxi in Voss – rund um die Uhr",
    subtitle:
      "Sicheres Taxiunternehmen in Voss. Wir fahren Sie Tag und Nacht, das ganze Jahr über.",
    callNow: "Jetzt anrufen",
    bookNow: "Taxi buchen",
    phoneLabel: "Bestellung",
  },
  badges: [
    "Lokales Taxiunternehmen in Voss",
    "Kompetente und erfahrene Fahrer",
    "Moderne, umweltfreundliche Fahrzeuge",
  ],
  stats: [
    { label: "Service", value: "24/7" },
    { label: "Standort", value: "Voss" },
    { label: "Jahre", value: "30+" },
  ],
  services: {
    title: "Leistungen",
    intro:
      "Ob kurze Fahrt im Zentrum oder längere Strecke über die Berge – wir finden die passende Lösung.",
    items: [
      {
        title: "Normales Taxi",
        text: "Fahrten von und nach Voss Zentrum, Hotels, Bahnhof und Adressen.",
      },
      {
        title: "Flughafentransfer",
        text: "Zuverlässige Fahrten zum und vom Flughafen Bergen Flesland.",
      },
      {
        title: "Ski- & Wintertransfer",
        text: "Direkte Fahrten nach Voss Resort, Myrkdalen und weiteren Skigebieten.",
      },
      {
        title: "Touren & Sightseeing",
        text: "Individuelle Touren zu Fjorden, Bergen und Sehenswürdigkeiten.",
      },
      {
        title: "Gruppen & Minibus",
        text: "Transport für Gruppen, Firmen und Veranstaltungen.",
      },
      {
        title: "Rollstuhltransport",
        text: "Fahrzeuge für Rollstuhlfahrer und Personen mit besonderen Bedürfnissen.",
      },
    ],
  },
  tourist: {
    title: "Für Touristen",
    intro:
      "Voss ist ein idealer Ausgangspunkt für Fjorde, Berge und Skigebiete. Wir bringen Sie sicher ans Ziel.",
    routesTitle: "Beliebte Routen",
    routes: [
      "Voss → Gudvangen (Nærøyfjord)",
      "Voss → Flåm (Flåmbahn & Fjordfahrt)",
      "Voss → Flughafen Bergen Flesland",
      "Voss → Myrkdalen Skigebiet",
    ],
  },
  prices: {
    title: "Preise & Tarife",
    text:
      "Wir fahren nach offiziellen norwegischen Taxitarifen. Der Endpreis hängt von Distanz, Tageszeit und eventuellen Zuschlägen ab.",
    button: "Tarife / Taxirechner ansehen",
  },
  gallery: {
    title: "Unterwegs",
    text:
      "Ein Einblick in unseren Alltag – Fahrzeuge, Winterbedingungen, Sommertouren und barrierefreier Transport.",
  },
  contact: {
    title: "Kontakt",
    text:
      "Rufen Sie uns jederzeit für Bestellungen oder Preisabschätzungen an. Für Touranfragen und Angebote können Sie uns eine E-Mail senden.",
    phone: "Telefon",
    email: "E-Mail",
    address: "Adresse",
    org: "Organisation",
  },
  footer: {
    rights: "© Voss Taxi – alle Rechte vorbehalten.",
  },
};

export default de;
