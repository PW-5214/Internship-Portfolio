import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems, portfolioData } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E7E7E5] bg-[#FAFAF8]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#FAFAF8]/80 backdrop-blur-xs'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-4 sm:px-6"
      >
        {/* Left: PW. / Name */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('overview');
          }}
          className="inline-flex items-baseline gap-2.5 text-[#18181B] transition-opacity hover:opacity-80"
        >
          <span className="font-display text-lg font-extrabold tracking-tight">
            PW<span className="text-[#315B96]">.</span>
          </span>
          <span className="hidden text-xs font-medium text-[#63636B] sm:inline">
            {portfolioData.personal.displayName}
          </span>
        </a>

        {/* Right: Desktop Links */}
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#18181B]'
                    : 'text-[#63636B] hover:text-[#18181B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#315B96]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E7E5] bg-white text-[#18181B] transition-colors hover:bg-[#F5F5F3] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="overflow-hidden border-b border-[#E7E7E5] bg-white md:hidden"
          >
            <div className="mx-auto flex max-w-[1120px] flex-col gap-1 px-4 py-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEF3FA] text-[#315B96]'
                        : 'text-[#63636B] hover:bg-[#F5F5F3] hover:text-[#18181B]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
