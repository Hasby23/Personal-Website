import { Moon, Sun } from 'lucide-react';

interface NavbarProps {
  name: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ name, isDark, onToggleTheme }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E7DEC8] bg-[#FDFBF7]/85 backdrop-blur-md transition-colors dark:border-[#332922] dark:bg-[#14110F]/85">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#about"
          className="text-lg font-semibold tracking-tight text-[#29201B] transition-colors hover:text-amber-700 dark:text-[#F5EFE6] dark:hover:text-amber-400"
        >
          {name}
          <span className="text-amber-600 dark:text-amber-400">.</span>
        </a>

        <nav className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 sm:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[#6B584C] transition-colors hover:text-amber-700 dark:text-[#B8A89A] dark:hover:text-amber-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7DEC8] bg-[#F5EFE6] text-[#29201B] transition-colors hover:border-amber-500/60 hover:text-amber-700 dark:border-[#332922] dark:bg-[#1E1916] dark:text-[#F5EFE6] dark:hover:border-amber-400/50 dark:hover:text-amber-400"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
