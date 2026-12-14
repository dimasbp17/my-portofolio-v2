import { motion } from 'framer-motion';
import { contactLinks } from '@/data/content';
import { useContent } from '@/i18n';
import { container } from '@/lib/layout';
import { fadeUp, revealOnScroll, stagger } from '@/lib/motion';

const linkClass =
  'inline-flex min-h-11 items-center text-band-ink underline decoration-band-line underline-offset-4 transition-colors duration-150 [overflow-wrap:anywhere] hover:decoration-band-accent';

// penutup halaman: blok navy tinta, satu-satunya area gelap di tema terang
const Kontak = () => {
  const { t } = useContent();

  const items = [
    {
      label: 'WhatsApp',
      value: contactLinks.whatsappDisplay,
      href: `https://wa.me/${contactLinks.whatsapp}`,
    },
    { label: 'LinkedIn', value: 'Dimas Bagus Prasetyo', href: contactLinks.linkedin },
    {
      label: 'GitHub',
      value: contactLinks.github.replace('https://', ''),
      href: contactLinks.github,
    },
    { label: t.contact.locationLabel, value: t.contact.location },
  ];

  return (
    <section id="kontak" aria-labelledby="kontak-title" className="bg-band text-band-ink">
      <motion.div
        {...revealOnScroll}
        variants={stagger()}
        className={`${container} grid gap-8 py-20 md:py-28 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16`}
      >
        <motion.div variants={fadeUp}>
          <p className="text-sm font-medium tabular-nums text-band-muted">05</p>
          <h2
            id="kontak-title"
            className="mt-1 font-display text-3xl font-semibold tracking-tight md:text-4xl"
          >
            {t.contact.title}
          </h2>
        </motion.div>

        <motion.div variants={fadeUp} className="min-w-0">
          <p className="max-w-[22ch] font-display text-3xl leading-tight font-semibold tracking-tight md:text-5xl">
            {t.contact.heading}
          </p>
          <p className="mt-10 text-band-muted">{t.contact.emailLabel}</p>
          <a
            href={`mailto:${contactLinks.email}`}
            className="mt-1 inline-flex min-h-11 items-center font-display text-2xl text-band-ink underline decoration-band-accent decoration-2 underline-offset-8 transition-colors duration-150 [overflow-wrap:anywhere] hover:text-band-accent sm:text-4xl"
          >
            {contactLinks.email}
          </a>

          <dl className="mt-14 grid gap-6 border-t border-band-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="text-sm text-band-muted">{item.label}</dt>
                <dd className="mt-1">
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className={linkClass}>
                      {item.value}
                      <span className="sr-only"> {t.newTab}</span>
                    </a>
                  ) : (
                    <span className="inline-flex min-h-11 items-center">{item.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </motion.div>
    </section>
  );
};

export const Footer = () => {
  const { t } = useContent();

  return (
    <footer className="border-t border-band-line bg-band text-band-muted">
      <div className={`${container} flex flex-wrap items-center justify-between gap-4 py-4 text-sm`}>
        <p>© {new Date().getFullYear()} Dimas Bagus Prasetyo</p>
        <a
          href="#top"
          className="inline-flex min-h-11 items-center underline decoration-band-line underline-offset-4 transition-colors duration-150 hover:text-band-ink hover:decoration-band-accent"
        >
          {t.contact.backToTop}
        </a>
      </div>
    </footer>
  );
};

export default Kontak;
