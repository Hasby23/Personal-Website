import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectsProps {
  projects: Project[];
}

const INITIAL_COUNT = 4;
const LOAD_MORE_COUNT = 4;

export function Projects({ projects }: ProjectsProps) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const visibleProjects = projects.slice(0, visibleCount);
  const hasMore = visibleCount < projects.length;
  const isExpanded = visibleCount > INITIAL_COUNT;

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + LOAD_MORE_COUNT, projects.length));
  };

  const handleShowLess = () => {
    setVisibleCount(INITIAL_COUNT);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="projects" className="border-t border-[#E7DEC8] py-16 sm:py-20 dark:border-[#332922]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10">
          <h2 className="text-2xl font-bold tracking-tight text-[#29201B] sm:text-3xl dark:text-[#F5EFE6]">
            Projects
          </h2>
          <p className="mt-2 text-sm text-[#6B584C] dark:text-[#B8A89A]">
            Selected work I&apos;ve built. Click any card link to explore the source code on GitHub.
            {projects.length > INITIAL_COUNT && (
              <span className="ml-1 text-amber-700 dark:text-amber-400">
                Showing {visibleProjects.length} of {projects.length}.
              </span>
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {projects.length > INITIAL_COUNT && (
          <div className="mt-8 flex items-center justify-center gap-3">
            {hasMore && (
              <button
                type="button"
                onClick={handleShowMore}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-600/30 bg-amber-500/10 px-6 py-2.5 text-sm font-medium text-amber-800 transition-colors hover:bg-amber-600 hover:text-white dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300 dark:hover:bg-amber-500 dark:hover:text-[#14110F]"
              >
                Show More
                <ChevronDown className="h-4 w-4" />
              </button>
            )}

            {isExpanded && (
              <button
                type="button"
                onClick={handleShowLess}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E7DEC8] bg-[#F5EFE6] px-6 py-2.5 text-sm font-medium text-[#29201B] transition-colors hover:border-amber-600/50 hover:text-amber-800 dark:border-[#332922] dark:bg-[#1E1916] dark:text-[#F5EFE6] dark:hover:border-amber-400/50 dark:hover:text-amber-300"
              >
                Show Less
                <ChevronUp className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
