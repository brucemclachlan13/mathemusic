import type { Translations } from '../types';

// Best-guess AI/machine first-pass isiXhosa translation, pending review by a
// mother-tongue isiXhosa speaker and ideally a South African curriculum
// specialist. Judgement calls made here, flagged for that review:
// - fraction = iqhezu / pl. amaqhezu; numerator/denominator rendered as
//   inani elingentla / inani elingezantsi (literal "number above" / "number
//   below") — provisional, not confirmed curriculum terminology.
// - bar = ibha / pl. iibha; beat = isibetho / pl. izibetho — real noun-class
//   plurals (not "+s"), used in beatCell.label and library.list.summary.
// - beatCell.label's "${denominator}ths" has no clean generic isiXhosa
//   suffix, so it's rendered as a counted fraction phrase:
//   denominator === 1 ? 'iphelele' : `amaqhezu angu-${denominator}`.
// - "finger-piano" rendered as "Ipiyano yeminwe" (literal "piano of
//   fingers"); the loanword "iMbira" was the other option considered.
// - "kudu-horn" rendered as "Uphondo lwempofu" ("horn of the kudu", impofu
//   being the established Nguni term for the kudu antelope); "uphondo
//   lweKudu" (loanword) was the other option considered.
// - "maracas" kept as-is, a loanword in both languages.
// - "pattern" (as in a saved rhythm pattern) rendered as the working
//   loanword "ipatheni", absent a settled standard isiXhosa tech term.
// - "resources" (nav/page heading) rendered as "Izixhobo", a generic term;
//   a curriculum specialist may prefer more specific wording.
// - "Tempo" kept untranslated as a loanword, matching af.ts's treatment.
// - Short UI labels (transport.*, library.controls.*, footer.*) favour the
//   shortest defensible wording since isiXhosa strings tend to run longer
//   than English and risk wrapping in tight layouts.
// Organisation proper nouns (South African Numeracy Chair Project / SANCP,
// Rhodes University, Creative Commons, Google Drive) are left untranslated,
// same treatment as af.ts.
export const xh: Translations = {
  common: {
    headerImageAlt: 'MatheMusic',
    backToMatheMusic: 'Buyela kwi-MatheMusic',
    stepperDecrease: (label) => `Nciphisa ${label}`,
    stepperIncrease: (label) => `Yongeza ${label}`,
    opensInNewTab: ' (ivula kwithebhu entsha)',
  },
  transport: {
    play: 'Dlala',
    stop: 'Yima',
    clear: 'Sula',
    loadingSounds: 'Kulayishwa izandi…',
  },
  grid: {
    barsLabel: 'Iibha',
    beatsPerBarLabel: 'Izibetho ngebha',
    tapPrompt: 'Cofa izibetho ezingezantsi ukwakha isingqi, uze ucofe Dlala.',
  },
  tempo: {
    label: 'Tempo',
    display: (bpm) => `${bpm} BPM`,
  },
  beatCell: {
    // "${denominator}ths" has no clean generic isiXhosa suffix — rendered as a
    // counted fraction phrase instead; flagged for domain review.
    label: ({ bar, beatsPerBar, beatIndex, numerator, denominator, isActive }) =>
      `Ibha ${bar + 1} isibetho ${beatIndex + 1} kwi-${beatsPerBar}, ${numerator} ${
        denominator === 1 ? 'iphelele' : `amaqhezu angu-${denominator}`
      }, ${isActive ? 'sivuliwe' : 'sicimile'}`,
  },
  instruments: {
    radiogroupLabel: 'Isixhobo',
    names: {
      clapping: 'Ukuqhwaba',
      drums: 'Amagubu',
      'finger-piano': 'Ipiyano yeminwe',
      'kudu-horn': 'Uphondo lwempofu',
      maracas: 'Maracas',
    },
  },
  library: {
    controls: {
      save: 'Gcina',
      myPatterns: 'Iipatheni Zam',
      share: 'Yabelana',
      storageUnavailableNote: 'Ukugcina akufumaneki kolu hlobo lwesiphequluli',
    },
    saveDialog: {
      title: 'Gcina Ipatheni',
      nameLabel: 'Igama',
      namePlaceholder: 'Isingqi sam',
      overwriteWarning: (name) => `Ipatheni ebizwa “${name}” sele ikho — ukugcina kuya kuyibuyisela.`,
      atCapWarning: (max) => `Ungagcina ukuya kuma-${max} iipatheni — cima enye kuqala.`,
      storageFullWarning: 'Ivenkile yokugcina izele — cima ipatheni egciniweyo ukwenzela isithuba.',
      save: 'Gcina',
      replace: 'Beka Esikhundleni Kwepatheni',
      sharedPatternName: 'Ipatheni eyabelwanwe ngayo',
    },
    list: {
      title: 'Iipatheni Zam',
      emptyState: 'Akukabikho zipatheni zigciniweyo. Yakha isingqi uze ucofe Gcina.',
      // Noun-class plurals aren't a simple "+s": ibha -> iibha, isibetho -> izibetho.
      summary: ({ bars, beatsPerBar, bpm }) =>
        `${bars} ${bars === 1 ? 'ibha' : 'iibha'} · ${beatsPerBar} ${beatsPerBar === 1 ? 'isibetho' : 'izibetho'} · ${bpm} BPM`,
      load: 'Layisha',
      rename: 'Yenza Igama Elitsha',
      delete: 'Cima',
      confirmDelete: 'Qinisekisa?',
      confirm: 'Qinisekisa',
      cancel: 'Rhoxisa',
      loadAria: (name) => `Layisha ${name}`,
      renameAria: (name) => `Yenza igama elitsha le-${name}`,
      confirmRenameAria: (name) => `Qinisekisa ukuguqulwa kwegama le-${name}`,
      cancelRenameAria: (name) => `Rhoxisa ukuguqulwa kwegama le-${name}`,
      deleteAria: (name) => `Cima ${name}`,
      confirmDeleteAria: (name) => `Qinisekisa ukucinywa kwe-${name}`,
      collisionWarning: (name) => `Ipatheni ebizwa “${name}” sele ikho.`,
    },
  },
  share: {
    title: 'Yabelana Ngepatheni',
    linkAria: 'Ikhonkco elinokwabelwana',
    manualCopyHint: 'Khetha ikhonkco elingasentla uze ulikopishe ngokwakho.',
    copyLink: 'Kopisha Ikhonkco',
    copied: 'Kukopishiwe!',
    shareEllipsis: 'Yabelana…',
    shareTitle: 'Ipatheni ye-MatheMusic',
  },
  banner: {
    loaded: 'Kulayishwe ipatheni eyabelwanwe ngayo.',
    invalid: 'Elo khonkco lokwabelana alifundekanga — kuqalwa ngegridi engenanto.',
    saveToMyPatterns: 'Gcina kwiiPatheni Zam',
    dismiss: 'Cima',
  },
  modal: {
    close: 'Vala',
  },
  footer: {
    play: 'Dlala',
    about: 'Malunga',
    resources: 'Izixhobo',
    navAriaLabel: 'MatheMusic',
    credit: 'Iprojekthi yophando kunye ne-South African Numeracy Chair Project, iYunivesithi yaseRhodes',
  },
  about: {
    pageTitle: 'Malunga ne-MatheMusic',
    intro1:
      'I-MatheMusic yinyathelo elisekelwe kuphando, elisebenzisana ne-South African Numeracy Chair ' +
      'Project (SANCP), elijolise ekudibaniseni izibalo nomculo ukuxhasa ukufundisa nokufunda amaqhezu ' +
      'kwinqanaba lesikolo samabanga aphantsi. Olu dibaniso luvumela abafundi ukuba bonwabe ngelixa ' +
      '"beqamba" imigca yomculo baze basebenzise ukucinga ngamaqhezu ukusombulula iingxaki. Injongo ' +
      'kukuxhasa ngaxeshanye injongo ekhethekileyo yekharityhulam yokufumana ukuqonda okunzulu ' +
      'kwamaqhezu, kunye nenjongo ebanzi yekharityhulam yokuqonda izibalo njengomsebenzi wobuntu ' +
      'onobuchule nomhle, kanye njengomculo.',
    intro2:
      "Izixhobo ze-MatheMusic ziquka iitemplheythi, izicwangciso zezifundo kunye nemisebenzi " +
      'yokusombulula iingxaki kubo bobabini ootitshala nabafundi.',
    intro3: 'Hlola ubuhle obudibanisa izibalo nomculo kule webhusayithi enokusebenzisana.',
    quote:
      'Iingqi zomculo ziipatheni zezibalo. Xa usiva ingoma umzimba wakho uqale ukushukuma nayo, ' +
      'umzimba wakho wenza izibalo.',
    quoteCitation: 'Kareem Abdul-Jabbar',
    sancpHeading: 'Malunga ne-South African Numeracy Chair Project (SANCP)',
    sancpIntro:
      'I-SANCP yindawo ephithizelayo yemisebenzi yezibalo, uthando kunye nohlaziyo, edibanisa ' +
      'uphuhliso lokubala kootitshala nabafundi kunye nophando kwimfundo yezibalo eMakhanda ' +
      'naseMzantsi Afrika. Le Sihlalo igxile ngokulinganayo kuphando nophuhliso. Iinjongo zayo ezine ' +
      'ezinxulumeneyo zezi:',
    objectives: [
      'Ukubonelela ngenkxaso yasemsebenzini kootitshala bezibalo kwizikolo zamabanga aphantsi',
      'Ukunceda ekuphuculeni ukusebenza kwabafundi kwizikolo zamabanga aphantsi ngokubaveza ' +
        'kumathuba obume bokufundisa nokufunda okusemgangathweni',
      'Ukuphanda izisombululo ezizinzileyo nezisebenzayo kumngeni wokuphucula ukubala ezikolweni',
      "Ukubonelela ngobunkokeli kwimfundo yokubala, ngokwandisa incoko malunga nezisombululo " +
        "zengxaki yemfundo yezibalo eMzantsi Afrika",
    ],
    relatedLinksHeading: 'Amakhonkco Anxulumeneyo',
    contactHeading: 'Qhagamshelana Nathi',
    ccHeading: 'Imbekiselo yeCreative Commons',
    ccTextPrefix: 'Zonke izixhobo eziyilwe yi-The SANC Project e-Rhodes University zinikwe ilayisensi phantsi kwe',
    ccLicenseLinkText: 'Ilayisensi ye-Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International',
    sancLogoAlt: 'Ilogo ye-South African Numeracy Chair Project',
    ccLogoAlt: 'Ilayisensi ye-Creative Commons Attribution-NonCommercial-ShareAlike 4.0',
  },
  resources: {
    pageTitle: 'Izixhobo',
    lessonsHeading: 'Izifundo',
    exampleVideosHeading: 'Iividiyo Zomzekelo',
    lessonLinkText: (label) => `${label} — Ifolda ye-Google Drive`,
    lessonLabels: {
      initialFinal: 'Imisebenzi Yokuqala Neyokugqibela',
      lesson1: 'Isifundo 1',
      lesson2: 'Isifundo 2',
      lesson3: 'Isifundo 3',
      lesson4: 'Isifundo 4',
      lesson5: 'Isifundo 5',
      lesson6: 'Isifundo 6',
      lesson7: 'Isifundo 7',
      lesson8: 'Isifundo 8',
    },
    videoTopics: {
      percussionOrchestra: 'Umzekelo Weqela Lezixhobo Zokubetha',
      animalRiverCrossing: 'Umboniso Wengoma Yokuwela Umlambo Kwizilwanyana',
      tripleNumberLine1: 'Umzekelo Wokusombulula Ingxaki Yomgca Wamanani Ophindwe Kathathu 1',
      tripleNumberLine2: 'Umzekelo Wokusombulula Ingxaki Yomgca Wamanani Ophindwe Kathathu 2',
      tripleNumberLine3Bonus:
        'Umzekelo Wokusombulula Ingxaki Yomgca Wamanani Ophindwe Kathathu 3 (Umbuzo Owongezelweyo)',
    },
  },
  language: {
    selectorLabel: 'Ulwimi',
  },
};
