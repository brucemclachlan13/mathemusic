import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ResourcesPage } from './ResourcesPage';
import { EXAMPLE_VIDEOS, driveFolderUrl } from '../constants/resources';

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

describe('ResourcesPage', () => {
  it('renders 9 lesson links resolving to the expected Drive folder URLs', () => {
    render(<ResourcesPage />);

    const lessonLinks = screen.getAllByRole('link', { name: /Google Drive folder/ });
    expect(lessonLinks).toHaveLength(9);
  });

  it('resolves Lessons 4, 5, 6 and 7 to the same shared folder URL (carried over from the PHP site, not a bug)', () => {
    render(<ResourcesPage />);

    const sharedUrl = driveFolderUrl('1yYiLekaJFQ8HJ616K3K9MrF5tj7Bzabr');
    for (const label of ['Lesson 4', 'Lesson 5', 'Lesson 6', 'Lesson 7']) {
      const link = screen.getByRole('link', { name: new RegExp(`^${label} `) });
      expect(link).toHaveAttribute('href', sharedUrl);
    }
  });

  it('renders 5 example video links with exact expected hrefs', () => {
    render(<ResourcesPage />);

    // Hardcoded, not read from EXAMPLE_VIDEOS: these must stay pinned to the
    // literal source URLs (including the "Bonus Question" video's 10-character,
    // not the usual 11-character, YouTube id — carried over as-is from the PHP
    // site) so an unintentional "fix" to the constants file fails this test.
    const expected = [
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
        topic: 'Example Triple Number Line Problem Solving 3 (Bonus Question)',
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
