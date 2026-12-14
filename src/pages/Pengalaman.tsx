import Section from '@/components/Section';
import { useContent } from '@/i18n';

const Pengalaman = () => {
  const { t } = useContent();

  return (
    <Section id="pengalaman" index={3} title={t.experience.title}>
      <ol className="space-y-12">
        {t.experience.items.map((item) => (
          <li
            key={item.company}
            className="grid gap-3 sm:grid-cols-[11.5rem_minmax(0,1fr)] sm:gap-8"
          >
            <p
              className={`flex items-center gap-2 self-start pt-1 text-[15px] tabular-nums ${
                item.current ? 'font-medium text-accent-ink' : 'text-ink-muted'
              }`}
            >
              {/* titik hanya untuk peran yang masih berjalan */}
              {item.current && (
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent-ink" />
              )}
              {item.period}
            </p>
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight">{item.role}</h3>
              <p className="mt-1 text-ink-soft">{item.company}</p>
              <ul className="mt-4 space-y-2.5 leading-relaxed text-ink-soft">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="relative pl-5 before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-2.5 before:bg-line-strong"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink-muted">{item.tech.join(' · ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default Pengalaman;
