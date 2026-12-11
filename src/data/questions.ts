import { Question } from '../types/quiz';

/**
 * HANDLEIDING VOOR DE DOCENT — VRAGEN TOEVOEGEN OF AANPASSEN
 * ---------------------------------------------------------
 * Alle standaard voorbeeldvragen staan in de array `DEFAULT_QUESTIONS`.
 *
 * Elke vraag heeft:
 * - `id`: unieke code (bijv. "water-basis-4")
 * - `topicId`: 'water' | 'weer-klimaat' | 'aarde' | 'bevolking' | 'globalisering'
 * - `level`: 'basis' | 'kader' | 'gl-tl'
 * - `type`: 'multiple-choice' | 'true-false' | 'drag-match' | 'drag-order'
 * - `prompt`: de vraagtekst
 * - `diagramId` (optioneel): verwijst naar een zelfgemaakte schematische kaart, grafiek of illustratie
 * - `hint` (optioneel): tip die de leerling vóór het antwoorden kan openen
 * - `explanation`: uitleg waarom het juiste antwoord klopt (wordt na het antwoorden getoond)
 * - `isSample`: true (geeft aan dat dit voorbeeldstof is en geen officieel examen)
 *
 * Tip: Via "Docent & Vragen" in de app kun je vragen ook direct in de browser
 * toevoegen, aanpassen en exporteren als JSON-bestand.
 */
export const DEFAULT_QUESTIONS: Question[] = [
  // =========================================================================
  // 1. WATER & NEDERLAND — VMBO-BASIS
  // =========================================================================
  {
    id: 'water-basis-1',
    topicId: 'water',
    level: 'basis',
    type: 'multiple-choice',
    diagramId: 'nl-hoog-laag',
    diagramCaption: 'Schematische oefenkaart: hoogte van Nederland ten opzichte van NAP.',
    prompt: 'Bekijk de kaart. Waar ligt het grootste deel van Nederland dat lager is dan de zee (onder NAP)?',
    options: [
      'In het westen en noorden van Nederland',
      'In het zuiden van Limburg',
      'Alleen op de Veluwe in het midden',
    ],
    correctIndex: 0,
    hint: 'Kijk op de kaart naar het lichtblauwe gebied met pijlen naar beneden.',
    explanation:
      'Het westen en noorden van Nederland (Laag-Nederland) ligt grotendeels onder zeeniveau (onder NAP). Zonder dijken en duinen zou dit gebied onder water lopen.',
    isSample: true,
  },
  {
    id: 'water-basis-2',
    topicId: 'water',
    level: 'basis',
    type: 'true-false',
    diagramId: 'rivier-dwarsdoorsnede',
    diagramCaption: 'Schematische dwarsdoorsnede van een Nederlandse rivier met dijken.',
    prompt: 'Stelling: De uiterwaard is het stuk grond dat altijd droog blijft, achter de hoogste dijk.',
    correctAnswer: false,
    hint: 'Zoek op de tekening waar de uiterwaard ligt: tussen de rivier en de hoge winterdijk.',
    explanation:
      'Onjuist! De uiterwaard ligt juist tussen het zomerbed en de winterdijk. Als het water in de winter hoog staat, mag de uiterwaard onder water lopen.',
    isSample: true,
  },
  {
    id: 'water-basis-3',
    topicId: 'water',
    level: 'basis',
    type: 'drag-match',
    prompt: 'Sleep of klik elk woord naar de juiste uitleg.',
    pairs: [
      { id: 'p1', item: 'Dijk', targetLabel: 'Aarden wal die het land beschermt tegen hoog water' },
      { id: 'p2', item: 'Polder', targetLabel: 'Laag stuk land waar het water wordt weggepompt' },
      { id: 'p3', item: 'Gemaal', targetLabel: 'Pompstation dat water uit de polder naar buiten maalt' },
    ],
    hint: 'Denk aan wat er in Nederland nodig is om laag land droog te houden: eerst tegenhouden, dan wegpompen.',
    explanation:
      'Een dijk houdt het water buiten, een polder is het laaggelegen stuk land erachter, en een gemaal pompt het overtollige regen- en kwelwater weg.',
    isSample: true,
  },

  // =========================================================================
  // 1. WATER & NEDERLAND — VMBO-KADER
  // =========================================================================
  {
    id: 'water-kader-1',
    topicId: 'water',
    level: 'kader',
    type: 'multiple-choice',
    diagramId: 'rivier-dwarsdoorsnede',
    diagramCaption: 'Schematische dwarsdoorsnede van het rivierengebied.',
    prompt: 'Waarom graaft Rijkswaterstaat bij projecten zoals "Ruimte voor de Rivier" de uiterwaarden dieper uit?',
    options: [
      'Zodat de rivier bij hoogwater meer water kan bergen zonder dat de dijk doorbreekt',
      'Zodat schepen in de zomer sneller over het grasland kunnen varen',
      'Zodat boeren meer huizen op de zomerdijk kunnen bouwen',
      'Zodat de rivier minder water vanuit Duitsland ontvangt',
    ],
    correctIndex: 0,
    hint: 'Wat gebeurt er met het waterpeil als de bak waar het water doorheen stroomt breder of dieper wordt?',
    explanation:
      'Door uiterwaarden uit te graven krijgt de rivier meer ruimte bij hoogwater (meer waterberging). Daardoor stijgt het water minder hoog tegen de winterdijk.',
    isSample: true,
  },
  {
    id: 'water-kader-2',
    topicId: 'water',
    level: 'kader',
    type: 'drag-order',
    prompt: 'Zet de reis van regenwater in een polder in de juiste volgorde, van het vallen van de regen tot de zee.',
    correctOrder: [
      'Regen valt op het grasland in de polder',
      'Water zakt in de slootjes van de polder',
      'Een gemaal pompt het water omhoog de boezem in',
      'Via een rivier of spuisluis stroomt het water naar zee',
    ],
    hint: 'Water stroomt vanzelf naar het laagste punt (de sloot), maar moet daarna omhoog gepompt worden.',
    explanation:
      'In een laaggelegen polder komt regenwater in sloten terecht. Omdat de polder lager ligt dan de rivier of zee, pompt een gemaal het water omhoog naar de boezem, en vandaar naar zee.',
    isSample: true,
  },
  {
    id: 'water-kader-3',
    topicId: 'water',
    level: 'kader',
    type: 'true-false',
    diagramId: 'nl-hoog-laag',
    diagramCaption: 'Schematische hoogtekaart van Nederland.',
    prompt: 'Stelling: De Rijn is een regenrivier die alleen water krijgt van regenval en helemaal niet van smeltwater.',
    correctAnswer: false,
    hint: 'Waar ontspringt de Rijn? Denk aan de bergen in Zwitserland.',
    explanation:
      'Onjuist! De Rijn is een gemengde rivier: hij krijgt in het voorjaar en de vroege zomer smeltwater uit de Alpen én het hele jaar door regenwater. De Maas is wél een echte regenrivier.',
    isSample: true,
  },

  // =========================================================================
  // 1. WATER & NEDERLAND — VMBO-GL/TL
  // =========================================================================
  {
    id: 'water-gltl-1',
    topicId: 'water',
    level: 'gl-tl',
    type: 'multiple-choice',
    diagramId: 'nl-hoog-laag',
    diagramCaption: 'Schematische overzichtskaart: Laag- en Hoog-Nederland.',
    prompt:
      'In West-Nederland daalt de veenbodem al eeuwenlang terwijl de zeespiegel stijgt. Wat is de directe oorzaak van die bodemdaling in veenpolders?',
    options: [
      'Het wegpompen van grondwater waardoor veen in aanraking komt met zuurstof en inklinkt',
      'Het gewicht van zware zeeschepen die door de grote rivieren varen',
      'Het ontstaan van nieuwe zandduinen aan de kust van Zeeland',
      'Het omhoog komen van de aardkorst in het oosten van Duitsland',
    ],
    correctIndex: 0,
    hint: 'Veen bestaat uit oude plantenresten. Wat gebeurt er als je veen droogpompt voor landbouw?',
    explanation:
      'Door het waterpeil in veenpolders steeds te verlagen (ontwatering) komt er zuurstof bij het veen. Het veen verteert (oxideert) en klinkt in, waardoor de bodem nog verder daalt.',
    isSample: true,
  },
  {
    id: 'water-gltl-2',
    topicId: 'water',
    level: 'gl-tl',
    type: 'drag-match',
    prompt: 'Koppel elk begrip uit het Nederlandse waterbeheer aan de juiste betekenis.',
    pairs: [
      { id: 'g1', item: 'Kwelwater', targetLabel: 'Grondwater dat onder een dijk door omhoog komt in een diepe polder' },
      { id: 'g2', item: 'Verzilting', targetLabel: 'Het zouter worden van grond- en oppervlaktewater bij de kust' },
      { id: 'g3', item: 'Piekafvoer', targetLabel: 'Plotseling grote hoeveelheid rivierwater na hevige regen of dooi' },
      { id: 'g4', item: 'Dijkverlegging', targetLabel: 'De dijk verder landinwaarts bouwen zodat de rivier breder wordt' },
    ],
    hint: 'Let op het verschil tussen grondwaterdruk (kwel), zout water (verzilting) en riviermaatregelen.',
    explanation:
      'Bij een diepe polder duwt hoger buitenwater grondwater omhoog (kwel). Als zout zeewater binnendringt ontstaat verzilting. Piekafvoer vang je op met dijkverlegging.',
    isSample: true,
  },
  {
    id: 'water-gltl-3',
    topicId: 'water',
    level: 'gl-tl',
    type: 'multiple-choice',
    diagramId: 'rivier-dwarsdoorsnede',
    diagramCaption: 'Schematische dwarsdoorsnede van de rivier met maatregelen.',
    prompt:
      'Waarom kiezen Nederlandse gemeenten in stedelijk gebied steeds vaker voor "tegels eruit, groen erin" en waterpleinen (de drietrapsstrategie)?',
    options: [
      'Om piekbuien eerst op te vangen en te laten wegzakken voordat rioolwater wordt afgevoerd',
      'Omdat bomen en gras al het rivierwater uit de Rijn direct opdrinken',
      'Om ervoor te zorgen dat al het regenwater zo snel mogelijk naar het riool stroomt',
      'Zodat het grondwaterpeil in de zomer zakt tot onder de funderingen',
    ],
    correctIndex: 0,
    hint: 'De drietrapsstrategie voor wateroverlast is: vasthouden, bergen, afvoeren.',
    explanation:
      'Volgens de drietrapsstrategie (vasthouden, bergen, afvoeren) helpt groen om regenwater lokaal vast te houden en in de bodem te laten zakken, zodat het riool bij extreme buien niet overloopt.',
    isSample: true,
  },

  // =========================================================================
  // 2. WEER & KLIMAAT — VMBO-BASIS
  // =========================================================================
  {
    id: 'klimaat-basis-1',
    topicId: 'weer-klimaat',
    level: 'basis',
    type: 'true-false',
    prompt: 'Stelling: Als het vandaag regent en waait, noemen we dat het klimaat.',
    correctAnswer: false,
    hint: 'Gaat het bij "vandaag" om korte tijd of om 30 jaar gemiddeld?',
    explanation:
      'Onjuist! Hoe het vandaag of deze week is (regen, zon, wind) heet het WEER. Het klimaat is het gemiddelde weer over een lange periode (meestal 30 jaar).',
    isSample: true,
  },
  {
    id: 'klimaat-basis-2',
    topicId: 'weer-klimaat',
    level: 'basis',
    type: 'multiple-choice',
    diagramId: 'klimaatgrafiek-nl',
    diagramCaption: 'Schematische klimaatgrafiek (voorbeeld van een zeeklimaat zoals Nederland).',
    prompt: 'Bekijk de klimaatgrafiek. In welke maand is het volgens de rode lijn het warmst?',
    options: ['Januari', 'Juli / augustus', 'November'],
    correctIndex: 1,
    hint: 'De rode lijn laat de temperatuur zien. Kijk waar de rode lijn het hoogst komt.',
    explanation:
      'De rode temperatuurlijn bereikt in juli en augustus zijn hoogste punt (rond 17-18 °C). De blauwe staafjes geven de neerslag (regen) aan.',
    isSample: true,
  },
  {
    id: 'klimaat-basis-3',
    topicId: 'weer-klimaat',
    level: 'basis',
    type: 'drag-match',
    diagramId: 'broeikaseffect',
    diagramCaption: 'Schematische tekening van het broeikaseffect rond de aarde.',
    prompt: 'Koppel elk onderdeel van het weer of klimaat aan wat het doet.',
    pairs: [
      { id: 'kb1', item: 'Thermometer', targetLabel: 'Meet de temperatuur in graden Celsius' },
      { id: 'kb2', item: 'Broeikasgassen', targetLabel: 'Houden warmte van de aarde vast in de lucht' },
      { id: 'kb3', item: 'Neerslag', targetLabel: 'Regen, sneeuw en hagel die uit wolken valt' },
    ],
    hint: 'Kijk bij broeikasgassen naar het diagram: de warme pijlen kaatsen terug naar de aarde.',
    explanation:
      'Een thermometer meet temperatuur, neerslag is alles wat nat uit de lucht valt, en broeikasgassen (zoals CO2) houden warmte vast.',
    isSample: true,
  },

  // =========================================================================
  // 2. WEER & KLIMAAT — VMBO-KADER
  // =========================================================================
  {
    id: 'klimaat-kader-1',
    topicId: 'weer-klimaat',
    level: 'kader',
    type: 'multiple-choice',
    diagramId: 'klimaatgrafiek-tropisch',
    diagramCaption: 'Schematische klimaatgrafiek van een gebied rond de evenaar.',
    prompt: 'Bekijk de grafiek. Welk klimaattype hoort bij deze grafiek?',
    options: [
      'Tropisch regenwoudklimaat: het hele jaar warm en veel neerslag',
      'Poolklimaat: het hele jaar onder 0 °C en bijna geen regen',
      'Woestijnklimaat: heel heet maar bijna het hele jaar droog',
      'Gematigd zeeklimaat: duidelijke zomers en koele winters',
    ],
    correctIndex: 0,
    hint: 'Kijk naar de temperatuur (rode lijn blijft rond 26-27 °C) én naar de hoge blauwe neerslagstaven in elke maand.',
    explanation:
      'De temperatuur blijft het hele jaar hoog (rond 26-27 °C) en in alle maanden valt veel neerslag. Dat past bij het tropisch regenwoudklimaat rond de evenaar.',
    isSample: true,
  },
  {
    id: 'klimaat-kader-2',
    topicId: 'weer-klimaat',
    level: 'kader',
    type: 'multiple-choice',
    diagramId: 'broeikaseffect',
    diagramCaption: 'Schematische voorstelling van het versterkte broeikaseffect.',
    prompt: 'Wat is het verschil tussen het natuurlijke broeikaseffect en het versterkte broeikaseffect?',
    options: [
      'Het natuurlijke houdt de aarde leefbaar warm; het versterkte komt door extra uitstoot door mensen',
      'Het natuurlijke gebeurt alleen op de Zuidpool en het versterkte alleen bij de evenaar',
      'Het natuurlijke koelt de aarde af tot onder nul; het versterkte stopt alle regen',
      'Er is geen verschil: beide woorden betekenen precies hetzelfde',
    ],
    correctIndex: 0,
    hint: 'Zonder enig broeikaseffect zou het op aarde ongeveer -18 °C zijn. Waardoor wordt het nu extra warm?',
    explanation:
      'Zonder natuurlijk broeikaseffect zou de aarde te koud zijn om te leven. Door het verbranden van fossiele brandstoffen (kolen, olie, gas) voegen mensen extra CO2 toe: het versterkte broeikaseffect.',
    isSample: true,
  },
  {
    id: 'klimaat-kader-3',
    topicId: 'weer-klimaat',
    level: 'kader',
    type: 'true-false',
    diagramId: 'klimaatgrafiek-nl',
    diagramCaption: 'Schematische klimaatgrafiek van een zeeklimaat.',
    prompt: 'Stelling: Aan de kust zijn de zomers vaak iets koeler en de winters iets zachter dan diep in het binnenland, omdat zeewater langzaam opwarmt en langzaam afkoelt.',
    correctAnswer: true,
    hint: 'Denk aan de invloed van de zee op de temperatuur in een zeeklimaat.',
    explanation:
      'Juist! Water warmt in de zomer langzamer op dan land (dus koelere zomers) en houdt in de winter warmte langer vast (dus mildere winters).',
    isSample: true,
  },

  // =========================================================================
  // 2. WEER & KLIMAAT — VMBO-GL/TL
  // =========================================================================
  {
    id: 'klimaat-gltl-1',
    topicId: 'weer-klimaat',
    level: 'gl-tl',
    type: 'multiple-choice',
    prompt:
      'Op hoge breedte (dicht bij de polen) is het veel kouder dan op lage breedte (bij de evenaar). Wat is hiervoor de belangrijkste verklaring?',
    options: [
      'De zonnestralen vallen schuin op het aardoppervlak en worden over een groter gebied verdeeld',
      'Op hoge breedte staat de aarde in de winter duizenden kilometers verder van de maan',
      'Bij de evenaar waaien geen winden waardoor warmte blijft liggen',
      'Zeewater bij de polen bevriest en trekt alle zonnewarmte weg uit de lucht',
    ],
    correctIndex: 0,
    hint: 'Denk aan de invalshoek van de zonnestralen op een ronde aarde.',
    explanation:
      'Door de bolvorm van de aarde schijnt de zon bij de evenaar loodrecht (veel warmte per vierkante meter) en bij de polen schuin (dezelfde energie verspreidt zich over een veel groter oppervlak én legt een langere weg door de atmosfeer af).',
    isSample: true,
  },
  {
    id: 'klimaat-gltl-2',
    topicId: 'weer-klimaat',
    level: 'gl-tl',
    type: 'drag-match',
    prompt: 'Koppel de klimaatfactor aan het juiste geografische effect.',
    pairs: [
      { id: 'kg1', item: 'Hoogteligging', targetLabel: 'Hoe hoger in de bergen, hoe kouder de lucht (ca. 0,6 °C per 100 m)' },
      { id: 'kg2', item: 'Aanlandige wind', targetLabel: 'Voert vochtige zeelucht het land op en zorgt voor veel neerslag' },
      { id: 'kg3', item: 'Loefzijde van een berg', targetLabel: 'Zijde waar lucht stijgt, afkoelt en stuwingsregen valt' },
      { id: 'kg4', item: 'Lijzijde (regenschaduw)', targetLabel: 'Droge achterzijde van een gebergte waar dalende lucht opwarmt' },
    ],
    hint: 'Onthoud: stijgende lucht koelt af -> wolken en regen (loef); dalende lucht warmt op -> droog (lij).',
    explanation:
      'Aan de loefzijde botst vochtige wind tegen een gebergte, stijgt en geeft stuwingsregen. Aan de lijzijde daalt droge lucht (regenschaduw). Daarnaast daalt de temperatuur met de hoogte.',
    isSample: true,
  },
  {
    id: 'klimaat-gltl-3',
    topicId: 'weer-klimaat',
    level: 'gl-tl',
    type: 'multiple-choice',
    diagramId: 'klimaatgrafiek-nl',
    diagramCaption: 'Schematische klimaatgrafiek van een gematigd zeeklimaat (Köppen: Cf).',
    prompt:
      'Waarom valt in een gematigd zeeklimaat zoals Nederland gedurende alle jaargetijden neerslag, met een lichte piek in de late zomer en herfst?',
    options: [
      'Aanlandige westenwinden voeren het hele jaar vochtige oceaanlucht aan; in het najaar is het zeewater nog relatief warm',
      'In de herfst smelten de gletsjers in de Noordzee waardoor extra wolken ontstaan',
      'De evenaar schuift in november door Nederland heen',
      'Hoge bergen aan de Nederlandse kust houden alle droge lucht tegen',
    ],
    correctIndex: 0,
    hint: 'Welke windrichting komt in Nederland het meest voor, en wat ligt er ten westen van Nederland?',
    explanation:
      'In Nederland overheersen westenwinden vanaf de Noordzee en Atlantische Oceaan. In de nazomer en herfst is het zeewater op zijn warmst, waardoor extra veel water verdampt en hevige buien ontstaan.',
    isSample: true,
  },

  // =========================================================================
  // 3. AARDE & NATUURGEWELD — VMBO-BASIS
  // =========================================================================
  {
    id: 'aarde-basis-1',
    topicId: 'aarde',
    level: 'basis',
    type: 'multiple-choice',
    diagramId: 'plaattektoniek-botsing',
    diagramCaption: 'Schematische doorsnede van twee aardplaten die tegen elkaar botsen.',
    prompt: 'Bekijk de tekening. Wat gebeurt er bij de pijl waar de twee aardplaten tegen elkaar botsen?',
    options: [
      'De zware plaat schuift onder de andere plaat en er kunnen aardbevingen en vulkanen ontstaan',
      'De twee platen stoppen meteen met bewegen en worden zandstrand',
      'Het zeewater bevriest en vormt een dijk',
    ],
    correctIndex: 0,
    hint: 'Volg de pijlen in de tekening: één plaat duikt omlaag de hete mantel in.',
    explanation:
      'Als twee aardplaten tegen elkaar botsen, schuift de zware oceaanplaat onder de andere plaat. Door de druk ontstaan aardbevingen, en door het smelten van gesteente ontstaan vulkanen.',
    isSample: true,
  },
  {
    id: 'aarde-basis-2',
    topicId: 'aarde',
    level: 'basis',
    type: 'true-false',
    prompt: 'Stelling: Aardbevingen en vulkanen komen vooral voor langs de randen van aardplaten.',
    correctAnswer: true,
    hint: 'Waar schuren of botsen de stukken aardkorst tegen elkaar?',
    explanation:
      'Juist! De aardkorst bestaat uit grote platen die langzaam bewegen. Juist aan de randen (breuklijnen) botsen of schuren platen, en daar komen de meeste aardbevingen en vulkanen voor.',
    isSample: true,
  },
  {
    id: 'aarde-basis-3',
    topicId: 'aarde',
    level: 'basis',
    type: 'drag-match',
    prompt: 'Koppel elk begrip aan de juiste uitleg.',
    pairs: [
      { id: 'ab1', item: 'Magma', targetLabel: 'Heet, vloeibaar gesteente onder de grond' },
      { id: 'ab2', item: 'Lava', targetLabel: 'Vloeibaar gesteente dat uit een vulkaan naar buiten stroomt' },
      { id: 'ab3', item: 'Krater', targetLabel: 'De opening bovenin een vulkaan' },
    ],
    hint: 'Het verschil tussen magma en lava zit in waar het zich bevindt: binnenin de aarde of erbuiten.',
    explanation:
      'Zolang gesmolten gesteente onder de grond zit heet het magma. Zodra het door de krater naar buiten komt, heet het lava.',
    isSample: true,
  },

  // =========================================================================
  // 3. AARDE & NATUURGEWELD — VMBO-KADER
  // =========================================================================
  {
    id: 'aarde-kader-1',
    topicId: 'aarde',
    level: 'kader',
    type: 'multiple-choice',
    diagramId: 'plaattektoniek-botsing',
    diagramCaption: 'Schematische doorsnede van subductie (botsende aardplaten).',
    prompt: 'Hoe heet het proces op de tekening waarbij een oceanische plaat onder een continentale plaat duikt?',
    options: ['Subductie', 'Erosie', 'Verwering', 'Desalinizatie'],
    correctIndex: 0,
    hint: 'Dit woord begint met "sub-" (onder).',
    explanation:
      'Subductie betekent dat een zwaardere oceanische plaat onder een lichtere continentale plaat duikt. Daarbij ontstaan diepzeetroggen, zware aardbevingen en vulkanen.',
    isSample: true,
  },
  {
    id: 'aarde-kader-2',
    topicId: 'aarde',
    level: 'kader',
    type: 'drag-order',
    prompt: 'Zet de stappen bij een zeebeving die een tsunami veroorzaakt in de juiste volgorde.',
    correctOrder: [
      'Onder zee schiet een aardplaat plotseling los (zeebeving)',
      'De zeebodem beweegt omhoog en duwt het zeewater op',
      'Op open zee snellen lage, snelle golven richting de kust',
      'Bij ondiep kustwater remmen de golven af en torenen hoog op',
    ],
    hint: 'Een tsunami begint op de zeebodem en wordt pas heel hoog bij de ondiepe kust.',
    explanation:
      'Een plotselinge verschuiving van de zeebodem verplaatst een enorme waterkolom. Op diepe zee zijn de golven laag maar razendsnel; bij de kust worden ze afgeremd en metershoog.',
    isSample: true,
  },
  {
    id: 'aarde-kader-3',
    topicId: 'aarde',
    level: 'kader',
    type: 'true-false',
    prompt: 'Stelling: Het epicentrum ligt diep onder de grond op de exacte plek waar de rots breekt.',
    correctAnswer: false,
    hint: 'Haal "hypocentrum" (onder de grond) en "epicentrum" (aan het aardoppervlak) niet door elkaar.',
    explanation:
      'Onjuist! De plek diep onder de grond waar de beving ontstaat heet het hypocentrum. Het punt recht daarboven aan het aardoppervlak is het epicentrum.',
    isSample: true,
  },

  // =========================================================================
  // 3. AARDE & NATUURGEWELD — VMBO-GL/TL
  // =========================================================================
  {
    id: 'aarde-gltl-1',
    topicId: 'aarde',
    level: 'gl-tl',
    type: 'multiple-choice',
    diagramId: 'plaattektoniek-botsing',
    diagramCaption: 'Schematische doorsnede van plaattektoniek aan een convergente plaatgrens.',
    prompt:
      'Waarom leidt een aardbeving met dezelfde kracht op de schaal van Richter in een arm land vaak tot veel meer doden dan in een rijk land zoals Japan?',
    options: [
      'Door gebrekkige aardbevingsbestendige bouw, slechte voorbereiding en tragere hulpverlening',
      'Omdat aardbevingen in arme landen altijd op een diepte van 1000 km ontstaan',
      'Omdat arme landen geen gesteente onder de aardkorst hebben',
      'Omdat vulkanen in rijke landen alle aardbevingen tegenhouden',
    ],
    correctIndex: 0,
    hint: 'Vergelijk geld voor bouwvoorschriften, waarschuwingssystemen en rampenhulp.',
    explanation:
      'De kwetsbaarheid van een gebied hangt sterk af van de welvaart: rijke landen zoals Japan investeren in aardbevingsbestendige gebouwen, oefeningen en snelle reddingsdiensten.',
    isSample: true,
  },
  {
    id: 'aarde-gltl-2',
    topicId: 'aarde',
    level: 'gl-tl',
    type: 'drag-match',
    prompt: 'Onderscheid endogene (van binnenuit) en exogene (van buitenaf) krachten door elke term aan de juiste omschrijving te koppelen.',
    pairs: [
      { id: 'ag1', item: 'Endogene kracht', targetLabel: 'Kracht vanuit het binnenste van de aarde, zoals vulkanisme en gebergtevorming' },
      { id: 'ag2', item: 'Exogene kracht', targetLabel: 'Kracht van buitenaf die het landschap afbreekt, zoals rivieren, wind en ijs' },
      { id: 'ag3', item: 'Erosie', targetLabel: 'Het uitschuren en meenemen van verweerd gesteente door water, wind of ijs' },
      { id: 'ag4', item: 'Sedimentatie', targetLabel: 'Het neerleggen van zand en klei op een plek waar de stroming afneemt' },
    ],
    hint: 'Denk aan: endo = inwendig (opbouwend); exo = uitwendig (afbrekend en verplaatsend).',
    explanation:
      'Endogene krachten zorgen voor nieuw reliëf (gebergten, vulkanen). Exogene krachten (verwering, erosie) breken dat weer af en verplaatsen het materiaal naar lagere plekken (sedimentatie).',
    isSample: true,
  },
  {
    id: 'aarde-gltl-3',
    topicId: 'aarde',
    level: 'gl-tl',
    type: 'multiple-choice',
    prompt:
      'Wat drijft de beweging van de aardplaten in de aardmantel vooral aan?',
    options: [
      'Convectiestromen van traag bewegend, heet gesteente in de aardmantel',
      'De getijden (eb en vloed) van de Atlantische Oceaan',
      'Het gewicht van grote wereldsteden op de continenten',
      'De draaiing van de wind rond de evenaar',
    ],
    correctIndex: 0,
    hint: 'Warm materiaal stijgt op vanuit de diepte, koelt af onder de korst en zakt weer.',
    explanation:
      'In de aardmantel zorgen warmteverschillen voor langzame convectiestromen. Die stromen slepen de bovenliggende aardplaten mee of trekken ze uit elkaar.',
    isSample: true,
  },

  // =========================================================================
  // 4. BEVOLKING & RUIMTE — VMBO-BASIS
  // =========================================================================
  {
    id: 'bevolking-basis-1',
    topicId: 'bevolking',
    level: 'basis',
    type: 'multiple-choice',
    prompt: 'Wat betekent het als een gebied "dichtbevolkt" is?',
    options: [
      'Er wonen heel veel mensen op één vierkante kilometer',
      'Er staan heel veel bossen en bijna geen huizen',
      'Er wonen alleen oudere mensen zonder werk',
    ],
    correctIndex: 0,
    hint: 'Vergelijk een drukke stad als Amsterdam met een leeg plattelandsgebied.',
    explanation:
      'Dichtbevolkt betekent dat er gemiddeld veel inwoners per vierkante kilometer (km²) wonen, zoals in de Randstad.',
    isSample: true,
  },
  {
    id: 'bevolking-basis-2',
    topicId: 'bevolking',
    level: 'basis',
    type: 'true-false',
    diagramId: 'bevolkingspiramide',
    diagramCaption: 'Schematische vergelijking van twee bevolkingsgrafieken.',
    prompt: 'Stelling: In een vergrijzend land (zoals grafiek B) worden er heel veel baby’s geboren en wonen er weinig ouderen.',
    correctAnswer: false,
    hint: 'Kijk bij grafiek B naar de onderkant (0-14 jaar) en de bovenkant (65+ jaar).',
    explanation:
      'Onjuist! Vergrijzing betekent juist dat het aandeel ouderen (65+) groeit, terwijl de onderkant van de grafiek (kinderen) juist smaller is.',
    isSample: true,
  },
  {
    id: 'bevolking-basis-3',
    topicId: 'bevolking',
    level: 'basis',
    type: 'drag-match',
    prompt: 'Koppel elke reden om te verhuizen aan de juiste groep.',
    pairs: [
      { id: 'bb1', item: 'Oorlog of honger', targetLabel: 'Reden om weg te gaan (afstotingsfactor)' },
      { id: 'bb2', item: 'Veel banen en goede scholen', targetLabel: 'Reden om ergens naartoe te gaan (aantrekkingsfactor)' },
      { id: 'bb3', item: 'Forens', targetLabel: 'Iemand die in een dorp woont en naar de stad reist voor werk' },
    ],
    hint: 'Vraag je af: duwt iets je weg, of trekt iets je aan?',
    explanation:
      'Oorlog en armoede zijn afstotingsfactoren (push). Werk en veiligheid zijn aantrekkingsfactoren (pull). Een forens reist dagelijks tussen woonplaats en werk.',
    isSample: true,
  },

  // =========================================================================
  // 4. BEVOLKING & RUIMTE — VMBO-KADER
  // =========================================================================
  {
    id: 'bevolking-kader-1',
    topicId: 'bevolking',
    level: 'kader',
    type: 'multiple-choice',
    diagramId: 'bevolkingspiramide',
    diagramCaption: 'Schematische bevolkingsdiagrammen van twee typen landen.',
    prompt: 'Bekijk grafiek A (brede onderkant, smalle top). Wat is een belangrijk gevolg voor de regering van dat land?',
    options: [
      'Er zijn veel nieuwe scholen en banen voor jongeren nodig',
      'De regering moet honderden basisscholen sluiten wegens te weinig kinderen',
      'Het land bestaat bijna helemaal uit gepensioneerde ouderen',
      'De bevolking krimpt elk jaar heel snel',
    ],
    correctIndex: 0,
    hint: 'Kijk welke leeftijdsgroep in grafiek A verreweg het grootst is.',
    explanation:
      'Een brede basis betekent een hoog geboortecijfer en dus een zeer jonge bevolking. Dat vraagt om investeringen in onderwijs, gezondheidszorg voor kinderen en toekomstige werkgelegenheid.',
    isSample: true,
  },
  {
    id: 'bevolking-kader-2',
    topicId: 'bevolking',
    level: 'kader',
    type: 'multiple-choice',
    prompt: 'Waardoor groeit de bevolking van Nederland in de afgelopen jaren vooral?',
    options: [
      'Door een positief migratiesaldo (meer mensen komen naar Nederland dan er vertrekken)',
      'Doordat elk gezin gemiddeld vijf kinderen krijgt',
      'Doordat niemand meer ouder wordt dan 70 jaar',
      'Doordat er geen mensen meer emigreren uit Nederland',
    ],
    correctIndex: 0,
    hint: 'Bevolkingsgroei = natuurlijke groei (geboorte - sterfte) + migratiesaldo (immigratie - emigratie).',
    explanation:
      'In Nederland ligt het geboortecijfer laag, waardoor de natuurlijke groei klein is. De totale bevolking groeit vooral door het positieve migratiesaldo (meer immigratie dan emigratie).',
    isSample: true,
  },
  {
    id: 'bevolking-kader-3',
    topicId: 'bevolking',
    level: 'kader',
    type: 'true-false',
    prompt: 'Stelling: Suburbane woonwijken liggen vaak aan de rand van grote steden of in omliggende dorpen en trekken veel gezinnen aan die meer ruimte en groen willen.',
    correctAnswer: true,
    hint: 'Wat betekent "suburbanisatie"? Sub-urbaan = aan de rand / buiten de stad.',
    explanation:
      'Juist! Bij suburbanisatie trekken inwoners (vaak gezinnen) vanuit de drukke binnenstad naar ruimere woningen met tuinen in voorsteden of groeikernen.',
    isSample: true,
  },

  // =========================================================================
  // 4. BEVOLKING & RUIMTE — VMBO-GL/TL
  // =========================================================================
  {
    id: 'bevolking-gltl-1',
    topicId: 'bevolking',
    level: 'gl-tl',
    type: 'multiple-choice',
    diagramId: 'bevolkingspiramide',
    diagramCaption: 'Vergelijking van een piramidevorm (A) en een urn-/uivorm (B).',
    prompt:
      'Welk maatschappelijk probleem ontstaat bij een verschuiving richting grafiek B (sterke vergrijzing en ontgroening)?',
    options: [
      'De grijze druk neemt toe: een kleinere beroepsbevolking moet de AOW en zorg voor steeds meer ouderen opbrengen',
      'De beroepsbevolking groeit te snel waardoor er een overschot aan verpleegkundigen ontstaat',
      'Het geboortecijfer stijgt plotseling boven het sterftecijfer uit',
      'Er is geen behoefte meer aan aangepaste woningen of zorgvoorzieningen',
    ],
    correctIndex: 0,
    hint: 'Vergelijk het middendeel (werkenden 20-65) met de top (65+ ouderen).',
    explanation:
      'Bij vergrijzing en ontgroening stijgt het aandeel 65-plussers terwijl de groep werkenden (beroepsbevolking) kleiner wordt. Dat verhoogt de grijze druk en geeft personeelstekorten in de zorg.',
    isSample: true,
  },
  {
    id: 'bevolking-gltl-2',
    topicId: 'bevolking',
    level: 'gl-tl',
    type: 'drag-match',
    prompt: 'Koppel elk begrip uit de stadsgeografie aan de juiste omschrijving.',
    pairs: [
      { id: 'bg1', item: 'Verstedelijking (urbanisatie)', targetLabel: 'Het groeiende percentage mensen dat in steden woont' },
      { id: 'bg2', item: 'Gentrificatie', targetLabel: 'Een oude volkswijk wordt opgeknapt en trekt rijkere bewoners aan' },
      { id: 'bg3', item: 'Leefbaarheid', targetLabel: 'Mate waarin een buurt prettig, veilig en schoon is om te wonen' },
      { id: 'bg4', item: 'Segregatie', targetLabel: 'Groepen met verschillende inkomens of achtergronden wonen gescheiden in aparte wijken' },
    ],
    hint: 'Let op: gentrificatie zorgt vaak voor duurdere woningen en nieuwe koffietentjes; segregatie gaat over ruimtelijke scheiding.',
    explanation:
      'Steden veranderen voortdurend: door urbanisatie groeit de stad, bij gentrificatie stijgen huizenprijzen in opgeknapte wijken, en als groepen gescheiden wonen spreek je van segregatie.',
    isSample: true,
  },
  {
    id: 'bevolking-gltl-3',
    topicId: 'bevolking',
    level: 'gl-tl',
    type: 'multiple-choice',
    prompt:
      'Waarom ervaren inwoners van grote steden in ontwikkelingslanden (zoals Lagos of Jakarta) vaak problemen in zogenoemde "sloppenwijken" (informele wijken)?',
    options: [
      'Door snelle trek van platteland naar stad zijn er onvoldoende betaalbare huizen, schoon drinkwater en riolering',
      'Omdat deze steden door de VN verplicht zijn gebouwd zonder elektriciteit',
      'Omdat er te veel ruimte is en de wegen te breed zijn aangelegd',
      'Doordat bijna alle bewoners uit rijke wijken naar deze krottenwijken verhuizen',
    ],
    correctIndex: 0,
    hint: 'De bevolking groeit er sneller dan de gemeente huizen en voorzieningen kan bijbouwen.',
    explanation:
      'Door massale platteland-stadmigratie en hoge natuurlijke groei groeien megasteden in ontwikkelingslanden razendsnel. De overheid kan huisvesting, riolering en drinkwater niet bijbenen.',
    isSample: true,
  },

  // =========================================================================
  // 5. ARM, RIJK & GLOBALISERING — VMBO-BASIS
  // =========================================================================
  {
    id: 'glob-basis-1',
    topicId: 'globalisering',
    level: 'basis',
    type: 'multiple-choice',
    diagramId: 'wereldhandel-stromen',
    diagramCaption: 'Schematisch overzicht van producten die de wereld overgaan.',
    prompt: 'Wat zie je vaak bij de handel tussen armere en rijkere landen?',
    options: [
      'Armere landen verkopen goedkope grondstoffen (zoals cacao); rijkere landen maken er dure eindproducten van',
      'Armere landen maken alleen dure smartphones en verkopen die aan rijke landen',
      'Landen handelen helemaal niet meer met elkaar over zee',
    ],
    correctIndex: 0,
    hint: 'Kijk op het schema naar wat er van zuid naar noord gaat en andersom.',
    explanation:
      'Veel ontwikkelingslanden verkopen onbewerkte grondstoffen (cacao, koffie, ertsen). Rijke landen verwerken die tot dure eindproducten (chocolade, machines) en verdienen daar meer aan.',
    isSample: true,
  },
  {
    id: 'glob-basis-2',
    topicId: 'globalisering',
    level: 'basis',
    type: 'true-false',
    prompt: 'Stelling: Globalisering betekent dat landen, bedrijven en mensen over de hele wereld steeds meer met elkaar verbonden zijn.',
    correctAnswer: true,
    hint: 'Denk aan je kleding uit Azië, fruit uit Zuid-Amerika en internet over de hele wereld.',
    explanation:
      'Juist! Door sneller transport (containerschepen, vliegtuigen) en internet raken alle delen van de wereld steeds meer met elkaar verbonden. Dat noem je globalisering.',
    isSample: true,
  },
  {
    id: 'glob-basis-3',
    topicId: 'globalisering',
    level: 'basis',
    type: 'drag-match',
    prompt: 'Koppel elk begrip aan het juiste voorbeeld.',
    pairs: [
      { id: 'glb1', item: 'Grondstof', targetLabel: 'Katoen of cacaobonen rechtstreeks van de plantage' },
      { id: 'glb2', item: 'Eindproduct', targetLabel: 'Een kant-en-klare spijkerbroek of reep chocolade in de winkel' },
      { id: 'glb3', item: 'Fairtrade', targetLabel: 'Een eerlijke prijs zodat boeren een normaal loon verdienen' },
    ],
    hint: 'Een grondstof moet nog bewerkt worden; een eindproduct is klaar voor de klant.',
    explanation:
      'Grondstoffen worden uit de natuur gehaald, in fabrieken verwerkt tot eindproducten. Keurmerken zoals Fairtrade helpen boeren om een eerlijke prijs te krijgen.',
    isSample: true,
  },

  // =========================================================================
  // 5. ARM, RIJK & GLOBALISERING — VMBO-KADER
  // =========================================================================
  {
    id: 'glob-kader-1',
    topicId: 'globalisering',
    level: 'kader',
    type: 'multiple-choice',
    diagramId: 'wereldhandel-stromen',
    diagramCaption: 'Schematisch model van wereldwijde productieketens.',
    prompt: 'Waarom laten grote kleding- of elektronicabedrijven hun producten vaak maken in lagelonenlanden in Azië?',
    options: [
      'Omdat de lonen en productiekosten daar lager liggen, terwijl containerschepen de spullen goedkoop naar Europa brengen',
      'Omdat er in Europa geen elektriciteit is voor fabrieken',
      'Omdat kleding in Azië vanzelf op containerschepen groeit',
      'Omdat bedrijven in Europa geen reclame mogen maken',
    ],
    correctIndex: 0,
    hint: 'Bedrijven (multinationals) kijken waar ze het goedkoopst kunnen produceren.',
    explanation:
      'Multinationals verplaatsen fabrieken naar lagelonenlanden omdat arbeidskosten daar veel lager zijn. Door goedkoop zeetransport (containers) blijft het vervoer naar Europa rendabel.',
    isSample: true,
  },
  {
    id: 'glob-kader-2',
    topicId: 'globalisering',
    level: 'kader',
    type: 'multiple-choice',
    prompt: 'Welke combinatie van kenmerken past bij een land met een laag ontwikkelingspeil?',
    options: [
      'Laag bnp per inwoner, hoog analfabetisme en veel mensen werken in de landbouw',
      'Hoog bnp per inwoner, bijna iedereen kan lezen en veel werk in de dienstensector',
      'Hoge levensverwachting, veel ziekenhuizen en weinig kinderarbeid',
      'Veel hoogwaardige technologie-export en sterk vergrijsde bevolking',
    ],
    correctIndex: 0,
    hint: 'Kijk naar inkomen (bnp), onderwijs (analfabetisme) en de sector waarin mensen werken.',
    explanation:
      'In armere landen werken relatief veel mensen in de landbouw (primaire sector), is het gemiddeld inkomen (bnp/inwoner) laag en gaan minder kinderen lang naar school.',
    isSample: true,
  },
  {
    id: 'glob-kader-3',
    topicId: 'globalisering',
    level: 'kader',
    type: 'drag-order',
    prompt: 'Zet de stappen van de productieketen van een smartphone of T-shirt in de juiste volgorde.',
    correctOrder: [
      'Winning van grondstoffen (zoals katoen of zeldzame metalen)',
      'Verwerking tot onderdelen of stof in fabrieken',
      'Assemblage tot eindproduct in een lagelonenland',
      'Verkoop via winkels en webshops aan consumenten',
    ],
    hint: 'Begin bij de natuur (grondstof) en eindig bij de koper (consument).',
    explanation:
      'Een internationale productieketen begint bij de grondstofwinning, gaat via fabrieken en assemblage naar wereldwijd transport en verkoop in de winkel.',
    isSample: true,
  },

  // =========================================================================
  // 5. ARM, RIJK & GLOBALISERING — VMBO-GL/TL
  // =========================================================================
  {
    id: 'glob-gltl-1',
    topicId: 'globalisering',
    level: 'gl-tl',
    type: 'multiple-choice',
    diagramId: 'wereldhandel-stromen',
    diagramCaption: 'Schematische weergave van centrum, semi-periferie en periferie.',
    prompt:
      'In de wereldverdeling onderscheiden we centrumlanden, semi-periferie en periferie. Wat kenmerkt een land in de semi-periferie (zoals Brazilië of Vietnam)?',
    options: [
      'Snelle industriële groei en veel export van fabrieksgoederen, maar nog steeds grote verschillen tussen arm en rijk',
      'Het land exporteert uitsluitend onbewerkte bananen en heeft geen steden',
      'Alle inwoners hebben dezelfde hoge welvaart als in West-Europa',
      'Het land ligt volledig geïsoleerd en doet niet mee aan de wereldhandel',
    ],
    correctIndex: 0,
    hint: 'De semi-periferie zit economisch tussen de rijke centrumlanden en de armste periferie in.',
    explanation:
      'Landen in de semi-periferie (opkomende economieën) ontwikkelen veel industrie en trekken buitenlandse fabrieken aan, maar kennen vaak nog grote regionale en sociale ongelijkheid.',
    isSample: true,
  },
  {
    id: 'glob-gltl-2',
    topicId: 'globalisering',
    level: 'gl-tl',
    type: 'drag-match',
    prompt: 'Koppel elke economische term aan de juiste verklaring.',
    pairs: [
      { id: 'gg1', item: 'Ruilvoetverslechtering', targetLabel: 'Grondstoffen leveren steeds minder op vergeleken met dure eindproducten' },
      { id: 'gg2', item: 'Multinationale onderneming', targetLabel: 'Groot bedrijf met vestigingen en fabrieken in meerdere landen' },
      { id: 'gg3', item: 'Tertiaire sector', targetLabel: 'Banen in diensten zoals zorg, onderwijs, handel en transport' },
      { id: 'gg4', item: 'Brede welvaart', targetLabel: 'Kijkt niet alleen naar geld, maar ook naar gezondheid, scholing en milieu' },
    ],
    hint: 'Denk aan sectoren: primair = landbouw/mijnbouw, secundair = industrie, tertiair = diensten.',
    explanation:
      'Als landen vooral goedkope grondstoffen exporteren maar dure machines moeten importeren, ontstaat ruilvoetverslechtering. Brede welvaart meet meer dan alleen het bnp.',
    isSample: true,
  },
  {
    id: 'glob-gltl-3',
    topicId: 'globalisering',
    level: 'gl-tl',
    type: 'true-false',
    prompt:
      'Stelling: Het bruto binnenlands product (bnp) per inwoner laat precies zien of alle mensen in een land even rijk zijn.',
    correctAnswer: false,
    hint: 'Wat gebeurt er met een gemiddelde als één groep heel rijk is en de rest heel arm?',
    explanation:
      'Onjuist! Het bnp per inwoner is een gemiddelde en zegt niets over de inkomensverdeling. Een land met een hoog gemiddelde kan nog steeds grote armoede kennen (ongelijkheid).',
    isSample: true,
  },
];
