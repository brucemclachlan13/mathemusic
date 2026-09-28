export function driveFolderUrl(folderId: string): string {
  return `https://drive.google.com/drive/folders/${folderId}`;
}

// Lessons 4-7 intentionally share the same Google Drive folder ID
// (1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr) — carried over verbatim from the
// original PHP site, which had this duplication. Not a copy-paste bug here.
export const LESSON_FOLDERS: { label: string; folderId: string }[] = [
  { label: 'Initial and Final Activities', folderId: '121O-lgoi4m_e6M37bOZeVc3lcPv7ZCnO' },
  { label: 'Lesson 1', folderId: '1wx_t2D1ENFsqsaslducQXTJwKX3vNty8' },
  { label: 'Lesson 2', folderId: '1GfEKuYU-wMCWiQlPBMtLENYFBZa-wmk5' },
  { label: 'Lesson 3', folderId: '1r27vmNEectXVFwZhm9bL9MbKQzAIdHOJ' },
  { label: 'Lesson 4', folderId: '1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr' },
  { label: 'Lesson 5', folderId: '1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr' },
  { label: 'Lesson 6', folderId: '1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr' },
  { label: 'Lesson 7', folderId: '1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr' },
  { label: 'Lesson 8', folderId: '1KlUsYRQf75wnlx7FI5Ro5fwgOAhxWEd4' },
];

export const EXAMPLE_VIDEOS: { topic: string; href: string }[] = [
  {
    topic: 'Percussion Orchestra example',
    href: 'https://www.youtube.com/watch?v=11Yc5uvaY4E&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=6',
  },
  {
    topic: 'Animal River Crossing Song Demonstration',
    href: 'https://www.youtube.com/watch?v=ftI9zG_C3XA&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=1',
  },
  {
    topic: 'Example Triple Number Line Problem Solving 1',
    href: 'https://www.youtube.com/watch?v=VTdGNR_zPO8&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=3',
  },
  {
    topic: 'Example Triple Number Line Problem Solving 2',
    href: 'https://www.youtube.com/watch?v=EiIQ9iYO8WU&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=4&t=1s',
  },
  {
    // Source material's v= id is 10 chars (not the usual 11) — carried as-is, not "fixed".
    topic: 'Example Triple Number Line Problem Solving 3 (Bonus Question)',
    href: 'https://www.youtube.com/watch?v=yYYSP5N3SY&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=5',
  },
];
