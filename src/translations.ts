// src/translations.ts

// Språkkoder vi støtter
export type Lang = "no" | "en" | "de" | "es" | "ar" | "zh" | "ja";

// Runtime-"dummy" så import { Lang } fungerer uten feil i nettleseren
export const Lang = null as any;

// Struktur for én oversettelse
export type Translation = {
  langLabel: string;
  dir: "ltr" | "rtl";
  nav: {
    home: string;
    services: string;
    tourist: string;
    prices: string;
    gallery: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    callNow: string;
    bookNow: string;
    phoneLabel: string;
  };
  badges: string[];
  stats: { label: string; value: string }[];
  services: {
    title: string;
    intro: string;
    items: { title: string; text: string }[];
  };
  tourist: {
    title: string;
    intro: string;
    routesTitle: string;
    routes: string[];
  };
  prices: {
    title: string;
    text: string;
    button: string;
  };
  gallery: {
    title: string;
    text: string;
  };
  contact: {
    title: string;
    text: string;
    phone: string;
    email: string;
    address: string;
    org: string;
  };
  footer: {
    rights: string;
  };
};

// Runtime-"dummy" så import { Translation } fungerer uten feil i nettleseren
export const Translation = null as any;
