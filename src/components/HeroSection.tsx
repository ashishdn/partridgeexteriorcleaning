import {useState} from 'react';
import {ArrowRight, Award, Clock, Phone, ShieldCheck, Star} from 'lucide-react';
import {HERO_IMAGE} from '../data/services';

interface HeroSectionProps {
  onPrimaryCta: () => void;
}

const PROOF_METRICS = [
  {
    value: '5.0 / 5.0',
    label: 'Verified Local Rating',
    detail: 'Midlands Homeowner Reviews',
    icon: Star,
    surfaceClass: 'bg-amber-50/70 border-amber-200/80',
    iconClass: 'bg-amber-100 text-amber-700',
  },
  {
    value: '2-Year',
    label: 'Moss-Free Roof Warranty',
    detail: 'Written Biocide Guarantee',
    icon: ShieldCheck,
    surfaceClass: 'bg-emerald-50/70 border-emerald-200/80',
    iconClass: 'bg-emerald-100 text-emerald-700',
  },
  {
    value: '£10M',
    label: 'Public Liability Cover',
    detail: 'HSE-Licensed Treatments',
    icon: Award,
    surfaceClass: 'bg-teal-50/70 border-teal-200/80',
    iconClass: 'bg-teal-100 text-teal-700',
  },
  {
    value: '~10 Years',
    label: 'Trade Experience',
    detail: 'Led by Sid Partridge',
    icon: Clock,
    surfaceClass: 'bg-neutral-100/80 border-neutral-200',
    iconClass: 'bg-neutral-900 text-emerald-400',
  },
];

export function HeroSection({onPrimaryCta}: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="border-b border-neutral-200 bg-gradient-to-b from-emerald-50/40 via-white to-white"
    >
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-14 lg:px-8 lg:pt-14 lg:pb-16">
        {/* Two-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Proposition & Primary Conversion */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-2">
            <div>
              <p className="text-xs font-semibold tracking-wide text-emerald-800 sm:text-sm">
                Burton-upon-Trent <span aria-hidden="true">·</span> Staffordshire &amp; Midlands{' '}
                <span aria-hidden="true">·</span> £10M Insured
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-neutral-950"
                style={{fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', lineHeight: 1.08}}
              >
                Spotless roofs, driveways, and stonework—restored without damage.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                Family-run exterior property maintenance led by Sid Partridge. From manual roof moss
                extraction and steam sanitising to driveway pressure washing and high-reach gutter
                clearing, we leave every inch of your property clean and protected.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={onPrimaryCta}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Get Your Free Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="tel:07701328770"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-3 text-base font-semibold text-neutral-900 transition-colors duration-150 hover:border-emerald-700 hover:bg-emerald-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span className="font-mono tabular-nums">07701 328770</span>
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-neutral-200 pt-5 text-sm text-neutral-600">
              <span>Transparent fixed pricing before we start</span>
              <span className="mx-2 text-neutral-300" aria-hidden="true">
                ·
              </span>
              <span>Complimentary wash-down with every roof clean</span>
            </div>
          </div>

          {/* Right Column: Stretched Architectural Focal Image */}
          <div className="lg:col-span-6">
            <div className="relative h-72 w-full overflow-hidden rounded-xl border border-neutral-200 bg-[#0B0F0D] sm:h-96 lg:h-full lg:min-h-[460px]">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-950 to-[#0B0F0D] p-8 text-center text-white">
                  <ShieldCheck className="h-12 w-12 text-emerald-400" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl font-semibold">
                    Partridge Exterior Cleaning
                  </p>
                  <p className="mt-1 text-sm text-neutral-300">
                    Roof, Driveway, Gutter &amp; Render Specialists
                  </p>
                </div>
              )}

              {/* Measured Scrim Caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6">
                <p className="text-sm font-medium text-white">
                  Complete Roof, Fascia &amp; Block Paving Restoration
                </p>
                <p className="mt-0.5 text-xs text-emerald-300">
                  Burton-upon-Trent &amp; Surrounding Midlands <span aria-hidden="true">·</span>{' '}
                  Backed by 2-Year Moss-Free Warranty
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Color-Accented Proof Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className={`flex items-start gap-4 rounded-xl border p-5 transition-colors duration-150 ${metric.surfaceClass}`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${metric.iconClass}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-display text-2xl font-bold tracking-tight text-neutral-950 tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-neutral-900">
                    {metric.label}
                  </div>
                  <div className="mt-0.5 text-xs text-neutral-600">{metric.detail}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
