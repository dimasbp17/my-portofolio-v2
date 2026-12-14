import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CardProject from '@/components/CardProject';
import { SectionTitle } from '@/components/Section';
import { projectCategories, projects, type ProjectCategory } from '@/data/content';
import { useContent } from '@/i18n';
import { container } from '@/lib/layout';
import { fadeUp, revealOnScroll, stagger } from '@/lib/motion';

const Proyek = () => {
  const { t } = useContent();
  const [tab, setTab] = useState<ProjectCategory>('professional');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filtered = projects.filter((p) => p.category === tab);

  // pola tab ARIA: panah kiri/kanan, Home, End pindah tab
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = projectCategories.indexOf(tab);
    const last = projectCategories.length - 1;
    const next =
      e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    const category = projectCategories[next];
    setTab(category);
    tabRefs.current[category]?.focus();
  };

  return (
    <section
      id="proyek"
      aria-labelledby="proyek-title"
      className="border-t border-line bg-page-alt py-16 md:py-24"
    >
      <motion.div {...revealOnScroll} variants={stagger()} className={container}>
        <motion.div
          variants={fadeUp}
          className="mb-10 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <SectionTitle id="proyek" index={4} title={t.projects.title} />
          </div>
          <div
            role="tablist"
            aria-label={t.projects.tabsLabel}
            className="inline-flex rounded-lg border border-line-strong bg-page p-1"
          >
            {projectCategories.map((category) => {
              const selected = tab === category;
              const count = projects.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  ref={(el) => {
                    tabRefs.current[category] = el;
                  }}
                  id={`tab-${category}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="proyek-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setTab(category)}
                  onKeyDown={onTabKey}
                  className={`relative h-11 rounded-md px-4 text-[15px] font-medium transition-colors duration-150 ${
                    selected ? 'text-page' : 'text-ink-soft hover:bg-page-alt hover:text-ink'
                  }`}
                >
                  {/* latar tab terpilih bergeser, menandai perpindahan kategori */}
                  {selected && (
                    <motion.span
                      layoutId="project-tab"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                      className="absolute inset-0 rounded-md bg-ink"
                    />
                  )}
                  <span className="relative">
                    {t.projects.tabs[category]}{' '}
                    <span className={`tabular-nums ${selected ? 'opacity-80' : 'text-ink-muted'}`}>
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div variants={fadeUp}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              id="proyek-panel"
              role="tabpanel"
              aria-labelledby={`tab-${tab}`}
              tabIndex={0}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid gap-6 rounded-xl sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((project) => (
                <CardProject
                  key={project.id}
                  {...t.projects.items[project.id]}
                  tech={project.tech}
                  featured={'featured' in project ? project.featured : false}
                  image={'image' in project ? project.image : undefined}
                  demo={'demo' in project ? project.demo : undefined}
                  code={'code' in project ? project.code : undefined}
                  labels={{
                    demo: t.projects.demo,
                    code: t.projects.code,
                    newTab: t.newTab,
                    noImage: t.projects.noImage,
                    screenshot: t.projects.screenshot,
                  }}
                />
              ))}
              {filtered.length === 0 && (
                <p className="col-span-full rounded-xl border border-dashed border-line-strong py-12 text-center text-ink-muted">
                  {t.projects.empty}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Proyek;
