import { CC_LICENSE_URL, CONTACT_EMAIL, RELATED_LINKS, SANCP_OBJECTIVES } from '../constants/about';
import { InfoPageLayout } from './InfoPageLayout';
import { ExternalLink } from './ui/ExternalLink';

export function AboutPage() {
  return (
    <InfoPageLayout title="About MatheMusic">
      <p className="text-sm leading-relaxed text-mm-ink">
        MatheMusic is a research-based initiative which, in conjunction with the South African Numeracy Chair
        Project (SANCP), aims at integrating mathematics and music to support the teaching and learning of
        fractions at the primary school level. Such integration allows learners to have fun while &quot;composing&quot;
        musical lines and applying fractional reasoning to solve problems. The goal is to simultaneously support
        the specific curriculum aim of achieving deepened fractional understanding and the broader curriculum aim
        of recognising mathematics as a creative, elegant human activity, just as is music.
      </p>
      <p className="text-sm leading-relaxed text-mm-ink">
        MatheMusic&apos;s resources include templates, lesson plans and problem-solving activities for both
        teachers and learners.
      </p>
      <p className="text-sm leading-relaxed text-mm-ink">
        Explore the beauty that binds mathematics and music with this interactive website.
      </p>

      <blockquote className="border-l-4 border-mm-ink px-4 py-2 text-center text-sm italic text-mm-ink">
        <p>
          &quot;Music rhythms are mathematical patterns. When you hear a song and your body starts moving with it,
          your body is doing math.&quot;
        </p>
        <cite className="mt-2 block text-xs not-italic font-extrabold uppercase tracking-tight text-mm-muted">
          Kareem Abdul-Jabbar
        </cite>
      </blockquote>

      <section className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <img
          src="/images/sanc-logo.png"
          alt="South African Numeracy Chair Project logo"
          width={141}
          height={246}
          loading="lazy"
          className="h-auto w-24 flex-none sm:float-left sm:mr-4"
        />
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">
            About the South African Numeracy Chair Project (SANCP)
          </h2>
          <p className="text-sm leading-relaxed text-mm-ink">
            SANCP is a hub of mathematical activity, passion &amp; innovation that blends teacher &amp; learner
            numeracy development with research in mathematics education in Makhanda &amp; South Africa. The Chair
            focuses equally on research and development. Its four interrelated objectives are:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-mm-ink">
            {SANCP_OBJECTIVES.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">Related links</h2>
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
        <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">Contact us</h2>
        <p className="text-sm leading-relaxed text-mm-ink">
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-extrabold uppercase tracking-tight text-mm-ink">Creative Commons Attribution</h2>
        <p className="text-sm leading-relaxed text-mm-ink">
          All resources by The SANC Project at Rhodes University are licensed under a{' '}
          <ExternalLink href={CC_LICENSE_URL} className="underline">
            Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License
          </ExternalLink>
          .
        </p>
        <img
          src="/images/cc-logo.png"
          alt="Creative Commons Attribution-NonCommercial-ShareAlike 4.0 licence"
          width={2016}
          height={325}
          loading="lazy"
          className="h-auto w-48"
        />
      </section>
    </InfoPageLayout>
  );
}
