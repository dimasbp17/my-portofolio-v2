import { ArrowUpRight } from 'lucide-react';

type Props = {
  title: string;
  org?: string;
  desc: string;
  tech: readonly string[];
  featured?: boolean;
  image?: string;
  demo?: string;
  code?: string;
  labels: {
    demo: string;
    code: string;
    newTab: string;
    noImage: string;
    screenshot: string;
  };
};

// panah hanya di tautan eksternal: menandai tautan membuka situs lain di tab baru
const ExternalLink = ({ href, label, newTab }: { href: string; label: string; newTab: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="inline-flex min-h-11 items-center gap-1 font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-accent-ink"
  >
    {label}
    <ArrowUpRight className="size-4" aria-hidden="true" />
    <span className="sr-only">{newTab}</span>
  </a>
);

const CardProject = ({ title, org, desc, tech, featured, image, demo, code, labels }: Props) => {
  return (
    <article
      className={`overflow-hidden rounded-xl border border-line bg-page ${
        featured
          ? 'sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]'
          : 'flex flex-col'
      }`}
    >
      <div
        className={`aspect-[16/10] overflow-hidden bg-page-alt ${
          featured ? 'border-b border-line lg:border-r lg:border-b-0' : 'border-b border-line'
        }`}
      >
        {image ? (
          <img
            src={image}
            alt={`${labels.screenshot} ${title}`}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top"
          />
        ) : (
          <div className="flex size-full items-center justify-center p-6 text-center text-sm text-ink-muted">
            {labels.noImage}
          </div>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col p-5 sm:p-6 ${featured ? 'lg:justify-center lg:p-10' : ''}`}
      >
        {org && <p className="text-sm text-ink-muted">{org}</p>}
        <h3
          className={`font-display font-semibold tracking-tight ${
            featured ? 'text-2xl lg:text-3xl' : 'text-xl'
          } ${org ? 'mt-1' : ''}`}
        >
          {title}
        </h3>
        <p
          className={`mt-2 leading-relaxed text-ink-soft ${
            featured ? 'lg:text-[17px]' : 'flex-1 text-[15px]'
          }`}
        >
          {desc}
        </p>
        <p className="mt-4 text-sm text-ink-muted">{tech.join(' · ')}</p>
        {(demo || code) && (
          <div className="mt-3 flex flex-wrap gap-x-6">
            {demo && <ExternalLink href={demo} label={labels.demo} newTab={labels.newTab} />}
            {code && <ExternalLink href={code} label={labels.code} newTab={labels.newTab} />}
          </div>
        )}
      </div>
    </article>
  );
};

export default CardProject;
