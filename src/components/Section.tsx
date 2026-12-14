import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { container } from '@/lib/layout';
import { fadeUp, revealOnScroll, stagger } from '@/lib/motion';

type Props = {
  id: string;
  index: number;
  title: string;
  children: ReactNode;
  className?: string;
};

export const SectionTitle = ({ id, index, title }: Pick<Props, 'id' | 'index' | 'title'>) => (
  <>
    <p className="text-sm font-medium tabular-nums text-ink-muted">
      {String(index).padStart(2, '0')}
    </p>
    <h2
      id={`${id}-title`}
      className="mt-1 font-display text-3xl font-semibold tracking-tight md:text-4xl"
    >
      {title}
    </h2>
  </>
);

// judul di kolom margin kiri seperti dokumen CV, isi di kanan; di layar kecil judul di atas
const Section = ({ id, index, title, children, className = '' }: Props) => {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`border-t border-line py-16 md:py-24 ${className}`}
    >
      <motion.div
        {...revealOnScroll}
        variants={stagger()}
        className={`${container} grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16`}
      >
        <motion.div variants={fadeUp} className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle id={id} index={index} title={title} />
        </motion.div>
        <motion.div variants={fadeUp} className="min-w-0">
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Section;
