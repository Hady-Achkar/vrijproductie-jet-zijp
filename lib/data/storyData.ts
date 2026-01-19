import { MapLocation } from "@/components/story/StoryMap";
import { TimelineEvent } from "@/components/story/Timeline";

// Key locations in the story
export const locations: Record<string, MapLocation> = {
  utrecht: {
    name: "Utrecht",
    coordinates: [5.1214, 52.0907],
    zoom: 12,
  },
  aleppo: {
    name: "Aleppo",
    coordinates: [37.1616, 36.2023],
    zoom: 11,
  },
  yarmouk: {
    name: "Yarmouk, Damascus",
    coordinates: [36.3167, 33.4833],
    zoom: 12,
  },
  damascus: {
    name: "Damascus",
    coordinates: [36.2765, 33.5138],
    zoom: 10,
  },
  turkey: {
    name: "Turkey",
    coordinates: [35.2433, 38.9637],
    zoom: 5,
  },
  syria: {
    name: "Syria",
    coordinates: [38.9968, 34.8021],
    zoom: 6,
  },
};

// Tijdlijn - Syrische Revolutie en Conflict (2011-2026)
// Bronnen: Reuters, AP News, Council on Foreign Relations, UK Parliament Commons Library
export const civilWarTimeline: TimelineEvent[] = [
  {
    year: "2011",
    title: "Begin van de opstand",
    description:
      "In Daraa beginnen vreedzame protesten, geïnspireerd door de Arabische Lente. Demonstranten eisen politieke hervormingen en een einde aan repressie. De veiligheidsdiensten reageren met geweld, arrestaties en dodelijke schoten. De protesten verspreiden zich door het hele land.",
  },
  {
    year: "2011-2012",
    title: "Van protest naar burgeroorlog",
    description:
      "Gewapende oppositiegroepen ontstaan als reactie op het aanhoudende geweld van het regime. De gevechten breiden zich uit naar grote steden zoals Homs en Aleppo. In 2012 wordt de situatie algemeen omschreven als een volwaardige burgeroorlog.",
  },
  {
    year: "2013-2017",
    title: "Fragmentatie, IS en buitenlandse inmenging",
    description:
      "Extremistische groeperingen, waaronder Islamitische Staat (IS), maken gebruik van de chaos en veroveren grote gebieden in het oosten van Syrië. Rusland en Iran steunen het Assad-regime. Een door de VS geleide coalitie bestrijdt IS. Turkije ondersteunt oppositiegroepen. Het conflict internationaliseert.",
  },
  {
    year: "2018-2023",
    title: "Patstelling en humanitaire crisis",
    description:
      "Met steun van Rusland en Iran herovert het regime het grootste deel van de grote steden. Koerdisch-geleide troepen controleren grote delen van het noordoosten; oppositiegroepen behouden posities in het noordwesten (Idlib). De frontlinies stabiliseren, maar geweld, sancties en humanitair leed blijven voortduren. Miljoenen Syriërs zijn intern ontheemd of gevlucht naar het buitenland.",
  },
  {
    year: "2024",
    month: "December",
    title: "Val van het Assad-regime",
    description:
      "Op 8 december 2024 valt het regime van Assad na een snelle opmars van oppositietroepen. Bashar al-Assad verlaat het land, waarmee een einde komt aan meer dan vijftig jaar machtsuitoefening door de Assad-familie.",
  },
];

// Tijdlijn na de val van Assad (dec 2024 – jan 2026)
// Bronnen: Reuters, AP News, The Guardian, Le Monde
export const postAssadTimeline: TimelineEvent[] = [
  {
    year: "2024",
    month: "December",
    title: "Val van het Assad-regime",
    description:
      "Op 8 december 2024 valt het regime van Assad na een snelle opmars van oppositietroepen. Bashar al-Assad verlaat het land, waarmee een einde komt aan meer dan vijftig jaar machtsuitoefening door de Assad-familie.",
  },
  {
    year: "2025",
    title: "Politieke overgang en aanhoudende onrust",
    description:
      "Een overgangsbestuur wordt aangekondigd, met een interim-president en een opgeschorte grondwet. Pogingen worden ondernomen om staatsinstellingen te verenigen, terwijl in sommige regio's gevechten blijven plaatsvinden tussen rivaliserende groepen en voormalige regimegetrouwen. Mensenrechtenorganisaties waarschuwen dat de veiligheid fragiel blijft.",
  },
  {
    year: "2025",
    month: "Maart",
    title: "Akkoord met Koerdisch-geleide troepen",
    description:
      "De overgangsregering sluit een akkoord met de Syrian Democratic Forces (SDF) over de integratie van het noordoosten in de Syrische staat en een landelijk kader voor een staakt-het-vuren.",
  },
  {
    year: "2025",
    month: "December",
    title: "Eén jaar na Assad",
    description:
      "Syrië staat stil bij één jaar sinds de val van het Assad-regime. De gevoelens zijn gemengd: hoop en opluchting, maar ook economische problemen, onveiligheid en openstaande politieke vragen.",
  },
  {
    year: "2026",
    month: "Januari",
    title: "Voortgaande overgang",
    description:
      "Een aanvullend staakt-het-vuren en integratieakkoord met Koerdisch-geleide troepen wordt aangekondigd. Ondanks politieke stappen vooruit blijven spanningen en incidenten bestaan, wat de kwetsbaarheid van de overgangsperiode onderstreept.",
  },
];

// Bronnenlijst Deskresearch
export const timelineReferences = [
  // Mensenrechten en repressie (achtergrond Syrië)
  {
    name: "Human Rights Watch (2011)",
    description:
      '"We\'ve Never Seen Such Horror": Crimes Against Humanity by Syrian Security Forces',
    url: "https://www.hrw.org/report/2011/06/01/weve-never-seen-such-horror/crimes-against-humanity-syrian-security-forces",
    category: "Mensenrechten en repressie",
  },
  {
    name: "Amnesty International",
    description: "Syria: Country Reports",
    url: "https://www.amnesty.org/en/location/middle-east-and-north-africa/middle-east/syria/report-syria/",
    category: "Mensenrechten en repressie",
  },
  // Vluchtelingen, ontheemding en humanitaire situatie
  {
    name: "UNHCR",
    description: "Syria Emergency",
    url: "https://www.unhcr.org/emergencies/syria-emergency",
    category: "Vluchtelingen en humanitaire situatie",
  },
  {
    name: "UN OCHA (2025)",
    description:
      "Syrian Arab Republic: Humanitarian Overview, Issue No. 2 (November 2025)",
    url: "https://www.unocha.org/publications/report/syrian-arab-republic/syrian-arab-republic-humanitarian-overview-issue-no-2-november-2025",
    category: "Vluchtelingen en humanitaire situatie",
  },
  {
    name: "UNICEF",
    description: "Education in Syria",
    url: "https://www.unicef.org/syria/education",
    category: "Vluchtelingen en humanitaire situatie",
  },
  // Politieke en veiligheidscontext na de val van Assad
  {
    name: "Rijksoverheid (2025)",
    description: "Algemeen Ambtsbericht Syrië – mei 2025",
    url: "https://www.rijksoverheid.nl/documenten/ambtsberichten/2025/05/30/algemeen-ambtsbericht-syrie-mei-2025",
    category: "Politieke en veiligheidscontext",
  },
  {
    name: "Reuters (januari 2026)",
    description:
      "Syria's Kurds protest Aleppo violence as fears of wider conflict grow",
    url: "https://www.reuters.com/world/middle-east/syrias-kurds-protest-aleppo-violence-fears-wider-conflict-grow-2026-01-13/",
    category: "Politieke en veiligheidscontext",
  },
  {
    name: "Reuters (maart 2025)",
    description:
      "Hundreds killed in Syrian crackdown in Alawite region, war monitor says",
    url: "https://www.reuters.com/world/middle-east/hundreds-killed-syrian-crackdown-alawite-region-war-monitor-says-2025-03-08/",
    category: "Politieke en veiligheidscontext",
  },
  {
    name: "AP News (2025)",
    description: "Deadly clashes in Sweida highlight ongoing instability in Syria",
    url: "https://apnews.com/article/syria-sweida-druze-clashes-bedouins-assad-governmet-07b9521d23a747b0793e0dcc5e9e0f69",
    category: "Politieke en veiligheidscontext",
  },
  // Economische schade en wederopbouw
  {
    name: "World Bank (2025)",
    description:
      "Syria's Post-Conflict Reconstruction Costs Estimated at $216 Billion",
    url: "https://www.worldbank.org/en/news/press-release/2025/10/21/syria-s-post-conflict-reconstruction-costs-estimated-at-216-billion",
    category: "Economische schade en wederopbouw",
  },
  // Syriërs in Nederland: migratie, beleid en positie
  {
    name: "Centraal Bureau voor de Statistiek (CBS)",
    description:
      "Asielverzoeken en nareizigers; herkomstland Syrië (StatLine, dataset 83102NED)",
    url: "https://opendata.cbs.nl/#/CBS/nl/dataset/83102NED/line",
    category: "Syriërs in Nederland",
  },
  {
    name: "WODC, RIVM & Erasmus Universiteit Rotterdam (2023)",
    description:
      "Navigeren in een nieuwe samenleving: de ontwikkeling van de positie en leefsituatie van Syrische Nederlanders",
    url: "https://repository.wodc.nl/handle/20.500.12832/3297",
    category: "Syriërs in Nederland",
  },
  {
    name: "WODC, CBS, RIVM & Erasmus Universiteit Rotterdam (2024)",
    description: "Met beleid vooruit? (Cahier 2024-16)",
    url: "https://repository.wodc.nl/bitstream/handle/20.500.12832/3406/Cahier%202024-16-volledige-tekst.pdf",
    category: "Syriërs in Nederland",
  },
  // Lichamelijke en psychische gezondheid van vluchtelingen
  {
    name: "Pharos",
    description: "Vroegsignalering van psychische klachten bij vluchtelingen",
    url: "https://www.pharos.nl/infosheets/asielzoekers-vluchtelingen-statushouders-vroegsignalering-psychische-klachten-en-protect-vragen/",
    category: "Gezondheid van vluchtelingen",
  },
];

// Flight route from Syria to Netherlands
export const flightRoute: MapLocation[] = [
  locations.syria,
  locations.turkey,
  {
    name: "Greece",
    coordinates: [21.8243, 39.0742],
    zoom: 6,
  },
  {
    name: "Central Europe",
    coordinates: [13.405, 52.52],
    zoom: 5,
  },
  {
    name: "Netherlands",
    coordinates: [5.2913, 52.1326],
    zoom: 7,
  },
];
