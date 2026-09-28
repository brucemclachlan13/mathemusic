export function driveFolderUrl(folderId: string): string {
  return `https://drive.google.com/drive/folders/${folderId}`;
}

export type LessonId =
  | 'initialFinal'
  | 'lesson1'
  | 'lesson2'
  | 'lesson3'
  | 'lesson4'
  | 'lesson5'
  | 'lesson6'
  | 'lesson7'
  | 'lesson8';

// Lessons 4-7 intentionally share the same Google Drive folder ID
// (1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr) — carried over verbatim from the
// original PHP site, which had this duplication. Not a copy-paste bug here.
// Labels live in the locale files (keyed by `id`); this file stays link data only.
export const LESSON_FOLDERS: { id: LessonId; folderId: string }[] = [
  { id: 'initialFinal', folderId: '121O-lgoi4m_e6M37bOZeVc3lcPv7ZCnO' },
  { id: 'lesson1', folderId: '1wx_t2D1ENFsqsaslducQXTJwKX3vNty8' },
  { id: 'lesson2', folderId: '1GfEKuYU-wMCWiQlPBMtLENYFBZa-wmk5' },
  { id: 'lesson3', folderId: '1r27vmNEectXVFwZhm9bL9MbKQzAIdHOJ' },
  { id: 'lesson4', folderId: '1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr' },
  { id: 'lesson5', folderId: '1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr' },
  { id: 'lesson6', folderId: '1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr' },
  { id: 'lesson7', folderId: '1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr' },
  { id: 'lesson8', folderId: '1KlUsYRQf75wnlx7FI5Ro5fwgOAhxWEd4' },
];

export type VideoId =
  | 'percussionOrchestra'
  | 'animalRiverCrossing'
  | 'tripleNumberLine1'
  | 'tripleNumberLine2'
  | 'tripleNumberLine3Bonus';

// Topics live in the locale files (keyed by `id`); this file stays link data only.
export const EXAMPLE_VIDEOS: { id: VideoId; href: string }[] = [
  {
    id: 'percussionOrchestra',
    href: 'https://www.youtube.com/watch?v=11Yc5uvaY4E&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=6',
  },
  {
    id: 'animalRiverCrossing',
    href: 'https://www.youtube.com/watch?v=ftI9zG_C3XA&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=1',
  },
  {
    id: 'tripleNumberLine1',
    href: 'https://www.youtube.com/watch?v=VTdGNR_zPO8&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=3',
  },
  {
    id: 'tripleNumberLine2',
    href: 'https://www.youtube.com/watch?v=EiIQ9iYO8WU&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=4&t=1s',
  },
  {
    // Source material's v= id is 10 chars (not the usual 11) — carried as-is, not "fixed".
    id: 'tripleNumberLine3Bonus',
    href: 'https://www.youtube.com/watch?v=yYYSP5N3SY&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=5',
  },
];
