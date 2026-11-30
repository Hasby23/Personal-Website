import { ArrowDown, Github } from 'lucide-react';
import type { PersonalInfo } from '../data/portfolio';

interface HeroProps {
  info: PersonalInfo;
}

export function Hero({ info }: HeroProps) {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl dark:bg-amber-500/10"
      />

      <div className="relative mx-auto flex max-w-5xl flex-col-reverse items-center gap-10 px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex-1 text-center md:text-left">
          <span className="inline-block rounded-full border border-amber-600/25 bg-amber-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300">
            {info.role}
          </span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#29201B] sm:text-5xl dark:text-[#F5EFE6]">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-amber-700 to-orange-600 bg-clip-text text-transparent dark:from-amber-300 dark:to-amber-500">
              {info.name}
            </span>
          </h1>

          <p className="mt-4 text-lg font-medium text-[#4A3B32] dark:text-[#DFD3C5]">
            {info.tagline}
          </p>

          <p className="mt-4 max-w-2xl leading-relaxed text-[#6B584C] dark:text-[#B8A89A]">
            {info.about}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500/50 dark:bg-amber-500 dark:text-[#14110F] dark:hover:bg-amber-400"
            >
              View Projects
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href={info.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#E7DEC8] bg-[#F5EFE6] px-5 py-2.5 text-sm font-semibold text-[#29201B] transition-colors hover:border-amber-600/50 hover:text-amber-800 dark:border-[#332922] dark:bg-[#1E1916] dark:text-[#F5EFE6] dark:hover:border-amber-400/50 dark:hover:text-amber-300"
            >
              <Github className="h-4 w-4" />
              GitHub Profile
            </a>
          </div>
        </div>

        <div className="shrink-0">
          <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-amber-600/30 bg-[#F5EFE6] p-1.5 shadow-lg sm:h-48 sm:w-48 dark:border-amber-400/30 dark:bg-[#1E1916]">
            <img
              src={info.avatarUrl}
              alt={`${info.name} profile`}
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
