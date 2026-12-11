import { Topic } from '../types/quiz';

/**
 * HANDLEIDING VOOR DE DOCENT — ONDERWERPEN AANPASSEN
 * --------------------------------------------------
 * In dit bestand staan de hoofdonderwerpen voor vmbo aardrijkskunde.
 * Je kunt hier eenvoudig een titel of beschrijving aanpassen of een extra
 * onderwerp toevoegen. Gebruik dezelfde `id` als bij de vragen in
 * `src/data/questions.ts`.
 *
 * LET OP: Deze standaardonderwerpen en -vragen zijn voorbeelden om mee te
 * oefenen en zijn geen officiële centrale examens. Controleer als docent
 * altijd of de inhoud aansluit bij jullie actuele examenprogramma en PTA.
 */
export const DEFAULT_TOPICS: Topic[] = [
  {
    id: 'water',
    title: 'Water & Nederland',
    shortTitle: 'Water',
    accentColor: 'sky',
    descriptions: {
      basis: 'Dijken, polders, rivieren en hoe we Nederland droog houden.',
      kader: 'Laag- en Hoog-Nederland, rivierafvoer, NAP en bescherming tegen water.',
      'gl-tl': 'Waterbeheer, Ruimte voor de Rivier, bodemdaling en zeespiegelstijging.',
    },
    examNote: 'Voorbeeldset — controleer als docent de aansluiting bij jullie domein Water.',
  },
  {
    id: 'weer-klimaat',
    title: 'Weer & Klimaat',
    shortTitle: 'Klimaat',
    accentColor: 'amber',
    descriptions: {
      basis: 'Het verschil tussen weer en klimaat, temperatuur en regen op een grafiek.',
      kader: 'Klimaatgrafieken aflezen, zeeklimaat, factoren en het broeikaseffect.',
      'gl-tl': 'Klimaatzones, breedteligging, neerslagpatronen en klimaatverandering.',
    },
    examNote: 'Voorbeeldset — controleer als docent welke klimaatsystemen jullie gebruiken.',
  },
  {
    id: 'aarde',
    title: 'Aarde & Natuurgeweld',
    shortTitle: 'Aarde',
    accentColor: 'teal',
    descriptions: {
      basis: 'Aardplaten, aardbevingen, vulkanen en wat er gebeurt als platen bewegen.',
      kader: 'Plaatbewegingen, aardbevingshaarden, vulkanisme en verwering.',
      'gl-tl': 'Endogene en exogene krachten, subductie, plaattektoniek en natuurrampen.',
    },
    examNote: 'Voorbeeldset — controleer als docent de gevraagde begrippen uit het SE/CE.',
  },
  {
    id: 'bevolking',
    title: 'Bevolking & Ruimte',
    shortTitle: 'Bevolking',
    accentColor: 'indigo',
    descriptions: {
      basis: 'Waar wonen veel mensen, waarom verhuizen mensen en hoe verandert een stad?',
      kader: 'Bevolkingsdichtheid, vergrijzing, verstedelijking en leeftijdsgrafieken.',
      'gl-tl': 'Demografische groei, bevolkingspiramides, leefbaarheid en ruimtelijke inrichting.',
    },
    examNote: 'Voorbeeldset — controleer als docent de aansluiting bij jullie eigen regio/case.',
  },
  {
    id: 'globalisering',
    title: 'Arm, Rijk & Globalisering',
    shortTitle: 'Globalisering',
    accentColor: 'emerald',
    descriptions: {
      basis: 'Verschillen tussen rijke en arme landen, producten en handel over de wereld.',
      kader: 'Ontwikkelingspeil, grondstoffen, wereldhandel en eerlijke productie.',
      'gl-tl': 'Centrum-periferie, brede welvaart, economische sectoren en mondialisering.',
    },
    examNote: 'Voorbeeldset — controleer als docent de actuele begrippenlijst.',
  },
];
