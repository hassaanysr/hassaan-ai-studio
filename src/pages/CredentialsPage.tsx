import { useState } from 'react';
import {
  Award,
  Briefcase,
  Building,
  FileText,
  GraduationCap,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { resolveAssetUrl, sanitizeSafeUrl } from '../lib/mediaUtils';
import { LightboxModal } from '../components/LightboxModal';
import { RevealOnScroll } from '../components/RevealOnScroll';

export function CredentialsPage() {
  const {
    content: { credentials, siteConfig },
  } = useSiteContent();
  const [previewCert, setPreviewCert] = useState<{
    url: string;
    title: string;
  } | null>(null);

  const sections = siteConfig.sections!;
  const cp = sections.credentialsPage;
  const seo = sections.seo;

  usePageMeta({
    title: seo.credentialsTitle,
    description: seo.credentialsDescription,
    keywords: 'Hassaan Yasir Credentials, ITU Lahore, Google Meta Microsoft Certified, Trade Show Experience',
  });

  return (
    <div>
      {/* Header */}
      <section className="studio-cad-surface border-b border-slate-200 bg-[#F1F5F9] py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#2563EB]">
            {cp.eyebrow}
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0B1930] [text-wrap:balance] sm:text-4xl lg:text-5xl">
            {cp.headline}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#334155]">
            {cp.description}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] space-y-14 px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* University Education */}
        <RevealOnScroll>
          <section>
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
              <GraduationCap className="h-5 w-5 text-[#2563EB]" />
              <h2 className="font-display text-2xl font-bold text-[#0B1930]">
                University Education
              </h2>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6">
              {credentials.education.map((edu) => (
                <div
                  key={edu.id}
                  className="industrial-card-3d border border-slate-200 bg-white p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#2563EB]">
                      {edu.status} · {edu.location}
                    </p>
                    {sanitizeSafeUrl(edu.certificateFile, { allowPdfDataUrl: true }) && (
                      <a
                        href={sanitizeSafeUrl(edu.certificateFile, { allowPdfDataUrl: true })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1930] hover:text-[#2563EB]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>View Academic Document</span>
                      </a>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0B1930]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-600">
                    {edu.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {edu.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        {/* Professional Certifications & Certificate Gallery */}
        <RevealOnScroll>
          <section>
            <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#2563EB]" />
                <h2 className="font-display text-2xl font-bold text-[#0B1930]">
                  Professional Certifications &amp; Certificate Gallery
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                Verified Professional Credentials &amp; Learning Records
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {credentials.certifications.map((cert) => {
                const resolvedImg = resolveAssetUrl(cert.certificateImage);
                const hasImage = Boolean(resolvedImg);
                const safeCertPdf = sanitizeSafeUrl(cert.certificatePdf, {
                  allowPdfDataUrl: true,
                });
                const hasPdf = Boolean(safeCertPdf);

                return (
                  <article
                    key={cert.id}
                    className="industrial-card-3d flex flex-col justify-between border border-slate-200 bg-white"
                  >
                    {hasImage ? (
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewCert({
                            url: resolvedImg,
                            title: `${cert.provider} — ${cert.title}`,
                          })
                        }
                        className="group relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-[#F1F5F9]"
                      >
                        <img
                          src={resolvedImg}
                          alt={`${cert.provider} certificate`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center bg-[#0B1930]/85 text-white">
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    ) : (
                      <div className="flex aspect-[4/3] flex-col justify-between border-b border-slate-200 bg-[#F1F5F9] p-5">
                        <span className="font-display text-xs font-bold text-[#2563EB]">
                          {cert.provider}
                        </span>
                        <div>
                          <p className="font-display text-sm font-bold text-[#0B1930]">
                            Verified Credential Record
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Document preview pending upload
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-semibold text-[#2563EB]">
                        {cert.provider} · {cert.status}
                      </p>
                      <h3 className="mt-1.5 font-display text-base font-bold text-[#0B1930]">
                        {cert.title}
                      </h3>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-[#334155]">
                        {cert.description}
                      </p>
                      {hasPdf && (
                        <div className="mt-4 border-t border-slate-100 pt-3">
                          <a
                            href={safeCertPdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1930] hover:text-[#2563EB]"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            <span>Open Certificate PDF</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </RevealOnScroll>

        {/* Industrial Experience */}
        <RevealOnScroll>
          <section>
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
              <Briefcase className="h-5 w-5 text-[#2563EB]" />
              <h2 className="font-display text-2xl font-bold text-[#0B1930]">
                Industrial Experience
              </h2>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {credentials.industrialExperience.map((exp) => (
                <div
                  key={exp.id}
                  className="industrial-card-3d border border-slate-200 bg-white p-6 sm:p-7"
                >
                  <p className="text-xs font-semibold text-[#2563EB]">
                    {exp.duration}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B1930]">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-slate-600">
                    {exp.organisation}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {exp.scope}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        {/* Exhibition Participation */}
        <RevealOnScroll>
          <section>
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
              <Building className="h-5 w-5 text-[#2563EB]" />
              <h2 className="font-display text-2xl font-bold text-[#0B1930]">
                Exhibition Participation
              </h2>
            </div>
            <div className="mt-6 divide-y divide-slate-200 border border-slate-200">
              {credentials.exhibitions.map((exh) => (
                <div
                  key={exh.id}
                  className="grid grid-cols-1 gap-4 bg-white p-6 sm:grid-cols-12"
                >
                  <div className="sm:col-span-4">
                    <p className="font-display text-xs font-semibold tabular-nums text-[#2563EB]">
                      {exh.year} · {exh.location}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-[#0B1930]">
                      {exh.name}
                    </h3>
                  </div>
                  <div className="sm:col-span-8">
                    <p className="text-sm leading-relaxed text-[#334155]">
                      {exh.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        {/* Academic Achievements */}
        <RevealOnScroll>
          <section>
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
              <Award className="h-5 w-5 text-[#2563EB]" />
              <h2 className="font-display text-2xl font-bold text-[#0B1930]">
                Academic &amp; Competition Achievements
              </h2>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {credentials.academicAchievements.map((ach) => (
                <div
                  key={ach.id}
                  className="industrial-card-3d border border-slate-200 bg-[#F1F5F9] p-6 sm:p-8"
                >
                  <p className="text-xs font-semibold tabular-nums text-[#2563EB]">
                    {ach.organisation} · {ach.year}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0B1930]">
                    {ach.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        {/* Entrepreneurship & Leadership */}
        <RevealOnScroll>
          <section>
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
              <Award className="h-5 w-5 text-[#2563EB]" />
              <h2 className="font-display text-2xl font-bold text-[#0B1930]">
                Entrepreneurship &amp; Leadership
              </h2>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {credentials.entrepreneurship.map((item) => (
                <div
                  key={item.id}
                  className="industrial-card-3d border border-slate-200 bg-white p-6 sm:p-8"
                >
                  <p className="text-xs font-semibold tabular-nums text-[#2563EB]">
                    {item.period}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0B1930]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>
      </div>

      <LightboxModal
        imageUrl={previewCert?.url || null}
        caption={previewCert?.title}
        onClose={() => setPreviewCert(null)}
      />
    </div>
  );
}
