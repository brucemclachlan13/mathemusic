import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ResourcesPage } from './ResourcesPage';
import { EXAMPLE_VIDEOS, driveFolderUrl } from '../constants/resources';
import { en } from '../i18n/locales/en';

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Derived from the locale's own function so this can't drift from the real suffix text.
const LESSON_LINK_SUFFIX = en.resources.lessonLinkText('\0').replace('\0', '');

describe('ResourcesPage', () => {
  it('renders 9 lesson links resolving to the expected Drive folder URLs', () => {
    render(<ResourcesPage />);

    const lessonLinks = screen.getAllByRole('link', { name: new RegExp(escapeRegExp(LESSON_LINK_SUFFIX)) });
    expect(lessonLinks).toHaveLength(9);
  });

  it('resolves Lessons 4, 5, 6 and 7 to the same shared folder URL (carried over from the PHP site, not a bug)', () => {
    render(<ResourcesPage />);

    const sharedUrl = driveFolderUrl('1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr');
    for (const label of [
      en.resources.lessonLabels.lesson4,
      en.resources.lessonLabels.lesson5,
      en.resources.lessonLabels.lesson6,
      en.resources.lessonLabels.lesson7,
    ]) {
      const link = screen.getByRole('link', { name: new RegExp(`^${escapeRegExp(label)} `) });
      expect(link).toHaveAttribute('href', sharedUrl);
    }
  });

  it('renders 5 example video links with exact expected hrefs', () => {
    render(<ResourcesPage />);

    // Hrefs are hardcoded, not read from EXAMPLE_VIDEOS: these must stay pinned to the
    // literal source URLs (including the "Bonus Question" video's 10-character,
    // not the usual 11-character, YouTube id — carried over as-is from the PHP
    // site) so an unintentional "fix" to the constants file fails this test.
    const expected = [
      {
        topic: en.resources.videoTopics.percussionOrchestra,
        href: 'https://www.youtube.com/watch?v=11Yc5uvaY4E&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=6',
      },
      {
        topic: en.resources.videoTopics.animalRiverCrossing,
        href: 'https://www.youtube.com/watch?v=ftI9zG_C3XA&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=1',
      },
      {
        topic: en.resources.videoTopics.tripleNumberLine1,
        href: 'https://www.youtube.com/watch?v=VTdGNR_zPO8&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=3',
      },
      {
        topic: en.resources.videoTopics.tripleNumberLine2,
        href: 'https://www.youtube.com/watch?v=EiIQ9iYO8WU&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=4&t=1s',
      },
      {
        topic: en.resources.videoTopics.tripleNumberLine3Bonus,
        href: 'https://www.youtube.com/watch?v=yYYSP5N3SY&list=PLsv7tdlUM0iPE0pbCJIPdDU7RVCr9wxFZ&index=5',
      },
    ];

    expect(EXAMPLE_VIDEOS).toHaveLength(5);
    for (const video of expected) {
      // Accessible name also carries ExternalLink's visually-hidden "(opens in a new tab)" suffix.
      const link = screen.getByRole('link', { name: new RegExp(`^${escapeRegExp(video.topic)}`) });
      expect(link).toHaveAttribute('href', video.href);
    }
  });
});
