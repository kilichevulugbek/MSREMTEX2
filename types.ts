
export type Language = 'en' | 'ru' | 'uz';

export interface Vehicle {
  id: number;
  name: string;
  description: string;
  image: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface TranslationSet {
  nav: { home: string; about: string; vehicles: string; services: string; contact: string };
  hero: { est: string; title: string; subtitle: string; gallery: string; quote: string };
  news: { cars: string; clients: string; hp: string; wins: string; flash: string; awards: string };
  about: { title: string; subtitle: string; story: Milestone[]; quote_title: string; quote_sub: string; btn: string };
  vehicles: { title_preview: string; title_full: string; subtitle: string; masterpieces: string; cert: string; premium: string; more: string };
  services: { title: string; subtitle: string; tiers: string; list: Service[] };
  contact: { title: string; subtitle: string; workshop: string; voice: string; hours: string; messenger: string; support: string; headquarters: string; appointment: string };
  footer: { tagline: string; nav: { home: string; about: string; garage: string; services: string; contact: string }; copy: string };
}
