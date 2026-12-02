import {useState} from 'react';
import {
  ArrowUpRight,
  Building2,
  Check,
  Droplets,
  Leaf,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {SERVICES, type ExteriorService, type ServiceCategory} from '../data/services';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceId: string) => void;
}

const FILTER_OPTIONS: {id: ServiceCategory; label: string}[] = [
  {id: 'all', label: 'All Services'},
  {id: 'roof-gutter', label: 'Roof & Gutter'},
  {id: 'driveways-patios', label: 'Driveways & Patios'},
  {id: 'render-glass', label: 'Render & Glass'},
  {id: 'commercial', label: 'Commercial'},
];

const CARD_COLOR_THEMES: Record<
  string,
  {
    border: string;
    topStrip: string;
    priceText: string;
    checkIcon: string;
  }
> = {
  'driveway-patio': {
    border: 'border-amber-200/80 hover:border-amber-400',
    topStrip: 'bg-amber-600',
    priceText: 'text-amber-700',
    checkIcon: 'text-amber-700',
  },
  'gutter-fascia': {
    border: 'border-teal-200/80 hover:border-teal-400',
    topStrip: 'bg-teal-700',
    priceText: 'text-teal-700',
    checkIcon: 'text-teal-700',
  },
  'render-conservatory': {
    border: 'border-emerald-200/80 hover:border-emerald-400',
    topStrip: 'bg-emerald-700',
    priceText: 'text-emerald-700',
    checkIcon: 'text-emerald-700',
  },
};

const STANDARDS_CARDS = [
  {
    number: '01',
    title: 'Zero High-Pressure Roof Blasting',
    summary:
      'Every tile profile is manually scraped and steam-sanitised at controlled low pressure so mortar pointing and roof felt stay intact.',
    icon: ShieldCheck,
    cardBg: 'bg-emerald-950 text-white border-emerald-900',
    iconWrap: 'bg-emerald-900 text-emerald-300',
    mutedText: 'text-emerald-200/85',
  },
  {
    number: '02',
    title: 'HSE-Licensed Eco Biocides',
    summary:
      'Biodegradable soft-wash treatments penetrate deep spores safely around gardens, driveways, and family pets.',
    icon: Leaf,
    cardBg: 'bg-emerald-50/80 text-neutral-950 border-emerald-200',
    iconWrap: 'bg-emerald-100 text-emerald-800',
    mutedText: 'text-neutral-600',
  },
  {
    number: '03',
    title: 'Pure-Water & High-Temp Steam',
    summary:
      'Commercial hot-water surface washers lift stubborn black-spot lichen and oil stains without chemical streaking.',
    icon: Droplets,
    cardBg: 'bg-teal-50/80 text-neutral-950 border-teal-200',
    iconWrap: 'bg-teal-100 text-teal-800',
    mutedText: 'text-neutral-600',
  },
  {
    number: '04',
    title: 'Complimentary Property Wash-Down',
    summary:
      'Every major roof job includes full gutter clearing plus a spotless rinse of walls, fascias, windows, and patios.',
    icon: Sparkles,
    cardBg: 'bg-amber-50/80 text-neutral-950 border-amber-200',
    iconWrap: 'bg-amber-100 text-amber-800',
    mutedText: 'text-neutral-600',
  },
];

function ServiceImage({service}: {service: ExteriorService}) {
  const [failed, setFailed] = useState(false);

  if (!service.imageSrc || failed) {
    return (
      <div className="flex h-full min-h-[220px] flex-col justify-between bg-[#0B0F0D] p-6 text-white">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-medium text-emerald-400">{service.number}</span>
          <Building2 className="h-5 w-5 text-neutral-400" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-lg font-semibold text-white">{service.title}</p>
          <p className="mt-1 text-sm text-neutral-300">
            Retail parades, warehouses, forecourts, and managed estates across the Midlands.
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={service.imageSrc}
      alt={service.imageAlt || service.title}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
    />
  );
}

export function ServicesSection({onSelectServiceForQuote}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const roofService = SERVICES.find((s) => s.id === 'roof-cleaning')!;
  const domesticGridServices = SERVICES.filter((s) =>
    ['driveway-patio', 'gutter-fascia', 'render-conservatory'].includes(s.id),
  );
  const commercialService = SERVICES.find((s) => s.id === 'commercial-cleaning')!;

  const filteredServices =
    activeCategory === 'all'
      ? []
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="border-b border-neutral-200 bg-neutral-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700">Service Categories</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
              Targeted exterior care for every surface around your property.
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              Select a category to explore our transparent starting prices, surface-safe methods,
              and what is included before requesting your free quote.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter exterior cleaning services"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-neutral-200 bg-white p-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(option.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 sm:text-sm ${
                    active
                      ? 'bg-emerald-700 text-white'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {activeCategory === 'all' ? (
          <div className="mt-10 space-y-6">
            {/* Row 1: Full-Width Flagship Roof Cleaning Split Card */}
            <article className="group grid grid-cols-1 overflow-hidden rounded-xl border border-emerald-200 bg-white lg:grid-cols-12">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 lg:col-span-6 lg:aspect-auto lg:h-full">
                <ServiceImage service={roofService} />
              </div>

              <div className="flex flex-col justify-between bg-gradient-to-br from-white via-white to-emerald-50/50 p-6 sm:p-8 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
                    <span className="font-semibold text-emerald-800">
                      {roofService.number}. {roofService.categoryLabel} · Flagship Service
                    </span>
                    <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums">
                      {roofService.priceLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                    {roofService.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                    {roofService.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-emerald-100 pt-5">
                    {roofService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-neutral-800"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-emerald-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-neutral-600">
                    <span>2-Year Written Warranty</span>
                    <span aria-hidden="true">·</span>
                    <span>HSE-Licensed Biocide</span>
                    <span aria-hidden="true">·</span>
                    <span>Free Wash-Down</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(roofService.id)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book Roof Clean</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* Row 2: Balanced 3-Column Color-Accented Domestic Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {domesticGridServices.map((service) => {
                const theme = CARD_COLOR_THEMES[service.id] ?? {
                  border: 'border-neutral-200 hover:border-neutral-300',
                  topStrip: 'bg-emerald-700',
                  priceText: 'text-emerald-700',
                  checkIcon: 'text-emerald-700',
                };
                return (
                  <article
                    key={service.id}
                    className={`group flex flex-col overflow-hidden rounded-xl border bg-white transition-colors duration-150 ${theme.border}`}
                  >
                    <div className={`h-1 w-full ${theme.topStrip}`} />
                    <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                      <ServiceImage service={service} />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                          <span>
                            {service.number}. {service.categoryLabel}
                          </span>
                          <span
                            className={`font-mono text-sm font-bold tabular-nums ${theme.priceText}`}
                          >
                            {service.priceLabel}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-neutral-950">
                          {service.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                          {service.summary}
                        </p>

                        <ul className="mt-4 space-y-2 border-t border-neutral-100 pt-4">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-neutral-700"
                            >
                              <Check
                                className={`mt-0.5 h-4 w-4 shrink-0 ${theme.checkIcon}`}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-4 border-t border-neutral-100 pt-4">
                        <span className="truncate text-xs text-neutral-500">
                          {service.metaNotes[0]}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectServiceForQuote(service.id)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0B0F0D] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm"
                        >
                          <span>Book This Service</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Row 3: 4 Vibrant Partridge Protection & Equipment Standards Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STANDARDS_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.number}
                    className={`flex flex-col justify-between rounded-xl border p-6 ${card.cardBg}`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.iconWrap}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-semibold opacity-65">
                          {card.number}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold tracking-tight">
                        {card.title}
                      </h3>
                      <p className={`mt-2 text-sm leading-relaxed ${card.mutedText}`}>
                        {card.summary}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Row 4: Full-Width Architectural Commercial Banner */}
            <article className="flex flex-col justify-between gap-6 rounded-xl border border-emerald-900/60 bg-gradient-to-r from-[#0B0F0D] via-[#0E1A14] to-[#0B0F0D] p-6 text-white sm:p-8 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-300">
                  <span className="font-mono text-emerald-400">{commercialService.number}.</span>
                  <span>{commercialService.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>£10M Public Liability &amp; Full RAMS</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                  {commercialService.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300 sm:text-[15px]">
                  {commercialService.summary}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0">
                <div className="text-left lg:text-right">
                  <div className="text-xs text-neutral-400">Contract &amp; One-Off</div>
                  <div className="font-mono text-base font-semibold text-emerald-400">
                    {commercialService.priceLabel}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote(commercialService.id)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request Commercial Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        ) : (
          /* Filtered View: Clean Equal-Height Cards */
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-colors duration-150 hover:border-emerald-300"
              >
                <div className="aspect-[16/10] overflow-hidden bg-neutral-100">
                  <ServiceImage service={service} />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                      <span>
                        {service.number}. {service.categoryLabel}
                      </span>
                      <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums">
                        {service.priceLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-neutral-100 pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-neutral-700"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-neutral-100 pt-4">
                    <span className="truncate text-xs text-neutral-500">
                      {service.metaNotes[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote(service.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0B0F0D] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm"
                    >
                      <span>Book This Service</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
