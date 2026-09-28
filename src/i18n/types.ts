import type { InstrumentId } from '../types/pattern';
import type { LessonId, VideoId } from '../constants/resources';

/**
 * Nested by domain, mirroring the component that owns each string.
 * Interpolated strings are typed as functions (not templates) so a locale
 * can restructure word order, not just substitute fragments into a fixed shape.
 */
export interface Translations {
  common: {
    headerImageAlt: string;
    backToMatheMusic: string;
    stepperDecrease: (label: string) => string;
    stepperIncrease: (label: string) => string;
    opensInNewTab: string;
  };
  transport: {
    play: string;
    stop: string;
    clear: string;
    loadingSounds: string;
  };
  grid: {
    barsLabel: string;
    beatsPerBarLabel: string;
    tapPrompt: string;
  };
  tempo: {
    label: string;
    display: (bpm: number) => string;
  };
  beatCell: {
    label: (args: {
      bar: number;
      beatsPerBar: number;
      beatIndex: number;
      numerator: number;
      denominator: number;
      isActive: boolean;
    }) => string;
  };
  instruments: {
    radiogroupLabel: string;
    names: Record<InstrumentId, string>;
  };
  library: {
    controls: {
      save: string;
      myPatterns: string;
      share: string;
      storageUnavailableNote: string;
    };
    saveDialog: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      overwriteWarning: (name: string) => string;
      atCapWarning: (max: number) => string;
      storageFullWarning: string;
      save: string;
      replace: string;
      /** Prefilled name when saving is triggered from the shared-pattern banner. */
      sharedPatternName: string;
    };
    list: {
      title: string;
      emptyState: string;
      summary: (args: { bars: number; beatsPerBar: number; bpm: number }) => string;
      load: string;
      rename: string;
      delete: string;
      confirmDelete: string;
      confirm: string;
      cancel: string;
      loadAria: (name: string) => string;
      renameAria: (name: string) => string;
      confirmRenameAria: (name: string) => string;
      cancelRenameAria: (name: string) => string;
      deleteAria: (name: string) => string;
      confirmDeleteAria: (name: string) => string;
      collisionWarning: (name: string) => string;
    };
  };
  share: {
    title: string;
    linkAria: string;
    manualCopyHint: string;
    copyLink: string;
    copied: string;
    shareEllipsis: string;
    shareTitle: string;
  };
  banner: {
    loaded: string;
    invalid: string;
    saveToMyPatterns: string;
    dismiss: string;
  };
  modal: {
    close: string;
  };
  footer: {
    play: string;
    about: string;
    resources: string;
    navAriaLabel: string;
    credit: string;
  };
  about: {
    pageTitle: string;
    intro1: string;
    intro2: string;
    intro3: string;
    quote: string;
    quoteCitation: string;
    sancpHeading: string;
    sancpIntro: string;
    /** Fixed at 4 so a locale can't silently drop or add an objective. */
    objectives: readonly [string, string, string, string];
    relatedLinksHeading: string;
    contactHeading: string;
    ccHeading: string;
    ccTextPrefix: string;
    ccLicenseLinkText: string;
    sancLogoAlt: string;
    ccLogoAlt: string;
  };
  resources: {
    pageTitle: string;
    lessonsHeading: string;
    exampleVideosHeading: string;
    lessonLinkText: (label: string) => string;
    lessonLabels: Record<LessonId, string>;
    videoTopics: Record<VideoId, string>;
  };
  language: {
    selectorLabel: string;
  };
}
