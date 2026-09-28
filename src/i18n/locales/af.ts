import type { Translations } from '../types';

// Best-effort first pass at Afrikaans wording, pending domain review by a
// South African curriculum specialist / mother-tongue speaker. Maths terms
// use real SA curriculum vocabulary (breuk = fraction, teller/noemer =
// numerator/denominator, maat = bar, slag = beat) rather than dictionary
// calques. "Finger Piano" is rendered as "Duimklavier" (a real Afrikaans
// term for the thumb piano/mbira) rather than a literal word-for-word
// translation — "Mbira" was the other option considered. "Maracas" is kept
// as-is, being a loanword in both languages. Organisation proper nouns
// (South African Numeracy Chair Project / SANCP, Creative Commons) are left
// untranslated, same treatment as the URLs/email in constants/about.ts,
// since no confirmed official Afrikaans org name is available.
export const af: Translations = {
  common: {
    headerImageAlt: 'MatheMusic',
    backToMatheMusic: 'Terug na MatheMusic',
    stepperDecrease: (label) => `Verminder ${label}`,
    stepperIncrease: (label) => `Vermeerder ${label}`,
    opensInNewTab: " (open in 'n nuwe oortjie)",
  },
  transport: {
    play: 'Speel',
    stop: 'Stop',
    clear: 'Maak skoon',
    loadingSounds: 'Klanke word gelaai…',
  },
  grid: {
    barsLabel: 'Mate',
    beatsPerBarLabel: 'Slae per maat',
    tapPrompt: "Tik op die slae hieronder om 'n ritme te bou, druk dan Speel.",
  },
  tempo: {
    label: 'Tempo',
    display: (bpm) => `${bpm} BPM`,
  },
  beatCell: {
    // "${denominator}des" is a generic (non-idiomatic) rendering of "4ths" style
    // fraction suffixes — a real Afrikaans locale would use "vierdes"/"agstes" etc.
    // per denominator; flagged for domain review.
    label: ({ bar, beatsPerBar, beatIndex, numerator, denominator, isActive }) =>
      `Maat ${bar + 1} slag ${beatIndex + 1} van ${beatsPerBar}, ${numerator} ${
        denominator === 1 ? 'heel' : `${denominator}des`
      }, ${isActive ? 'aan' : 'af'}`,
  },
  instruments: {
    radiogroupLabel: 'Instrument',
    names: {
      clapping: 'Handeklap',
      drums: 'Tromme',
      'finger-piano': 'Duimklavier',
      'kudu-horn': 'Koedoehoring',
      maracas: 'Maracas',
    },
  },
  library: {
    controls: {
      save: 'Stoor',
      myPatterns: 'My Patrone',
      share: 'Deel',
      storageUnavailableNote: 'Stoor is nie beskikbaar in hierdie blaaier-modus nie',
    },
    saveDialog: {
      title: 'Stoor Patroon',
      nameLabel: 'Naam',
      namePlaceholder: 'My ritme',
      overwriteWarning: (name) =>
        `'n Patroon genaamd “${name}” bestaan reeds — as jy stoor, sal dit dit vervang.`,
      atCapWarning: (max) => `Jy kan tot ${max} patrone stoor — verwyder eers een.`,
      storageFullWarning: "Stoorspasie is vol — verwyder 'n gestoorde patroon om plek te maak.",
      save: 'Stoor',
      replace: 'Vervang Patroon',
      sharedPatternName: 'Gedeelde patroon',
    },
    list: {
      title: 'My Patrone',
      emptyState: "Nog geen gestoorde patrone nie. Bou 'n ritme en druk Stoor.",
      // Afrikaans plurals aren't a simple "+s": maat -> mate, slag -> slae.
      summary: ({ bars, beatsPerBar, bpm }) =>
        `${bars} ${bars === 1 ? 'maat' : 'mate'} · ${beatsPerBar} ${beatsPerBar === 1 ? 'slag' : 'slae'} · ${bpm} BPM`,
      load: 'Laai',
      rename: 'Hernoem',
      delete: 'Verwyder',
      confirmDelete: 'Bevestig?',
      confirm: 'Bevestig',
      cancel: 'Kanselleer',
      loadAria: (name) => `Laai ${name}`,
      renameAria: (name) => `Hernoem ${name}`,
      confirmRenameAria: (name) => `Bevestig hernoeming van ${name}`,
      cancelRenameAria: (name) => `Kanselleer hernoeming van ${name}`,
      deleteAria: (name) => `Verwyder ${name}`,
      confirmDeleteAria: (name) => `Bevestig verwydering van ${name}`,
      collisionWarning: (name) => `'n Patroon genaamd “${name}” bestaan reeds.`,
    },
  },
  share: {
    title: 'Deel Patroon',
    linkAria: 'Deelbare skakel',
    manualCopyHint: 'Kies die skakel hierbo en kopieer dit self.',
    copyLink: 'Kopieer Skakel',
    copied: 'Gekopieer!',
    shareEllipsis: 'Deel…',
    shareTitle: 'MatheMusic-patroon',
  },
  banner: {
    loaded: "'n Gedeelde patroon is gelaai.",
    invalid: "Daardie deelskakel kon nie gelees word nie — begin met 'n leë rooster.",
    saveToMyPatterns: 'Stoor by My Patrone',
    dismiss: 'Maak toe',
  },
  modal: {
    close: 'Maak toe',
  },
  footer: {
    play: 'Speel',
    about: 'Oor',
    resources: 'Hulpbronne',
    navAriaLabel: 'MatheMusic',
    credit: "'n Navorsingsprojek saam met die South African Numeracy Chair Project, Rhodes Universiteit",
  },
  about: {
    pageTitle: 'Oor MatheMusic',
    intro1:
      "MatheMusic is 'n navorsingsgebaseerde inisiatief wat, saam met die South African Numeracy Chair " +
      'Project (SANCP), daarop gemik is om wiskunde en musiek te integreer om die onderrig en leer van breuke ' +
      'op laerskoolvlak te ondersteun. Hierdie integrasie laat leerders toe om pret te hê terwyl hulle ' +
      'musieklyne "komponeer" en breukredenering toepas om probleme op te los. Die doel is om gelyktydig die ' +
      'spesifieke kurrikulumdoelwit van verdiepte breukbegrip te ondersteun, sowel as die breër ' +
      "kurrikulumdoelwit om wiskunde te erken as 'n kreatiewe, elegante menslike aktiwiteit — net soos musiek.",
    intro2:
      'MatheMusic se hulpbronne sluit sjablone, lesplanne en probleemoplossingsaktiwiteite vir beide ' +
      'onderwysers en leerders in.',
    intro3: 'Ontdek die skoonheid wat wiskunde en musiek verbind met hierdie interaktiewe webwerf.',
    quote:
      "Musiekritmes is wiskundige patrone. Wanneer jy 'n liedjie hoor en jou liggaam saam daarmee begin " +
      'beweeg, doen jou liggaam wiskunde.',
    quoteCitation: 'Kareem Abdul-Jabbar',
    sancpHeading: 'Oor die South African Numeracy Chair Project (SANCP)',
    sancpIntro:
      "SANCP is 'n spilpunt van wiskundige aktiwiteit, passie en innovasie wat onderwyser- en " +
      'leerder-syfervaardigheidsontwikkeling kombineer met navorsing in wiskunde-onderwys in Makhanda en ' +
      'Suid-Afrika. Die Leerstoel fokus ewe veel op navorsing en ontwikkeling. Sy vier verwante doelwitte is:',
    objectives: [
      'Om indiensopleidingsteun aan laerskool-wiskunde-onderwysers te bied',
      'Om by te dra tot die verbetering van leerderprestasie in laerskole deur blootstelling aan ' +
        'gehalte-onderrig- en leergeleenthede',
      'Om volhoubare en praktiese oplossings te ondersoek vir die uitdaging om syfervaardigheid in skole te ' +
        'verbeter',
      'Om leierskap in syfervaardigheidsonderwys te bied, deur verhoogde dialoog oor oplossings vir ' +
        "Suid-Afrika se wiskunde-onderwyskrisis",
    ],
    relatedLinksHeading: 'Verwante skakels',
    contactHeading: 'Kontak ons',
    ccHeading: 'Creative Commons-toeskrywing',
    ccTextPrefix: "Alle hulpbronne deur The SANC Project by Rhodes Universiteit word gelisensieer onder 'n",
    ccLicenseLinkText: 'Creative Commons Erkenning-NieKommersieel-DeelGelyk 4.0 Internasionale Lisensie',
    sancLogoAlt: 'South African Numeracy Chair Project-logo',
    ccLogoAlt: 'Creative Commons Erkenning-NieKommersieel-DeelGelyk 4.0-lisensie',
  },
  resources: {
    pageTitle: 'Hulpbronne',
    lessonsHeading: 'Lesse',
    exampleVideosHeading: "Voorbeeldvideo's",
    lessonLinkText: (label) => `${label} — Google Drive-vouer`,
    lessonLabels: {
      initialFinal: 'Aanvangs- en Afsluitingsaktiwiteite',
      lesson1: 'Les 1',
      lesson2: 'Les 2',
      lesson3: 'Les 3',
      lesson4: 'Les 4',
      lesson5: 'Les 5',
      lesson6: 'Les 6',
      lesson7: 'Les 7',
      lesson8: 'Les 8',
    },
    videoTopics: {
      percussionOrchestra: 'Perkussie-orkes voorbeeld',
      animalRiverCrossing: 'Diere se Rivieroorsteek-lied Demonstrasie',
      tripleNumberLine1: 'Voorbeeld Drievoudige Getallelyn Probleemoplossing 1',
      tripleNumberLine2: 'Voorbeeld Drievoudige Getallelyn Probleemoplossing 2',
      tripleNumberLine3Bonus: 'Voorbeeld Drievoudige Getallelyn Probleemoplossing 3 (Bonusvraag)',
    },
  },
  language: {
    selectorLabel: 'Taal',
  },
};
