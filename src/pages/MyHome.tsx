import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import { contactLinks } from '@/data/content';
import { useContent } from '@/i18n';
import { container } from '@/lib/layout';
import { fadeUp, stagger } from '@/lib/motion';
import AboutMe from './AboutMe';
import Keterampilan from './Keterampilan';
import Pengalaman from './Pengalaman';
import Proyek from './Proyek';
import Kontak, { Footer } from './Kontak';

const Hero = () => {
  const { t } = useContent();

  return (
    <section id="top" aria-labelledby="hero-title" className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div
        className={`${container} grid items-end gap-12 md:grid-cols-[minmax(0,1fr)_17rem] lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-20`}
      >
        <motion.div initial="hidden" animate="show" variants={stagger(0.05, 0.08)}>
          <motion.p variants={fadeUp} className="font-medium text-accent-ink">
            {t.hero.role}
          </motion.p>
          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="mt-3 font-display text-[clamp(2.75rem,7vw,5.25rem)] leading-[1.02] font-semibold tracking-tight"
          >
            {t.hero.name}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-[38rem] text-lg leading-relaxed text-ink-soft md:text-xl"
          >
            {t.hero.summary}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#proyek"
              className="inline-flex h-12 items-center rounded-lg bg-ink px-5 font-medium text-page transition-colors duration-150 hover:bg-ink-soft active:translate-y-px"
            >
              {t.hero.ctaProjects}
            </a>
            <a
              href={`mailto:${contactLinks.email}`}
              className="inline-flex h-12 items-center rounded-lg border border-line-strong px-5 font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-page-alt active:translate-y-px"
            >
              {t.hero.ctaEmail}
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-12 border-t border-line pt-6">
            <p className="text-sm text-ink-muted">{t.hero.agenciesLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-medium text-ink-soft">
              {t.hero.agencies.map((agency) => (
                <li key={agency}>{agency}</li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-2xl bg-photo md:max-w-none"
        >
          <img
            src="/assets/images/dimas.png"
            alt={t.hero.photoAlt}
            width={853}
            height={1280}
            fetchPriority="high"
            className="absolute bottom-0 left-1/2 h-[94%] w-auto max-w-none -translate-x-1/2"
          />
        </motion.div>
      </div>
    </section>
  );
};

const MyHome = () => {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <AboutMe />
        <Keterampilan />
        <Pengalaman />
        <Proyek />
        <Kontak />
      </main>
      <Footer />
    </>
  );
};

export default MyHome;
