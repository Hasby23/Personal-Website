interface SkillsProps {
  skills: string[];
}

export function Skills({ skills }: SkillsProps) {
  return (
    <section id="skills" className="border-t border-[#E7DEC8] py-16 sm:py-20 dark:border-[#332922]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-[#29201B] sm:text-3xl dark:text-[#F5EFE6]">
            Skills
          </h2>
          <p className="mt-2 text-sm text-[#6B584C] dark:text-[#B8A89A]">
            Technologies and tools I work with to build projects.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-xl border border-[#E7DEC8] bg-[#F5EFE6] px-4 py-2 text-sm font-medium text-[#29201B] transition-all hover:-translate-y-0.5 hover:border-amber-600/50 hover:text-amber-800 dark:border-[#332922] dark:bg-[#1E1916] dark:text-[#F5EFE6] dark:hover:border-amber-400/50 dark:hover:text-amber-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
