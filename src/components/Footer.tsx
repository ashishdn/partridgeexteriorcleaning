import {ArrowRight, Clock, Mail, MapPin, Phone} from 'lucide-react';
import {SERVICE_AREAS} from '../data/services';

interface FooterProps {
  onBookQuote?: () => void;
}

export function Footer({onBookQuote}: FooterProps) {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <footer className="bg-[#070B09] text-neutral-300">
      {/* Executive Pre-Footer Conversion Band */}
      <div className="border-b border-emerald-900/60 bg-gradient-to-r from-emerald-950 via-[#0B1711] to-emerald-950">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-semibold tracking-wide text-emerald-400">
              Burton-upon-Trent <span aria-hidden="true">·</span> Staffordshire &amp; Midlands
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ready to restore your roof, driveway, or stonework?
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
            <button
              type="button"
              onClick={() => (onBookQuote ? onBookQuote() : scrollToSection('#quote'))}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>Get Free Fixed Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="tel:07701328770"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-emerald-700/70 bg-black/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-emerald-500 whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span className="font-mono tabular-nums">07701 328770</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main 4-Column Executive Directory */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-neutral-800 pb-12 md:grid-cols-12">
          {/* Column 1: Brand Summary */}
          <div className="md:col-span-4">
            <div className="font-display text-xl font-extrabold tracking-tight text-white">
              Partridge <span className="text-emerald-400">Exterior Cleaning</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-400">
              Family-run exterior property cleaning specialists led by Sid Partridge. Serving
              homeowners and commercial sites across the Midlands with surface-safe steam and
              soft-wash technology.
            </p>
            <div className="mt-5 text-xs font-medium text-emerald-400">
              £10M Public Liability <span aria-hidden="true">·</span> HSE-Licensed Biocides{' '}
              <span aria-hidden="true">·</span> 2-Year Roof Warranty
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="md:col-span-3">
            <div className="font-display text-sm font-bold text-white">Exterior Services</div>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              <li>
                <a href="#services" className="hover:text-emerald-400 transition-colors">
                  Roof Cleaning &amp; Moss Removal
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-emerald-400 transition-colors">
                  Driveway &amp; Patio Washing
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-emerald-400 transition-colors">
                  Gutter Clearing &amp; Downpipes
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-emerald-400 transition-colors">
                  Fascias, Soffits &amp; Render
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-emerald-400 transition-colors">
                  Conservatories &amp; Commercial
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Midlands Coverage */}
          <div className="md:col-span-2">
            <div className="font-display text-sm font-bold text-white">Areas Covered</div>
            <ul className="mt-4 space-y-2 text-sm text-neutral-400">
              {SERVICE_AREAS.slice(0, 6).map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact & Hours */}
          <div className="md:col-span-3">
            <div className="font-display text-sm font-bold text-white">Contact &amp; Hours</div>
            <address className="mt-4 space-y-3 text-sm not-italic text-neutral-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>2 Bishop Place, Henhurst Hill, Burton-on-Trent, DE13 9EX</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <a
                  href="tel:07701328770"
                  className="font-mono text-neutral-100 hover:text-emerald-400 tabular-nums"
                >
                  07701 328770
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <a
                  href="mailto:Sid@partridgeexteriorcleaning.co.uk"
                  className="truncate text-neutral-100 hover:text-emerald-400"
                >
                  Sid@partridgeexteriorcleaning.co.uk
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>Mon – Sat · 08:00 – 18:00</span>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Partridge Exterior Cleaning. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#method" className="hover:text-emerald-400 transition-colors">
              Cleaning Method
            </a>
            <a href="#pricing" className="hover:text-emerald-400 transition-colors">
              Pricing &amp; Bundles
            </a>
            <a href="#reviews" className="hover:text-emerald-400 transition-colors">
              Customer Reviews
            </a>
            <a href="#quote" className="hover:text-emerald-400 transition-colors">
              Book Free Quote
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
