import { EXAMPLE_VIDEOS, LESSON_FOLDERS, driveFolderUrl } from '../constants/resources';
import { useTranslation } from '../i18n/useTranslation';
import { InfoPageLayout } from './InfoPageLayout';
import { ExternalLink } from './ui/ExternalLink';

export function ResourcesPage() {
  const { t } = useTranslation();

  return (
    <InfoPageLayout title={t.resources.pageTitle}>
      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">{t.resources.lessonsHeading}</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-mm-ink">
          {LESSON_FOLDERS.map((lesson) => (
            <li key={lesson.id}>
              <ExternalLink href={driveFolderUrl(lesson.folderId)} className="underline">
                {t.resources.lessonLinkText(t.resources.lessonLabels[lesson.id])}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">
          {t.resources.exampleVideosHeading}
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-mm-ink">
          {EXAMPLE_VIDEOS.map((video) => (
            <li key={video.href}>
              <ExternalLink href={video.href} className="underline">
                {t.resources.videoTopics[video.id]}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>
    </InfoPageLayout>
  );
}
