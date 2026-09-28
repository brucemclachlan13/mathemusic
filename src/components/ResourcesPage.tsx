import { EXAMPLE_VIDEOS, LESSON_FOLDERS, driveFolderUrl } from '../constants/resources';
import { InfoPageLayout } from './InfoPageLayout';
import { ExternalLink } from './ui/ExternalLink';

export function ResourcesPage() {
  return (
    <InfoPageLayout title="Resources">
      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">Lessons</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-mm-ink">
          {LESSON_FOLDERS.map((lesson, index) => (
            <li key={`${lesson.label}-${index}`}>
              <ExternalLink href={driveFolderUrl(lesson.folderId)} className="underline">
                {lesson.label} — Google Drive folder
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">Example Videos</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-mm-ink">
          {EXAMPLE_VIDEOS.map((video) => (
            <li key={video.href}>
              <ExternalLink href={video.href} className="underline">
                {video.topic}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>
    </InfoPageLayout>
  );
}
