import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { personalInfo, projects, skills } from './data/portfolio';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    return localStorage.getItem('theme') !== 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#29201B] transition-colors duration-300 dark:bg-[#14110F] dark:text-[#F5EFE6]">
      <Navbar
        name={personalInfo.name}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main>
        <Hero info={personalInfo} />
        <Skills skills={skills} />
        <Projects projects={projects} />
      </main>

      <Footer info={personalInfo} />
    </div>
  );
}
