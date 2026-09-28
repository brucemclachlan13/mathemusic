import type { Translations } from '../types';

export const en: Translations = {
  common: {
    headerImageAlt: 'MatheMusic',
    backToMatheMusic: 'Back to MatheMusic',
    stepperDecrease: (label) => `Decrease ${label}`,
    stepperIncrease: (label) => `Increase ${label}`,
    opensInNewTab: ' (opens in a new tab)',
  },
  transport: {
    play: 'Play',
    stop: 'Stop',
    clear: 'Clear',
    loadingSounds: 'Loading sounds…',
  },
  grid: {
    barsLabel: 'Bars',
    beatsPerBarLabel: 'Beats per bar',
    tapPrompt: 'Tap beats below to build a rhythm, then press Play.',
  },
  tempo: {
    label: 'Tempo',
    display: (bpm) => `${bpm} BPM`,
  },
  beatCell: {
    label: ({ bar, beatsPerBar, beatIndex, numerator, denominator, isActive }) =>
      `Bar ${bar + 1} beat ${beatIndex + 1} of ${beatsPerBar}, ${numerator} ${
        denominator === 1 ? 'whole' : `${denominator}ths`
      }, ${isActive ? 'on' : 'off'}`,
  },
  instruments: {
    radiogroupLabel: 'Instrument',
    names: {
      clapping: 'Clapping',
      drums: 'Drums',
      'finger-piano': 'Finger Piano',
      'kudu-horn': 'Kudu Horn',
      maracas: 'Maracas',
    },
  },
  library: {
    controls: {
      save: 'Save',
      myPatterns: 'My Patterns',
      share: 'Share',
      storageUnavailableNote: "Saving isn't available in this browser mode",
    },
    saveDialog: {
      title: 'Save Pattern',
      nameLabel: 'Name',
      namePlaceholder: 'My rhythm',
      overwriteWarning: (name) => `A pattern called “${name}” already exists — saving will replace it.`,
      atCapWarning: (max) => `You can save up to ${max} patterns — delete one first.`,
      storageFullWarning: 'Storage is full — delete a saved pattern to free up space.',
      save: 'Save',
      replace: 'Replace Pattern',
      sharedPatternName: 'Shared pattern',
    },
    list: {
      title: 'My Patterns',
      emptyState: 'No saved patterns yet. Build a rhythm and tap Save.',
      summary: ({ bars, beatsPerBar, bpm }) =>
        `${bars} ${bars === 1 ? 'bar' : 'bars'} · ${beatsPerBar} ${beatsPerBar === 1 ? 'beat' : 'beats'} · ${bpm} BPM`,
      load: 'Load',
      rename: 'Rename',
      delete: 'Delete',
      confirmDelete: 'Confirm?',
      confirm: 'Confirm',
      cancel: 'Cancel',
      loadAria: (name) => `Load ${name}`,
      renameAria: (name) => `Rename ${name}`,
      confirmRenameAria: (name) => `Confirm rename of ${name}`,
      cancelRenameAria: (name) => `Cancel rename of ${name}`,
      deleteAria: (name) => `Delete ${name}`,
      confirmDeleteAria: (name) => `Confirm delete ${name}`,
      collisionWarning: (name) => `A pattern called “${name}” already exists.`,
    },
  },
  share: {
    title: 'Share Pattern',
    linkAria: 'Shareable link',
    manualCopyHint: 'Select the link above and copy it manually.',
    copyLink: 'Copy Link',
    copied: 'Copied!',
    shareEllipsis: 'Share…',
    shareTitle: 'MatheMusic pattern',
  },
  banner: {
    loaded: 'Loaded a shared pattern.',
    invalid: "That share link couldn't be read — starting with an empty grid.",
    saveToMyPatterns: 'Save to My Patterns',
    dismiss: 'Dismiss',
  },
  modal: {
    close: 'Close',
  },
  footer: {
    play: 'Play',
    about: 'About',
    resources: 'Resources',
    navAriaLabel: 'MatheMusic',
    credit: 'A research project with the South African Numeracy Chair Project, Rhodes University',
  },
  about: {
    pageTitle: 'About MatheMusic',
    intro1:
      'MatheMusic is a research-based initiative which, in conjunction with the South African Numeracy Chair ' +
      'Project (SANCP), aims at integrating mathematics and music to support the teaching and learning of ' +
      'fractions at the primary school level. Such integration allows learners to have fun while "composing" ' +
      'musical lines and applying fractional reasoning to solve problems. The goal is to simultaneously support ' +
      'the specific curriculum aim of achieving deepened fractional understanding and the broader curriculum aim ' +
      'of recognising mathematics as a creative, elegant human activity, just as is music.',
    intro2:
      "MatheMusic's resources include templates, lesson plans and problem-solving activities for both " +
      'teachers and learners.',
    intro3: 'Explore the beauty that binds mathematics and music with this interactive website.',
    quote:
      'Music rhythms are mathematical patterns. When you hear a song and your body starts moving with it, ' +
      'your body is doing math.',
    quoteCitation: 'Kareem Abdul-Jabbar',
    sancpHeading: 'About the South African Numeracy Chair Project (SANCP)',
    sancpIntro:
      'SANCP is a hub of mathematical activity, passion & innovation that blends teacher & learner ' +
      'numeracy development with research in mathematics education in Makhanda & South Africa. The Chair ' +
      'focuses equally on research and development. Its four interrelated objectives are:',
    objectives: [
      'To provide in-service support to primary school mathematics teachers',
      'To contribute to improving learner performance in primary schools through exposure to quality teaching and learning opportunities',
      'To research sustainable and practical solutions to the challenge of improving numeracy in schools',
      "To provide leadership in numeracy education, through increased dialogue around solutions for South Africa's mathematics education crisis",
    ],
    relatedLinksHeading: 'Related links',
    contactHeading: 'Contact us',
    ccHeading: 'Creative Commons Attribution',
    ccTextPrefix: 'All resources by The SANC Project at Rhodes University are licensed under a',
    ccLicenseLinkText: 'Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License',
    sancLogoAlt: 'South African Numeracy Chair Project logo',
    ccLogoAlt: 'Creative Commons Attribution-NonCommercial-ShareAlike 4.0 licence',
  },
  resources: {
    pageTitle: 'Resources',
    lessonsHeading: 'Lessons',
    exampleVideosHeading: 'Example Videos',
    lessonLinkText: (label) => `${label} — Google Drive folder`,
    lessonLabels: {
      initialFinal: 'Initial and Final Activities',
      lesson1: 'Lesson 1',
      lesson2: 'Lesson 2',
      lesson3: 'Lesson 3',
      lesson4: 'Lesson 4',
      lesson5: 'Lesson 5',
      lesson6: 'Lesson 6',
      lesson7: 'Lesson 7',
      lesson8: 'Lesson 8',
    },
    videoTopics: {
      percussionOrchestra: 'Percussion Orchestra example',
      animalRiverCrossing: 'Animal River Crossing Song Demonstration',
      tripleNumberLine1: 'Example Triple Number Line Problem Solving 1',
      tripleNumberLine2: 'Example Triple Number Line Problem Solving 2',
      tripleNumberLine3Bonus: 'Example Triple Number Line Problem Solving 3 (Bonus Question)',
    },
  },
  language: {
    selectorLabel: 'Language',
  },
};
