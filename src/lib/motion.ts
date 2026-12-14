import type { Variants } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

// parent: anak-anaknya muncul bergantian
export const stagger = (delayChildren = 0, staggerChildren = 0.08): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
});

// geser pendek + fade: cukup untuk menandai konten baru masuk tanpa jadi tontonan
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

// props untuk section yang animasinya jalan saat di-scroll (sekali saja)
export const revealOnScroll = {
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, amount: 0.15 },
} as const;
