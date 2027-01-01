import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CREATOR_CONTACT } from '../data/studioData';

interface NavbarProps {
  onNavigateContact: () => void;
}

const NAV_LINKS = [
  { number: '01', label: 'About', href: '#about' },
  { number: '02', label: 'Work', href: '#work' },
  { number: '03', label: 'Services', href: '#services' },
  { number: '04', label: 'Process', href: '#process' },
];

/**
 * Sticky single-row navigation bar following a clean three-zone layout:
 * Wordmark — Navigation links — Primary CTA.
 * Includes a whisper-thin scroll progress hairline and a polished mobile drawer.
 */
export function Navbar({ onNavigateContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0);

      const scrollOffset = y + 140;
      let current = '';
      for (const link of NAV_LINKS) {
        const id = link.href.slice(1);
        const section = document.getElementById(id);
        if (section && section.offsetTop <= scrollOffset) {
          current = link.href;
        }
      }
      setActiveSection(current);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Prevent background scrolling while mobile menu drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileMenuOpen]);

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#F7F5E8]/95 backdrop-blur-md border-b border-[#D5D7C6]'
            : 'bg-[#F7F5E8] border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={handleMobileLinkClick}
            className="font-display text-2xl font-semibold tracking-tight text-[#373B2C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#858B58]"
          >
            AURA
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5A5F4C]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`studio-link-underline whitespace-nowrap shrink-0 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#858B58] ${
                    isActive
                      ? 'text-[#373B2C] studio-link-active'
                      : 'text-[#5A5F4C] hover:text-[#373B2C]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateContact();
              }}
              className="hidden md:inline-flex items-center justify-center rounded-full bg-[#373B2C] px-5 py-2.5 text-sm font-medium text-[#F7F5E8] transition-colors duration-200 hover:bg-[#595E36] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#858B58]"
            >
              Start a project
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#D5D7C6] text-[#373B2C] hover:bg-[#EFECE0] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Whisper-thin scroll progress indicator */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent overflow-hidden"
        >
          <div
            className="h-full w-full origin-left bg-[#858B58] transition-transform duration-100 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      {/* Mobile Navigation Overlay & Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-30 md:hidden">
          {/* Backdrop scrim */}
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-[#373B2C]/35 backdrop-blur-[2px]"
          />

          {/* Slide-down minimal editorial panel */}
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="relative border-b border-[#D5D7C6] bg-[#F7F5E8] px-6 pt-3 pb-7 shadow-sm animate-aura-drawer-in"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleMobileLinkClick}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex min-h-[52px] items-center justify-between border-b border-[#D5D7C6]/60 py-2.5 transition-colors ${
                      isActive
                        ? 'text-[#595E36]'
                        : 'text-[#373B2C] hover:text-[#595E36]'
                    }`}
                  >
                    <span className="font-display text-2xl font-medium tracking-tight">
                      {link.label}
                    </span>
                    <span className="text-xs text-[#595E36] tabular-nums">
                      {link.number}
                    </span>
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateContact();
              }}
              className="mt-6 w-full min-h-[48px] rounded-full bg-[#373B2C] px-6 py-3 text-sm font-medium text-[#F7F5E8] hover:bg-[#595E36] transition-colors cursor-pointer"
            >
              Start a project
            </button>

            <p className="mt-5 text-center text-xs text-[#5A5F4C]">
              <a
                href={CREATOR_CONTACT.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="studio-link-underline text-[#373B2C]"
              >
                github.com/{CREATOR_CONTACT.githubUsername}
              </a>
            </p>
          </nav>
        </div>
      )}
    </>
  );
}
