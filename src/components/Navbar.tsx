import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { content, type Lang } from '@/data/content';
import { useContent } from '@/i18n';
import { container } from '@/lib/layout';
import { useTheme } from '@/theme';

// id section sama di kedua bahasa
const SECTION_IDS = content.id.nav.map((item) => item.id);

const iconButton =
  'inline-flex size-11 items-center justify-center rounded-lg text-ink transition-colors duration-150 hover:bg-page-alt active:bg-line';

const ThemeToggle = () => {
  const { t } = useContent();
  const { theme, toggleTheme } = useTheme();
  const label = theme === 'dark' ? t.themeLabel.toLight : t.themeLabel.toDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={iconButton}
    >
      {theme === 'dark' ? (
        <Sun className="size-5" aria-hidden="true" />
      ) : (
        <Moon className="size-5" aria-hidden="true" />
      )}
    </button>
  );
};

const LanguageSwitch = ({ className = '' }: { className?: string }) => {
  const { t, lang, setLang } = useContent();
  const options: { value: Lang; short: string; label: string }[] = [
    { value: 'id', short: 'ID', label: t.language.id },
    { value: 'en', short: 'EN', label: t.language.en },
  ];

  return (
    <div
      role="group"
      aria-label={t.language.group}
      className={`items-center rounded-lg border border-line-strong p-0.5 ${className}`}
    >
      {options.map((option) => {
        const selected = lang === option.value;
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value}
            aria-pressed={selected}
            aria-label={option.label}
            onClick={() => setLang(option.value)}
            className={`h-11 min-w-11 rounded-md px-2.5 text-sm font-semibold transition-colors duration-150 ${
              selected ? 'bg-ink text-page' : 'text-ink-soft hover:bg-page-alt hover:text-ink'
            }`}
          >
            {option.short}
          </button>
        );
      })}
    </div>
  );
};

const Navbar = () => {
  const { t } = useContent();
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // tandai menu sesuai section yang sedang melewati tengah layar
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    const hero = document.getElementById('top');
    if (hero) observer.observe(hero);
    SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  // garis bawah header baru muncul setelah halaman digulir
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // tutup menu mobile saat klik di luar, tekan Esc, atau layar melebar ke desktop
  useEffect(() => {
    if (!open) return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target) || toggleRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => desktop.matches && setOpen(false);

    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-page transition-colors duration-200 ${
        scrolled || open ? 'border-line' : 'border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only rounded-md bg-ink px-4 py-3 text-sm font-medium text-page focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50"
      >
        {t.skipLink}
      </a>

      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="min-w-0 truncate rounded-sm py-2 font-display text-lg font-semibold tracking-tight"
        >
          <span className="hidden sm:inline">Dimas Bagus Prasetyo</span>
          <span className="sm:hidden">Dimas B. Prasetyo</span>
        </a>

        <nav aria-label={t.navLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {t.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative inline-flex h-11 items-center px-3 text-[15px] transition-colors duration-150 ${
                      isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {item.label}
                    {/* penanda posisi: bergeser ke menu aktif */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                        className="absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-accent-ink"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <LanguageSwitch className="hidden lg:flex" />
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.menuLabel.close : t.menuLabel.open}
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong px-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-page-alt active:bg-line lg:hidden"
          >
            {open ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
            <span aria-hidden="true">{t.menuLabel.text}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="border-t border-line bg-page lg:hidden"
          >
            <nav aria-label={t.navLabel} className={`${container} py-3`}>
              <ul className="divide-y divide-line">
                {t.nav.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === item.id ? 'true' : undefined}
                      className={`flex min-h-12 items-center justify-between text-lg ${
                        active === item.id ? 'font-semibold text-ink' : 'text-ink-soft hover:text-ink'
                      }`}
                    >
                      {item.label}
                      {active === item.id && (
                        <span aria-hidden="true" className="size-2 rounded-full bg-accent-ink" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-4 pb-2">
                <span className="text-sm text-ink-muted">{t.language.group}</span>
                <LanguageSwitch className="flex" />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
