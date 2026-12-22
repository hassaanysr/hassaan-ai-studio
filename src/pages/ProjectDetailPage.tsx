import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Maximize2,
  Play,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { sanitizeSafeUrl } from '../lib/mediaUtils';
import { ProjectMedia } from '../components/ProjectMedia';
import { ProjectCard } from '../components/ProjectCard';
import { LightboxModal } from '../components/LightboxModal';

export function ProjectDetailPage() {
  const {
    content: { projects },
  } = useSiteContent();
  const { slug } = useParams<{ slug: string }>();
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;

  usePageMeta({
    title: project
      ? `${project.title} — Hassaan Yasir`
      : 'Project Not Found — Hassaan Yasir',
    description: project
      ? project.shortDescription
      : 'The requested project case study could not be found.',
  });

  if (!project) {
    return (
      <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="border border-slate-200 bg-[#F1F5F9] p-10 text-center">
          <h1 className="font-display text-2xl font-bold text-[#0B1930]">
            Project Case Study Not Found
          </h1>
          <p className="mt-3 text-sm text-[#334155]">
            The requested project URL does not match an entry in the portfolio library.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#0B1930] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Projects</span>
          </Link>
        </div>
      </section>
    );
  }

  const prevProject =
    projectIndex > 0 ? projects[projectIndex - 1] : projects[projects.length - 1];
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : projects[0];

  const relatedProjects = projects
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => {
      const aMatch = a.category === project.category ? 1 : 0;
      const bMatch = b.category === project.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 3);

  const safePdfCatalogueUrl = sanitizeSafeUrl(project.pdfCatalogueUrl, {
    allowPdfDataUrl: true,
  });
  const safeVideoUrl = sanitizeSafeUrl(project.videoUrl);
  const hasPdfCatalogue = Boolean(safePdfCatalogueUrl);
  const hasVideo = Boolean(safeVideoUrl);
  const isExternalEmbedVideo =
    hasVideo &&
    (safeVideoUrl.includes('youtube.com') ||
      safeVideoUrl.includes('youtu.be') ||
      safeVideoUrl.includes('vimeo.com'));

  return (
    <div>
      {/* Case Study Header */}
      <section className="border-b border-slate-200 bg-[#F1F5F9] py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
            <Link to="/projects" className="hover:text-[#0B1930]">
              Projects
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-[#0B1930]">{project.category}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#2563EB]">
                <span>{project.category}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="tabular-nums text-slate-600">{project.year}</span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1930] [text-wrap:balance] sm:text-4xl">
                {project.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#334155]">
                {project.shortDescription}
              </p>
            </div>

            <div className="border border-slate-200 bg-white p-6 lg:col-span-4">
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-slate-500">
                    Client or Organisation
                  </dt>
                  <dd className="mt-1 font-semibold text-[#0B1930]">
                    {project.client}
                  </dd>
                </div>
                <div className="border-t border-slate-100 pt-3">
                  <dt className="text-xs font-semibold text-slate-500">
                    Category
                  </dt>
                  <dd className="mt-1 text-[#334155]">{project.category}</dd>
                </div>
                <div className="border-t border-slate-100 pt-3">
                  <dt className="text-xs font-semibold text-slate-500">Year</dt>
                  <dd className="mt-1 tabular-nums text-[#334155]">
                    {project.year}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Media */}
      <section className="border-b border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden border border-slate-200">
            <ProjectMedia
              src={project.thumbnail}
              alt={project.title}
              title={project.title}
              category={project.category}
              year={project.year}
              visualTheme={project.visualTheme}
              className="aspect-[16/9] max-h-[520px] w-full"
              eager
            />
          </div>
        </div>
      </section>

      {/* Case Study Structured Content */}
      <section className="border-b border-slate-200 bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Main Narrative */}
            <div className="space-y-10 lg:col-span-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0B1930]">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#334155]">
                  {project.overview}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-8">
                <h2 className="font-display text-xl font-bold text-[#0B1930]">
                  Project Objectives
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#334155] sm:text-base">
                  {project.objectives.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#2563EB]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-8">
                <h2 className="font-display text-xl font-bold text-[#0B1930]">
                  My Role &amp; Responsibilities
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#334155] sm:text-base">
                  {project.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-8">
                <h2 className="font-display text-xl font-bold text-[#0B1930]">
                  Approach &amp; Execution
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#334155]">
                  {project.approach}
                </p>
              </div>

              {/* Optional Video Section */}
              {hasVideo && (
                <div className="border-t border-slate-200 pt-8">
                  <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#0B1930]">
                    <Play className="h-5 w-5 text-[#2563EB]" />
                    <span>Project Video</span>
                  </h2>
                  <div className="mt-4 aspect-video w-full overflow-hidden border border-slate-200 bg-[#0B1930]">
                    {isExternalEmbedVideo ? (
                      <iframe
                        src={safeVideoUrl}
                        title={`${project.title} video`}
                        allowFullScreen
                        className="h-full w-full"
                      />
                    ) : (
                      <video
                        controls
                        src={safeVideoUrl}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                </div>
              )}

              {/* Image Gallery */}
              {project.gallery && project.gallery.length > 0 && (
                <div className="border-t border-slate-200 pt-8">
                  <h2 className="font-display text-xl font-bold text-[#0B1930]">
                    Project Image Gallery
                  </h2>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {project.gallery.map((imgUrl, index) => (
                      <button
                        key={`${imgUrl}-${index}`}
                        type="button"
                        onClick={() => setLightboxImage(imgUrl)}
                        className="group relative aspect-[4/3] overflow-hidden border border-slate-200 bg-[#F1F5F9] text-left focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                      >
                        <img
                          src={imgUrl}
                          alt={`${project.title} gallery asset ${index + 1}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center bg-[#0B1930]/85 text-white">
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar: Deliverables, Results, PDF Catalogue */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-slate-200 bg-[#F1F5F9] p-6">
                <h2 className="font-display text-lg font-bold text-[#0B1930]">
                  Deliverables
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 bg-[#0B1930]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-[#0B1930]">
                  Verified Results &amp; Scope
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#334155]">
                  {project.verifiedResults.map((result) => (
                    <li key={result} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-slate-200 bg-white p-6">
                <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#0B1930]">
                  <FileText className="h-4 w-4 text-[#2563EB]" />
                  <span>PDF Catalogue</span>
                </h2>
                {hasPdfCatalogue ? (
                  <a
                    href={safePdfCatalogueUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center rounded-sm bg-[#0B1930] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                  >
                    Open PDF Catalogue
                  </a>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    Technical product catalogue PDF is available upon inquiry.
                  </p>
                )}
              </div>

              <div className="border border-slate-200 bg-[#0B1930] p-6 text-white">
                <h2 className="font-display text-base font-bold text-white">
                  Planning a Similar Initiative?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Discuss industrial marketing, exhibition communication, or catalogue production for your organisation.
                </p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center rounded-sm bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  Discuss a Project
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Previous & Next Project Navigation */}
      <section className="border-b border-slate-200 bg-[#F1F5F9] py-8">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group flex items-center gap-4 border border-slate-200 bg-white p-5 transition-colors hover:border-[#2563EB]"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-slate-400 transition-colors group-hover:text-[#2563EB]" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  Previous Project
                </p>
                <p className="mt-0.5 truncate font-display text-sm font-bold text-[#0B1930]">
                  {prevProject.title}
                </p>
              </div>
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-end gap-4 border border-slate-200 bg-white p-5 text-right transition-colors hover:border-[#2563EB]"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Next Project</p>
                <p className="mt-0.5 truncate font-display text-sm font-bold text-[#0B1930]">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition-colors group-hover:text-[#2563EB]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-5">
            <h2 className="font-display text-2xl font-bold text-[#0B1930]">
              Related Projects
            </h2>
            <Link
              to="/projects"
              className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              All Projects
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedProjects.map((rel) => (
              <ProjectCard key={rel.slug} project={rel} />
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        imageUrl={lightboxImage}
        caption={project.title}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
