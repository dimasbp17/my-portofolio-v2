import Section from '@/components/Section';
import { useContent } from '@/i18n';

const Keterampilan = () => {
  const { t } = useContent();

  return (
    <Section id="keterampilan" index={2} title={t.skills.title}>
      <dl className="divide-y divide-line border-y border-line">
        {t.skills.groups.map((group) => (
          <div
            key={group.title}
            className="grid gap-3 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="pt-1 text-[15px] text-ink-muted">{group.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line px-2.5 py-1 text-[15px] text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default Keterampilan;
