import { Translation } from "../translations";

const baseNo: Translation = {
  langLabel: "Norsk",
  dir: "ltr",
  nav: {
    home: "Heim",
    services: "Tenester",
    tourist: "Turist",
    prices: "Takstar",
    gallery: "Galleri",
    contact: "Kontakt",
  },
  hero: {
    title: "Taxi på Voss – døgnet rundt",
    subtitle:
      "Du køyrer trygt, med oss frå Voss. På vegen for deg, 24 timar i døgnet, 365 dagar i året.",
    callNow: "Ring no",
    bookNow: "Bestill taxi",
    phoneLabel: "Bestilling",
  },
  badges: [
    "Lokal taxisentral på Voss",
    "Erfarne sjåførar",
    "Moderne og trygge bilar",
  ],
  stats: [
    { label: "Drift", value: "24/7" },
    { label: "Sentral", value: "Voss" },
    { label: "År i drift", value: "30+" },
  ],
  services: {
    title: "Tenester",
    intro:
      "Frå korte turar i sentrum til lange turar over fjellet – vi finn løysinga som passar deg.",
    items: [
      {
        title: "Vanleg taxi",
        text: "Trygg transport til og frå Voss sentrum, bustader, hotell og togstasjon.",
      },
      {
        title: "Flyplasstransport",
        text: "Fast og føreseieleg transport til og frå Bergen lufthamn Flesland og andre flyplassar.",
      },
      {
        title: "Ski- og vintertransport",
        text: "Direkte transport til Voss Resort, Myrkdalen og andre skidestinasjonar.",
      },
      {
        title: "Turist- og sightseeing",
        text: "Skreddarsydde turar til fjordar, fjell og attraksjonar i regionen.",
      },
      {
        title: "Maxitaxi & grupper",
        text: "Transport for grupper, lag og bedrifter – på bestilling.",
      },
      {
        title: "Rullestoltransport",
        text: "Tilrettelagde bilar for rullestolbrukarar og personar med særskilde behov.",
      },
    ],
  },
  tourist: {
    title: "For turistar",
    intro:
      "Voss er eit perfekt utgangspunkt for fjordar, fjell og ski. Vi hjelper deg trygt dit du skal.",
    routesTitle: "Populære turar",
    routes: [
      "Voss → Gudvangen (Nærøyfjord)",
      "Voss → Flåm (Flåmsbana og fjordcruise)",
      "Voss → Bergen lufthamn Flesland",
      "Voss → Myrkdalen skisenter",
    ],
  },
  prices: {
    title: "Takstar og prisar",
    text:
      "Vi køyrer etter offentlege taxi-takstar. Pris vil variere etter distanse, tid på døgnet og eventuelle tillegg (til dømes større bil eller spesialtransport).",
    button: "Sjå takstar / taxikalkulator",
  },
  gallery: {
    title: "Bilete frå vegen",
    text: "Eit lite innblikk i kvardagen vår – bilar, vinterføre, sommarturar og tilrettelagde transportar.",
  },
  contact: {
    title: "Kontakt oss",
    text:
      "Ring oss når som helst for bestilling eller prisoverslag. Du kan òg sende e-post for førespurnader om turar, fastavtalar og tilbod.",
    phone: "Telefon",
    email: "E-post",
    address: "Adresse",
    org: "Organisasjon",
  },
  footer: {
    rights: "© Voss Taxi – alle rettar reserverte.",
  },
};

export default baseNo;
