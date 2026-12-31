import { ArrowUpRight } from 'lucide-react';
import { Link } from './RouterLink';

interface ClosingCtaProps {
  headingStart?: string;
  headingAccent?: string;
  body?: string;
  buttonLabel?: string;
  buttonTo?: string;
}

export function ClosingCta({
  headingStart = 'Let’s make something meaningful',
  headingAccent = 'together.',
  body = 'Whether you are building a brand or creating something of your own, there is room for a better connection.',
  buttonLabel = 'Get in touch',
  buttonTo = '/contact',
}: ClosingCtaProps) {
  return (
    <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 lg:pb-20">
      <div className="rounded-[16px] bg-[var(--color-ink)] text-[var(--color-ivory)] px-7 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.032em] text-[var(--color-ivory)]">
              {headingStart}{' '}
              <span className="text-[var(--color-blue-mist)]">{headingAccent}</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-[rgba(245,242,236,0.18)] lg:pl-8">
            <p className="text-[0.95rem] leading-[1.6] text-[var(--color-ivory)]/85">
              {body}
            </p>
          </div>

          <div className="lg:col-span-3 flex lg:justify-end">
            <Link to={buttonTo} className="bb-btn-primary">
              <span>{buttonLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
