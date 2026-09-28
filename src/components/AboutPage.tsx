import { CC_LICENSE_URL, CONTACT_EMAIL, RELATED_LINKS } from '../constants/about';
import { useTranslation } from '../i18n/useTranslation';
import { InfoPageLayout } from './InfoPageLayout';
import { ExternalLink } from './ui/ExternalLink';

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <InfoPageLayout title={t.about.pageTitle}>
      <p className="text-sm leading-relaxed text-mm-ink">{t.about.intro1}</p>
      <p className="text-sm leading-relaxed text-mm-ink">{t.about.intro2}</p>
      <p className="text-sm leading-relaxed text-mm-ink">{t.about.intro3}</p>

      <blockquote className="border-l-4 border-mm-ink px-4 py-2 text-center text-sm italic text-mm-ink">
        <p>&quot;{t.about.quote}&quot;</p>
        <cite className="mt-2 block text-xs not-italic font-extrabold uppercase tracking-tight text-mm-muted">
          {t.about.quoteCitation}
        </cite>
      </blockquote>

      <section className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <img
          src="/images/sanc-logo.png"
          alt={t.about.sancLogoAlt}
          width={141}
          height={246}
          loading="lazy"
          className="h-auto w-24 flex-none sm:float-left sm:mr-4"
        />
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">{t.about.sancpHeading}</h2>
          <p className="text-sm leading-relaxed text-mm-ink">{t.about.sancpIntro}</p>
          <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-mm-ink">
            {t.about.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">{t.about.relatedLinksHeading}</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-mm-ink">
          {RELATED_LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href} className="underline">
                {link.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">{t.about.contactHeading}</h2>
        <p className="text-sm leading-relaxed text-mm-ink">
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">{t.about.ccHeading}</h2>
        <p className="text-sm leading-relaxed text-mm-ink">
          {t.about.ccTextPrefix}{' '}
          <ExternalLink href={CC_LICENSE_URL} className="underline">
            {t.about.ccLicenseLinkText}
          </ExternalLink>
          .
        </p>
        <img
          src="/images/cc-logo.png"
          alt={t.about.ccLogoAlt}
          width={2016}
          height={325}
          loading="lazy"
          className="h-auto w-48"
        />
      </section>
    </InfoPageLayout>
  );
}
