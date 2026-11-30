import type { Project } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" className="border-t border-[#E7DEC8] py-16 sm:py-20 dark:border-[#332922]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10">
          <h2 className="text-2xl font-bold tracking-tight text-[#29201B] sm:text-3xl dark:text-[#F5EFE6]">
            Projects
          </h2>
          <p className="mt-2 text-sm text-[#6B584C] dark:text-[#B8A89A]">
            Selected work I&apos;ve built. Click any card link to explore the source code on GitHub.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
