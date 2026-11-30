import { ExternalLink, Github } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7DEC8] bg-[#F5EFE6]/70 transition-all duration-300 hover:-translate-y-1 hover:border-amber-600/50 hover:shadow-lg hover:shadow-amber-900/5 dark:border-[#332922] dark:bg-[#1E1916] dark:hover:border-amber-400/40 dark:hover:shadow-amber-950/30">
      <div className="aspect-video w-full overflow-hidden border-b border-[#E7DEC8] bg-[#181310] dark:border-[#332922] dark:bg-[#14110F]">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold tracking-tight text-[#29201B] dark:text-[#F5EFE6]">
          {project.title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6B584C] dark:text-[#B8A89A]">
          {project.description}
        </p>

        <div className="mt-5 pt-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-amber-600/30 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-800 transition-colors hover:bg-amber-600 hover:text-white dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300 dark:hover:bg-amber-500 dark:hover:text-[#14110F]"
          >
            <Github className="h-4 w-4" />
            View on GitHub
            <ExternalLink className="h-3.5 w-3.5 opacity-75" />
          </a>
        </div>
      </div>
    </article>
  );
}
