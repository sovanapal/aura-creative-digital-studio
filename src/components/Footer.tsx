import { ArrowUp, Mail } from 'lucide-react';
import { CREATOR_CONTACT, CREATOR_PROFILE } from '../data/studioData';
import { GitHubIcon, ThreadsIcon } from './SocialIcons';

/**
 * Quiet editorial footer displaying creator credit, clickable GitHub & Email
 * links, Threads placeholder, section links, and back-to-top button.
 */
export function Footer() {
  const hasThreads = CREATOR_CONTACT.threadsUrl.trim().length > 0;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#373B2C] border-t border-[#F7F5E8]/15 text-[#DDE2C8]">
      <div className="mx-auto max-w-[1280px] px-6 py-10 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Creator Attribution */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-lg font-medium text-[#F7F5E8]">
              {CREATOR_PROFILE.brand}
            </span>
            <span aria-hidden="true" className="text-[#DDE2C8]/50">
              ·
            </span>
            <span className="text-xs text-[#F7F5E8]/90">
              Created by {CREATOR_PROFILE.name}
            </span>
            <span aria-hidden="true" className="text-[#DDE2C8]/50">
              ·
            </span>
            <span className="text-xs text-[#DDE2C8]/75">
              © 2027 {CREATOR_PROFILE.name}
            </span>
          </div>

          {/* Clickable Social & Contact Links */}
          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a
              href={CREATOR_CONTACT.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#F7F5E8] hover:text-[#DDE2C8] transition-colors"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>{CREATOR_CONTACT.githubLabel}</span>
            </a>

            <a
              href={CREATOR_CONTACT.emailHref}
              className="inline-flex items-center gap-1.5 text-[#F7F5E8] hover:text-[#DDE2C8] transition-colors"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{CREATOR_CONTACT.email}</span>
            </a>

            {hasThreads ? (
              <a
                href={CREATOR_CONTACT.threadsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F7F5E8] hover:text-[#DDE2C8] transition-colors"
              >
                <ThreadsIcon className="h-3.5 w-3.5" />
                <span>{CREATOR_CONTACT.threadsLabel}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[#DDE2C8]/65">
                <ThreadsIcon className="h-3.5 w-3.5" />
                <span>{CREATOR_CONTACT.threadsLabel} (soon)</span>
              </span>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-[#F7F5E8]/10 pt-6 text-xs">
          <div className="flex flex-wrap items-center gap-6">
            <a href="#about" className="hover:text-[#F7F5E8] transition-colors">
              About
            </a>
            <a href="#work" className="hover:text-[#F7F5E8] transition-colors">
              Work
            </a>
            <a
              href="#services"
              className="hover:text-[#F7F5E8] transition-colors"
            >
              Services
            </a>
            <a
              href="#process"
              className="hover:text-[#F7F5E8] transition-colors"
            >
              Process
            </a>
            <a
              href="#contact"
              className="hover:text-[#F7F5E8] transition-colors"
            >
              Contact
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#F7F5E8] hover:text-[#DDE2C8] transition-colors cursor-pointer"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
