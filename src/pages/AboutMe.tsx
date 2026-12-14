import Section from '@/components/Section';
import { useContent } from '@/i18n';

const AboutMe = () => {
  const { t } = useContent();
  const [lead, ...rest] = t.about.paragraphs;

  return (
    <Section id="tentang" index={1} title={t.about.title}>
      <div className="max-w-[42rem] space-y-5 leading-relaxed text-ink-soft">
        <p className="text-xl leading-relaxed text-ink md:text-2xl md:leading-snug">{lead}</p>
        {rest.map((p, idx) => (
          <p key={idx} className="text-lg">
            {p}
          </p>
        ))}
      </div>
      <dl className="mt-12 grid gap-6 border-t border-line pt-6 sm:grid-cols-3 sm:gap-8">
        {t.about.highlights.map((item) => (
          <div key={item.title}>
            <dt className="font-semibold text-ink">{item.title}</dt>
            <dd className="mt-1 text-[15px] leading-relaxed text-ink-muted">{item.desc}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default AboutMe;
