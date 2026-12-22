import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import type { ProjectCategory } from '../types/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { ProjectCard } from '../components/ProjectCard';
import { RevealOnScroll } from '../components/RevealOnScroll';

const CATEGORIES: Array<'All Projects' | ProjectCategory> = [
  'All Projects',
  'Industrial Marketing',
  'Exhibitions',
  'Corporate Branding',
  'Product Catalogues',
  'Digital Campaigns',
  'Business Ventures',
  'Academic Projects',
];

export function ProjectsPage() {
  const {
    content: { projects, siteConfig },
  } = useSiteContent();
  const [selectedCategory, setSelectedCategory] = useState<
    'All Projects' | ProjectCategory
  >('All Projects');
  const [searchQuery, setSearchQuery] = useState('');

  const sections = siteConfig.sections!;
  const pp = sections.projectsPage;
  const seo = sections.seo;

  usePageMeta({
    title: seo.projectsTitle,
    description: seo.projectsDescription,
    keywords: 'Industrial Marketing Case Studies, Machinery Portfolio, Trade Exhibition Marketing, B2B Catalogues',
  });

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All Projects' ||
        project.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const searchableText = [
        project.title,
        project.client,
        project.category,
        project.year,
        project.shortDescription,
        project.overview,
        ...project.deliverables,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [projects, selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('All Projects');
    setSearchQuery('');
  };

  return (
    <div>
      {/* Header */}
      <section className="studio-cad-surface border-b border-slate-200 bg-[#F1F5F9] py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#2563EB]">
            {pp.eyebrow}
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0B1930] [text-wrap:balance] sm:text-4xl lg:text-5xl">
            {pp.headline}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#334155]">
            {pp.description}
          </p>
        </div>
      </section>

      {/* Search and Category Filtering */}
      <section className="border-b border-slate-200 bg-white py-6 sm:py-8">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="project-search" className="sr-only">
                Search projects by title, company, or deliverable
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={pp.searchPlaceholder}
                className="h-12 sm:h-11 w-full rounded-sm border border-slate-300 bg-white pl-10 pr-10 text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-slate-400 hover:text-[#0B1930]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <p className="text-xs font-medium tabular-nums text-slate-500">
              Showing {filteredProjects.length} of {projects.length} projects
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-5 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`min-h-[44px] sm:min-h-[40px] rounded-sm px-4 sm:px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'bg-[#0B1930] text-white'
                      : 'border border-slate-200 bg-[#F1F5F9] text-[#334155] hover:border-slate-300 hover:text-[#0B1930]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            ) : (
              <div className="border border-slate-200 bg-[#F1F5F9] p-10 text-center">
                <h2 className="font-display text-lg font-bold text-[#0B1930]">
                  No matching projects found
                </h2>
                <p className="mt-2 text-sm text-[#334155]">
                  Adjust your search keywords or select another category.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="industrial-btn-navy-3d mt-6 inline-flex min-h-[48px] sm:min-h-[42px] items-center justify-center rounded-sm bg-[#0B1930] px-6 py-2.5 text-sm sm:text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
