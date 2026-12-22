import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProjectItem } from '../types/content';
import { ProjectMedia } from './ProjectMedia';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="industrial-card-3d group flex flex-col border border-slate-200 bg-white">
      <Link
        to={`/projects/${project.slug}`}
        className="block focus-visible:outline-2 focus-visible:outline-[#2563EB]"
      >
        <ProjectMedia
          src={project.thumbnail}
          alt={project.title}
          title={project.title}
          category={project.category}
          year={project.year}
          visualTheme={project.visualTheme}
          className="aspect-[4/3] border-b border-slate-200"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
          <span className="text-[#2563EB]">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.client}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#0B1930]">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#334155]">
          {project.shortDescription}
        </p>

        <div className="mt-5 border-t border-slate-100 pt-3.5">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 text-sm font-semibold text-[#0B1930] transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          >
            <span>View Case Study</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
