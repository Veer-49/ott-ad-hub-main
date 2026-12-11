export type Channel = {
  name: string;
  reach: string;
  genre: string;
  langs: string;
  initials: string;
  access: string;
};

export const channels: Channel[] = [
  {
    name: "JioHotstar",
    reach: "300M+ MAU",
    genre: "Sports · Movies · Originals",
    langs: "10 languages",
    initials: "JH",
    access: "Agency + programmatic",
  },
  {
    name: "Amazon Prime Video",
    reach: "22M+ subs",
    genre: "Movies · Series · Live",
    langs: "9 languages",
    initials: "PV",
    access: "Agency buying",
  },
  {
    name: "SonyLIV",
    reach: "70M+ MAU",
    genre: "Sports · Reality · Drama",
    langs: "7 languages",
    initials: "SL",
    access: "Agency buying",
  },
  {
    name: "ZEE5",
    reach: "100M+ MAU",
    genre: "Mass Entertainment",
    langs: "12 languages",
    initials: "Z5",
    access: "Agency + programmatic",
  },
  {
    name: "Netflix India",
    reach: "12M+ subs",
    genre: "Premium Originals",
    langs: "6 languages",
    initials: "NF",
    access: "Subject to confirmation",
  },
  {
    name: "YouTube",
    reach: "Video · Shorts · CTV",
    genre: "Digital Video Advertising",
    langs: "All Indian languages",
    initials: "YT",
    access: "Programmatic · Google Ads",
  },
  {
    name: "Amazon MX Player",
    reach: "180M+ MAU",
    genre: "AVOD · Youth",
    langs: "12 languages",
    initials: "MX",
    access: "Inventory on request",
  },
  {
    name: "Aha",
    reach: "20M+ MAU",
    genre: "Telugu · Tamil",
    langs: "2 languages",
    initials: "AH",
    access: "Agency buying",
  },
  {
    name: "Sun NXT",
    reach: "35M+ MAU",
    genre: "South Regional",
    langs: "5 languages",
    initials: "SN",
    access: "Agency buying",
  },
  {
    name: "Hoichoi",
    reach: "10M+ MAU",
    genre: "Bengali Originals",
    langs: "Bengali",
    initials: "HC",
    access: "Agency buying",
  },
  {
    name: "ManoramaMAX",
    reach: "8M+ MAU",
    genre: "Malayalam",
    langs: "Malayalam",
    initials: "MM",
    access: "Agency buying",
  },
  {
    name: "ETV Win",
    reach: "12M+ MAU",
    genre: "Telugu Serials",
    langs: "Telugu",
    initials: "EW",
    access: "Agency buying",
  },
  {
    name: "Chaupal",
    reach: "5M+ MAU",
    genre: "Punjabi · Haryanvi",
    langs: "3 languages",
    initials: "CH",
    access: "Agency buying",
  },
  {
    name: "Apple TV+",
    reach: "Premium HNI",
    genre: "Global Originals",
    langs: "English +",
    initials: "AT",
    access: "Subject to confirmation",
  },
  {
    name: "Lionsgate Play",
    reach: "6M+ MAU",
    genre: "Hollywood",
    langs: "4 languages",
    initials: "LP",
    access: "Agency buying",
  },
  {
    name: "Discovery+",
    reach: "25M+ MAU",
    genre: "Factual · Lifestyle",
    langs: "8 languages",
    initials: "D+",
    access: "Agency + programmatic",
  },
  {
    name: "FanCode",
    reach: "60M+ MAU",
    genre: "Live Sports",
    langs: "6 languages",
    initials: "FC",
    access: "Agency buying",
  },
  {
    name: "Airtel Xstream",
    reach: "45M+ MAU",
    genre: "Telco Aggregator",
    langs: "10 languages",
    initials: "AX",
    access: "Programmatic",
  },
  {
    name: "Shemaroo Me",
    reach: "18M+ MAU",
    genre: "Movies · Devotional",
    langs: "5 languages",
    initials: "SM",
    access: "Agency buying",
  },
  {
    name: "Ullu / Atrangii",
    reach: "15M+ MAU",
    genre: "Mass Digital",
    langs: "Hindi +",
    initials: "UL",
    access: "Programmatic",
  },
  {
    name: "Tata Play Binge",
    reach: "12M+ homes",
    genre: "CTV Aggregator",
    langs: "9 languages",
    initials: "TP",
    access: "Programmatic",
  },
];

export type Platform = {
  title: string;
  copy: string;
  formats: string;
  badge: string;
};

export const platforms: Platform[] = [
  {
    title: "Connected TV Advertising",
    badge: "Big screen",
    copy: "Your brand on Smart TVs and streaming apps — TV-scale impact with digital precision. Availability confirmed per campaign.",
    formats: "Pre-roll, mid-roll, pause ads — formats subject to platform availability",
  },
  {
    title: "OTT Video Advertising",
    badge: "Streaming",
    copy: "In-stream video spots inside movies, shows and episodes across the OTT apps we plan for your brand.",
    formats: "Pre-roll, mid-roll, sponsored placements — confirmed per platform",
  },
  {
    title: "Live Sports Advertising",
    badge: "Mass scale",
    copy: "Cricket, football, kabaddi and esports inventory — planned around the properties and windows your audience watches.",
    formats: "Match-day spots, sponsorships, branded segments — on request",
  },
  {
    title: "YouTube & Digital Video",
    badge: "Always-on",
    copy: "Skippable, bumper and Shorts inventory with audience and keyword layering across YouTube and digital video.",
    formats: "In-feed, bumper, Shorts, masthead",
  },
  {
    title: "OTT Display Advertising",
    badge: "Companion",
    copy: "Display banners and native placements that follow your video campaign across streaming apps and connected screens.",
    formats: "Banners, native units, home-screen placements — subject to platform",
  },
  {
    title: "Pause Ads & Interactive",
    badge: "Engagement",
    copy: "Pause-screen and interactive formats that turn viewing time into a brand moment — planned where the platform supports it.",
    formats: "Pause ads, shoppable units, QR journeys — availability confirmed per platform",
  },
  {
    title: "Regional & Language Campaigns",
    badge: "Local",
    copy: "Plans built around language, state and city — so the right creative reaches the right viewer, not a national average.",
    formats: "Language-targeted buys, regional channel mixes, city-level flights",
  },
  {
    title: "Programmatic Video",
    badge: "Efficient",
    copy: "Programmatic buying across OTT, web, apps and digital screens with controlled bidding and real-time optimisation.",
    formats: "PMP deals, private auctions, retargeting — via DSP partners",
  },
];

export const comparison = [
  {
    metric: "Audience targeting",
    ott: "Geo, language, device, age, income, interest and pincode-level targeting",
    legacy: "Broad reach with regional language spots, cable zones and local publications",
  },
  {
    metric: "Reach",
    ott: "Urban, streaming-first households — growing fast, skewed to connected viewers",
    legacy: "Mass pan-India reach, including rural and non-internet audiences",
  },
  {
    metric: "Measurement",
    ott: "Impression-level reporting, view-through rates and real-time dashboards",
    legacy: "TV ratings panels, circulation audits and brand-lift studies",
  },
  {
    metric: "Creative formats",
    ott: "Video, display, pause ads and interactive units on connected screens",
    legacy: "TV spots, print layouts, radio spots and outdoor creatives",
  },
  {
    metric: "Geographic coverage",
    ott: "Strongest where broadband and streaming adoption are high",
    legacy: "Covers tier-2/3 towns and areas with limited internet access",
  },
  {
    metric: "Campaign flexibility",
    ott: "Quick launches, pausing and creative swaps — often within hours",
    legacy: "Longer lead times and fixed schedules for print, outdoor and some TV",
  },
  {
    metric: "Brand awareness potential",
    ott: "Immersive big-screen and in-stream formats with high completion rates",
    legacy: "Trusted mass-media authority — TV, radio and print still command attention",
  },
];

export const mediaProfiles = [
  {
    medium: "OTT / CTV",
    reach: "Growing · urban-skewed",
    targeting: "Very high",
    measurement: "High",
    flexibility: "High",
  },
  {
    medium: "Television",
    reach: "Mass · pan-India",
    targeting: "Moderate (TRP zones)",
    measurement: "Moderate (panel-based)",
    flexibility: "Moderate",
  },
  {
    medium: "Print",
    reach: "Title-dependent",
    targeting: "Low–moderate",
    measurement: "Low–moderate (audits)",
    flexibility: "Low–moderate",
  },
  {
    medium: "Radio",
    reach: "Regional · commute-led",
    targeting: "Moderate (city/region)",
    measurement: "Low–moderate",
    flexibility: "High",
  },
  {
    medium: "Outdoor",
    reach: "Location-driven mass",
    targeting: "Geographic only",
    measurement: "Low",
    flexibility: "Moderate",
  },
];

export const caseStudies = [
  {
    tag: "Mobility · Tech",
    title: "OLA",
    result: "SmartAds-managed national campaign",
    detail:
      "SmartAds planned and bought media for OLA across digital and offline channels — with strategy, buying and reporting handled end-to-end.",
    stats: ["Media planning", "Media buying", "Measurement"],
  },
  {
    tag: "Education",
    title: "Aakash Institute",
    result: "SmartAds-managed campaign",
    detail:
      "A multi-channel media campaign for Aakash Institute, planned and executed by the SmartAds team across the media mix suited to the brief.",
    stats: ["Media planning", "Media buying", "Reporting"],
  },
  {
    tag: "EdTech · Global",
    title: "IAE Global India",
    result: "SmartAds-managed campaign",
    detail:
      "SmartAds supported IAE Global India's media planning and buying, coordinating the channels and markets required for the campaign.",
    stats: ["Media planning", "Media buying", "Reporting"],
  },
];

export const whyUs = [
  {
    title: "Multi-platform media planning",
    copy: "One plan across OTT, CTV, digital video, TV, radio, print and outdoor — built around your audience, not a single medium.",
  },
  {
    title: "Media buying network",
    copy: "Access to publisher relationships, agency deals and programmatic buying, so each rupee is placed where it works hardest.",
  },
  {
    title: "Language-based planning",
    copy: "Plans built around the languages your customers actually speak — from mass Hindi to regional and English-first audiences.",
  },
  {
    title: "Campaign strategy",
    copy: "Objectives, audiences, channel mix and budgets shaped before a single rupee is spent — with clear reasoning behind every choice.",
  },
  {
    title: "Campaign monitoring",
    copy: "Live tracking of delivery and performance, with optimisation and reporting you can actually act on — not a monthly PDF.",
  },
  {
    title: "Integrated media solutions",
    copy: "Online and offline media planned together, so streaming, television, radio, print and outdoor work as one campaign.",
  },
];
