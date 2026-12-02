import {useState} from 'react';
import {ArrowUpRight, Check, ChevronDown, MapPin} from 'lucide-react';
import {FAQS, SERVICE_AREAS} from '../data/services';

interface PricingAndAreasSectionProps {
  onSelectService: (serviceId: string) => void;
  onSelectBundle?: (serviceIds: string[]) => void;
}

const PRICING_ROWS = [
  {
    id: 'roof-cleaning',
    service: 'Roof Cleaning & Moss Removal',
    includes: 'Manual scrape, steam sanitise, HSE biocide, 2-yr warranty & free wash-down',
    price: 'From £500',
  },
  {
    id: 'driveway-patio',
    service: 'Driveway & Patio Pressure Washing',
    includes: 'Rotary deep clean for block paving, sandstone slabs, resin, or tarmac',
    price: 'From £200',
  },
  {
    id: 'render-conservatory',
    service: 'Render Soft Washing',
    includes: 'Low-pressure biocide wash for K-Rend, monocouche, and painted walls',
    price: 'From £200',
  },
  {
    id: 'gutter-fascia',
    service: 'Fascias, Soffits & Bargeboards',
    includes: 'Full exterior uPVC scrub and bright-white restoration around eaves',
    price: 'From £120',
  },
  {
    id: 'gutter-fascia-clear',
    targetId: 'gutter-fascia',
    service: 'Gutter Clearing ("Gutter Busters")',
    includes: 'High-reach vacuum clearing of debris and downpipe blockage check',
    price: 'From £80',
  },
  {
    id: 'conservatory-roof',
    targetId: 'render-conservatory',
    service: 'Conservatory Roof & Frame Clean',
    includes: 'Gutter clear, uPVC beam wipe-down, and glass/polycarbonate wash (~2 hrs)',
    price: 'From £80',
  },
  {
    id: 'commercial-cleaning',
    service: 'Commercial Exterior Maintenance',
    includes: 'Retail fronts, industrial estates, £10M public liability & full RAMS',
    price: 'Custom Quote',
  },
];

const VALUE_BUNDLES = [
  {
    id: 'bundle-kerb',
    title: 'Kerb Appeal Refresh',
    subtitle: 'Driveway, Patio & Front Roofline',
    serviceIds: ['driveway-patio', 'gutter-fascia'],
    priceHint: 'Save 8% Bundled',
    items: [
      'Rotary driveway & sandstone patio deep clean',
      'Full gutter clearing & downpipe check',
      'Bright-white uPVC fascia & soffit wash',
    ],
    cardStyle: 'bg-teal-50/70 border-teal-200 text-neutral-950',
    accentText: 'text-teal-800',
    buttonStyle: 'bg-teal-800 hover:bg-teal-900 text-white',
  },
  {
    id: 'bundle-complete',
    title: 'Complete Home Exterior',
    subtitle: 'Most Popular Roof + Driveway Package',
    serviceIds: ['roof-cleaning', 'driveway-patio', 'gutter-fascia'],
    priceHint: '2-Year Warranty Included',
    items: [
      'Full roof moss scrape, steam & HSE biocide',
      'Gutter clearing, fascias & soffits restored',
      'Block paving or patio wash + full site rinse',
    ],
    cardStyle: 'bg-emerald-950 border-emerald-800 text-white',
    accentText: 'text-emerald-300',
    buttonStyle: 'bg-emerald-600 hover:bg-emerald-500 text-white',
  },
  {
    id: 'bundle-rear',
    title: 'Garden & Conservatory Pack',
    subtitle: 'Render, Glass & Patio Restoration',
    serviceIds: ['render-conservatory', 'driveway-patio'],
    priceHint: 'Save 8% Bundled',
    items: [
      'Conservatory roof glass & uPVC frame scrub',
      'K-Rend or monocouche algae soft wash',
      'Rear stone patio lichen & black-spot clean',
    ],
    cardStyle: 'bg-amber-50/70 border-amber-200 text-neutral-950',
    accentText: 'text-amber-800',
    buttonStyle: 'bg-neutral-900 hover:bg-emerald-800 text-white',
  },
];

export function PricingAndAreasSection({
  onSelectService,
  onSelectBundle,
}: PricingAndAreasSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  return (
    <section id="pricing" className="border-b border-neutral-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 3 Color-Coded Popular Multi-Service Bundle Cards */}
        <div className="mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700">Popular Exterior Bundles</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
              Combine services and save 8% in a single visit.
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {VALUE_BUNDLES.map((bundle) => (
              <article
                key={bundle.id}
                className={`flex flex-col justify-between rounded-xl border p-6 sm:p-7 ${bundle.cardStyle}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className={bundle.accentText}>{bundle.subtitle}</span>
                    <span className={`font-mono ${bundle.accentText}`}>{bundle.priceHint}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight">
                    {bundle.title}
                  </h3>

                  <ul className="mt-5 space-y-2.5 border-t border-current/15 pt-4 text-sm">
                    {bundle.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${bundle.accentText}`}
                          aria-hidden="true"
                        />
                        <span className="opacity-90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSelectBundle
                      ? onSelectBundle(bundle.serviceIds)
                      : onSelectService(bundle.serviceIds[0])
                  }
                  className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${bundle.buttonStyle}`}
                >
                  <span>Estimate This Bundle</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 7 Columns: Transparent Tabular Price Guide */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-emerald-700">Transparent Starting Prices</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
              Honest guide pricing before we arrive.
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              Click any service row below to load it straight into our instant quote calculator
              and request a fixed price for your property.
            </p>

            <div className="mt-7 overflow-hidden rounded-xl border border-neutral-200">
              <div className="divide-y divide-neutral-200">
                {PRICING_ROWS.map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => onSelectService(row.targetId ?? row.id)}
                    className="flex w-full flex-col justify-between gap-2 bg-white px-5 py-4 text-left transition-colors duration-150 hover:bg-emerald-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-700 sm:flex-row sm:items-center sm:gap-6 cursor-pointer"
                  >
                    <div>
                      <div className="font-display text-base font-bold text-neutral-950">
                        {row.service}
                      </div>
                      <div className="mt-0.5 text-sm text-neutral-600">{row.includes}</div>
                    </div>
                    <div className="flex items-center justify-between gap-3 sm:justify-end shrink-0">
                      <span className="font-mono text-base font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                        {row.price}
                      </span>
                      <span className="text-xs font-semibold text-neutral-500 underline underline-offset-4">
                        Select
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Service Areas + FAQ */}
          <div id="areas" className="flex flex-col gap-8 lg:col-span-5">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-950">
                <MapPin className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>Midlands Service Coverage</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                Based in Burton-upon-Trent (DE13), we cover residential and commercial properties
                across Staffordshire, Derbyshire, and Leicestershire:
              </p>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-emerald-200/80 pt-4 text-sm font-semibold text-neutral-900">
                {SERVICE_AREAS.map((area) => (
                  <div key={area} className="truncate">
                    {area}
                  </div>
                ))}
              </div>
            </div>

            {/* Common Questions Accordion */}
            <div>
              <h3 className="font-display text-xl font-bold text-neutral-950">
                Frequently Asked Questions
              </h3>
              <div className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
                {FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex min-h-[48px] w-full items-center justify-between gap-4 py-3.5 text-left font-display text-sm font-bold text-neutral-950 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 cursor-pointer sm:text-base"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-emerald-700' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 text-sm leading-relaxed text-neutral-600">{faq.answer}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
