import { useState } from 'react';
import { Check, Copy, Github, Linkedin } from 'lucide-react';
import type { PersonalInfo } from '../data/portfolio';

interface FooterProps {
  info: PersonalInfo;
}

export function Footer({ info }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(info.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${info.email}`;
    }
  };

  return (
    <footer id="contact" className="border-t border-[#E7DEC8] py-14 dark:border-[#332922]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 px-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#29201B] dark:text-[#F5EFE6]">
            Contact Me
          </h2>
          {/* <p className="mt-1 text-sm text-[#6B584C] dark:text-[#B8A89A]">
            Feel free to reach out for collaborations or just a friendly hello.
          </p> */}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E7DEC8] bg-[#F5EFE6] px-4 py-2 text-sm font-medium text-[#29201B] transition-colors hover:border-amber-600/50 hover:text-amber-800 dark:border-[#332922] dark:bg-[#1E1916] dark:text-[#F5EFE6] dark:hover:border-amber-400/50 dark:hover:text-amber-300"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                {info.email}
              </>
            )}
          </button>

          <a
            href={info.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7DEC8] bg-[#F5EFE6] text-[#29201B] transition-colors hover:border-amber-600/50 hover:text-amber-800 dark:border-[#332922] dark:bg-[#1E1916] dark:text-[#F5EFE6] dark:hover:border-amber-400/50 dark:hover:text-amber-300"
          >
            <Github className="h-4 w-4" />
          </a>

          {info.linkedinUrl && (
            <a
              href={info.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7DEC8] bg-[#F5EFE6] text-[#29201B] transition-colors hover:border-amber-600/50 hover:text-amber-800 dark:border-[#332922] dark:bg-[#1E1916] dark:text-[#F5EFE6] dark:hover:border-amber-400/50 dark:hover:text-amber-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-5xl px-6 text-xs text-[#6B584C]/80 dark:text-[#B8A89A]/70">
        &copy; {new Date().getFullYear()} {info.name}. Built with React &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
