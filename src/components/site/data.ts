export const rateCardYear = new Date().getFullYear();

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
    reach: "451M MAU",
    genre: "Sports · Movies · Originals",
    langs: "10 languages",
    initials: "JH",
    access: "Agency / Publisher Buying",
  },
  {
    name: "Amazon Prime Video",
    reach: "45M MAU",
    genre: "Movies · Series · Live",
    langs: "Language targeting subject to inventory",
    initials: "PV",
    access: "Amazon Ads / Agency Buying",
  },
  {
    name: "ZEE5",
    reach: "170M MAU",
    genre: "Mass Entertainment",
    langs: "12 languages",
    initials: "Z5",
    access: "Managed / Self-Serve Buying",
  },
  {
    name: "YouTube",
    reach: "491M MAU",
    genre: "Video · Shorts · CTV",
    langs: "Multiple Indian languages",
    initials: "YT",
    access: "Programmatic · Google Ads",
  },
  {
    name: "Amazon MX Player",
    reach: "250M MAU",
    genre: "AVOD · Entertainment",
    langs: "Multiple languages",
    initials: "MX",
    access: "Amazon Ads / Managed Buying",
  },

  {
    name: "Airtel Xstream",
    reach: "On request",
    genre: "CTV · Streaming · Set-top Box",
    langs: "Multiple languages",
    initials: "AX",
    access: "Airtel Ads / Managed Buying",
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
    badge: "01 · Big screen",
    copy: "Reach viewers on Smart TVs and connected television devices with premium video placements.",
    formats: "CTV video, pre-roll, mid-roll and supported placements",
  },
  {
    title: "OTT Video Advertising",
    badge: "02 · Streaming",
    copy: "Place your brand within movies, web series and premium streaming content across eligible OTT platforms.",
    formats: "Pre-roll, mid-roll, post-roll and sponsored video placements",
  },
  {
    title: "Live Sports Advertising",
    badge: "03 · Mass scale",
    copy: "Connect with passionate sports audiences through live matches, major tournaments and sporting events.",
    formats: "Match-day spots, sponsorships and branded integrations",
  },
  {
    title: "YouTube & Digital Video",
    badge: "04 · Always on",
    copy: "Deliver video campaigns across YouTube and digital video networks with audience and contextual targeting.",
    formats: "Skippable, non-skippable, bumper, Shorts and in-feed ads",
  },
  {
    title: "Digital Display & Native",
    badge: "05 · Display",
    copy: "Extend your campaign across websites, mobile apps and digital publisher environments.",
    formats: "Display banners, native ads and sponsored placements",
  },
  {
    title: "Audio & Interactive Advertising",
    badge: "06 · Engagement",
    copy: "Create engaging brand experiences through digital audio and supported interactive advertising formats.",
    formats: "Audio ads, pause-screen ads, QR journeys and interactive units",
  },
  {
    title: "Social & Regional Advertising",
    badge: "07 · Regional",
    copy: "Reach audiences through social platforms, regional languages and location-focused campaigns.",
    formats: "Social media ads, language-targeted campaigns and city-level targeting",
  },
  {
    title: "Programmatic & Performance Marketing",
    badge: "08 · Smart buying",
    copy: "Plan data-driven campaigns through automated media buying, audience strategies and performance optimisation.",
    formats:
      "Private Marketplace, programmatic buying, search, lead generation and eligible retargeting",
  },
];

export const comparison = [
  {
    metric: "Audience targeting",
    ott: "Can target by location, language, device, interests and other available audience signals.",
    legacy: "Primarily targets by channel, programme, publication, city, region and placement.",
  },
  {
    metric: "Reach",
    ott: "Strong access to connected and streaming audiences; reach varies by platform and market.",
    legacy: "Can deliver broad mass reach, including audiences with limited internet access.",
  },
  {
    metric: "Measurement",
    ott: "Platform-level impressions, views, clicks and campaign dashboards, depending on the channel.",
    legacy:
      "Uses ratings, circulation data, site measurements, audience estimates and brand studies, depending on the medium.",
  },
  {
    metric: "Creative formats",
    ott: "Video, display, native, pause ads and interactive formats, depending on platform.",
    legacy:
      "TV commercials, print advertisements, radio spots, billboards and other physical formats.",
  },
  {
    metric: "Geographic coverage",
    ott: "Can target selected cities, regions and pincodes where inventory and targeting support it.",
    legacy:
      "Can cover national, regional, city-level and specific local markets through media selection.",
  },
  {
    metric: "Campaign flexibility",
    ott: "Often allows faster launches, optimisation and creative changes.",
    legacy: "Depends on booking cycles, production, permissions and media schedules.",
  },
  {
    metric: "Brand impact",
    ott: "Offers targeted, measurable and interactive opportunities across screens.",
    legacy: "Offers physical visibility, repeated exposure and established mass-media presence.",
  },
];

export const mediaProfiles = [
  {
    medium: "OTT / CTV",
    reach: "Connected audiences",
    targeting: "High",
    measurement: "Platform-reported",
    flexibility: "High",
  },
  {
    medium: "Television",
    reach: "Mass reach",
    targeting: "Channel and programme-led",
    measurement: "Rating-based",
    flexibility: "Schedule-dependent",
  },
  {
    medium: "Print",
    reach: "Publication-dependent",
    targeting: "Title and edition-led",
    measurement: "Circulation and readership estimates",
    flexibility: "Booking-dependent",
  },
  {
    medium: "Radio",
    reach: "City and regional audiences",
    targeting: "Station and time-slot-led",
    measurement: "Audience estimates",
    flexibility: "Schedule-dependent",
  },
  {
    medium: "Outdoor",
    reach: "Location and footfall-led",
    targeting: "Geographic placement",
    measurement: "Estimated visibility and movement",
    flexibility: "Booking and installation-dependent",
  },
];

export const caseStudies = [
  {
    tag: "Mobility & Automotive",
    title: "Driving awareness across markets",
    result:
      "An integrated media approach for an automotive or mobility brand looking to build awareness, promote its services and reach potential customers across multiple cities.",
    stats: ["Digital", "OTT", "Outdoor", "Radio"],
    capabilities: "Media planning · Media buying · Campaign coordination · Reporting",
    objective: "Build brand visibility and connect with audiences across key markets.",
  },
  {
    tag: "Education & EdTech",
    title: "Reaching students and parents",
    result:
      "A multi-channel media strategy for an education brand aiming to promote admissions, increase course awareness and connect with students and parents during important academic periods.",
    stats: ["OTT", "YouTube", "Digital", "Television", "Outdoor"],
    capabilities: "Audience planning · Media buying · Regional targeting · Reporting",
    objective: "Generate awareness and support admission-focused campaigns.",
  },
  {
    tag: "Retail & E-commerce",
    title: "Turning product visibility into consideration",
    result:
      "A media strategy for a retail or e-commerce brand launching products, promoting seasonal offers or building visibility across consumer markets.",
    stats: ["Social Media", "Digital Display", "YouTube", "OTT", "Print"],
    capabilities: "Media planning · Platform selection · Campaign optimisation · Reporting",
    objective: "Increase product awareness and support promotional campaigns.",
  },
  {
    tag: "Real Estate & Infrastructure",
    title: "Building visibility in high-potential locations",
    result:
      "A location-focused campaign strategy for developers and property brands looking to reach homebuyers, investors and local audiences in selected markets.",
    stats: ["Outdoor", "Digital", "Print", "Radio", "OTT"],
    capabilities: "Geographic media planning · Site selection · Media buying · Campaign reporting",
    objective: "Build awareness around projects and generate market interest.",
  },
  {
    tag: "FMCG & Consumer Brands",
    title: "Building everyday brand recall",
    result:
      "A multi-media approach for consumer brands looking to strengthen visibility, introduce new products and reach audiences across urban and regional markets.",
    stats: ["Television", "Radio", "OTT", "Digital", "Print", "Outdoor"],
    capabilities:
      "Integrated media planning · Media buying · Regional campaign coordination · Reporting",
    objective: "Build broad awareness and reinforce brand recall.",
  },
  {
    tag: "Banking, Finance & Insurance",
    title: "Making financial products more visible",
    result:
      "A targeted media strategy for financial brands promoting products, services, offers or awareness initiatives across relevant consumer segments and markets.",
    stats: ["Digital", "OTT", "Television", "Print", "Radio"],
    capabilities: "Audience strategy · Media selection · Campaign execution · Reporting",
    objective: "Improve product awareness and communicate key offerings.",
  },
];

export const whyUs = [
  {
    title: "Integrated Media Planning",
    copy: "One coordinated media plan across OTT, CTV, digital video, television, radio, print and outdoor — designed around your audience, campaign objectives and budget.",
  },
  {
    title: "Extensive Media Buying Network",
    copy: "Access to publisher partnerships, media owners, agency buying arrangements and programmatic opportunities — helping identify suitable inventory across channels.",
  },
  {
    title: "Regional & Language Expertise",
    copy: "Reach audiences through language-led media planning, from Hindi and English to regional languages — based on market relevance and audience preferences.",
  },
  {
    title: "Strategy Before Spending",
    copy: "Every campaign starts with a clear objective, audience definition, channel selection and budget allocation. We build the strategy before media money is committed.",
  },
  {
    title: "Campaign Monitoring & Reporting",
    copy: "Track campaign delivery through available platform reports, monitoring systems and performance updates. Get visibility into progress, delivery and actionable insights.",
  },
  {
    title: "Online + Offline Integration",
    copy: "Connect digital and traditional media in one coordinated campaign — bringing streaming, television, radio, print and outdoor together for a consistent brand presence.",
  },
];
