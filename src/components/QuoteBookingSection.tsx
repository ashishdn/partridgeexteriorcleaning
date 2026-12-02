import {useEffect, useMemo, useState, type FormEvent} from 'react';
import {CheckCircle2, Mail, MessageSquare, Phone} from 'lucide-react';
import {SERVICES} from '../data/services';

interface QuoteBookingSectionProps {
  preselectedSelection: {ids: string[]; replace: boolean; seq: number} | null;
}

type PropertySize = 'semi-terraced' | 'detached' | 'large-rural' | 'commercial';
type ContactMethod = 'whatsapp' | 'phone' | 'email';

const PROPERTY_SIZE_OPTIONS: {
  id: PropertySize;
  label: string;
  multiplier: number;
}[] = [
  {id: 'semi-terraced', label: '2–3 Bed Semi / Terraced', multiplier: 1},
  {id: 'detached', label: '3–4 Bed Detached', multiplier: 1.2},
  {id: 'large-rural', label: '5+ Bed / Large Rural', multiplier: 1.45},
  {id: 'commercial', label: 'Commercial Premises', multiplier: 1.6},
];

export function QuoteBookingSection({preselectedSelection}: QuoteBookingSectionProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(['roof-cleaning']);
  const [propertySize, setPropertySize] = useState<PropertySize>('detached');
  const [contactMethod, setContactMethod] = useState<ContactMethod>('whatsapp');

  const [fullName, setFullName] = useState('');
  const [postcode, setPostcode] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<{
    services?: string;
    fullName?: string;
    postcode?: string;
    phoneOrEmail?: string;
  }>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedSelection) {
      setSelectedIds((prev) => {
        if (preselectedSelection.replace) {
          return [...preselectedSelection.ids];
        }
        const merged = new Set([...prev, ...preselectedSelection.ids]);
        return Array.from(merged);
      });
      setErrors((prev) => ({...prev, services: undefined}));
      setSubmittedRef(null);
    }
  }, [preselectedSelection]);

  const toggleService = (id: string) => {
    setSubmittedRef(null);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setErrors((prev) => ({...prev, services: undefined}));
  };

  const estimateRange = useMemo(() => {
    if (selectedIds.length === 0) return null;
    const multiplier =
      PROPERTY_SIZE_OPTIONS.find((opt) => opt.id === propertySize)?.multiplier ?? 1;
    const chosen = SERVICES.filter((s) => selectedIds.includes(s.id));
    const hasCustomOnly = chosen.every((s) => s.startingPrice === null);

    if (hasCustomOnly) {
      return {custom: true, min: 450, max: 1400};
    }

    const rawMin = chosen.reduce((acc, s) => acc + s.estimateMin, 0) * multiplier;
    const rawMax = chosen.reduce((acc, s) => acc + s.estimateMax, 0) * multiplier;
    const multiDiscount = chosen.length > 1 ? 0.92 : 1;

    return {
      custom: chosen.some((s) => s.startingPrice === null),
      min: Math.round((rawMin * multiDiscount) / 10) * 10,
      max: Math.round((rawMax * multiDiscount) / 10) * 10,
    };
  }, [selectedIds, propertySize]);

  const selectedNames = useMemo(
    () => SERVICES.filter((s) => selectedIds.includes(s.id)).map((s) => s.title),
    [selectedIds],
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (selectedIds.length === 0) {
      nextErrors.services = 'Please select at least one service to estimate.';
    }
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter your full name.';
    }
    if (!postcode.trim() || postcode.trim().length < 3) {
      nextErrors.postcode = 'Enter your UK postcode or town (e.g. DE13 9EX).';
    }

    const contactVal = phoneOrEmail.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
    const digitsOnly = contactVal.replace(/\D/g, '');
    const looksLikePhone = digitsOnly.length >= 10 && digitsOnly.length <= 15;

    if (!contactVal || (!looksLikeEmail && !looksLikePhone)) {
      nextErrors.phoneOrEmail = 'Enter a valid UK phone number or email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const code = `PEC-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const whatsappText = encodeURIComponent(
    `Hi Sid, I'd like a free quote for: ${selectedNames.join(', ') || 'Exterior Cleaning'}. Postcode: ${postcode || 'TBC'}.`,
  );

  return (
    <section id="quote" className="border-b border-neutral-200 bg-neutral-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Booking Promise & Contact Channels */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-green-700">Free Quote &amp; Booking</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                Get a transparent fixed quote within 24 hours.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-neutral-600">
                Select the exterior services you need to see an instant guide range, then send your
                postcode to Sid Partridge’s team. Prefer to send photos directly? Reach us on
                WhatsApp or telephone below.
              </p>

              {/* Direct Channels */}
              <div className="mt-8 space-y-3">
                <a
                  href={`https://wa.me/447701328770?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[56px] items-center justify-between rounded-xl border border-neutral-200 bg-white px-5 py-3.5 transition-colors hover:border-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare
                      className="h-5 w-5 text-green-700 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-sm font-bold text-neutral-950">
                        WhatsApp Photo Quote
                      </div>
                      <div className="text-xs text-neutral-500">
                        Send roof or driveway photos for fast pricing
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold text-green-700 tabular-nums">
                    07701 328770
                  </span>
                </a>

                <a
                  href="tel:07701328770"
                  className="flex min-h-[56px] items-center justify-between rounded-xl border border-neutral-200 bg-white px-5 py-3.5 transition-colors hover:border-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-green-700 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-sm font-bold text-neutral-950">Call Sid Directly</div>
                      <div className="text-xs text-neutral-500">Mon–Sat · 08:00 to 18:00</div>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold text-neutral-950 tabular-nums">
                    07701 328770
                  </span>
                </a>

                <a
                  href="mailto:Sid@partridgeexteriorcleaning.co.uk"
                  className="flex min-h-[56px] items-center justify-between rounded-xl border border-neutral-200 bg-white px-5 py-3.5 transition-colors hover:border-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-5 w-5 text-green-700 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-neutral-950">Email Enquiries</div>
                      <div className="truncate text-xs text-neutral-500">
                        Sid@partridgeexteriorcleaning.co.uk
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-neutral-200 pt-5 text-xs text-neutral-500">
              No deposit required to request a site check · £10M Public Liability Insurance ·
              Burton-upon-Trent DE13 9EX
            </div>
          </div>

          {/* Right Column: Interactive Estimator & Booking Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
              {submittedRef ? (
                <div className="py-6">
                  <div className="flex items-center gap-3 text-green-700">
                    <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-bold text-neutral-950">
                      Quote Request Received
                    </h3>
                  </div>
                  <p className="mt-3 text-base text-neutral-600">
                    Thank you, <span className="font-semibold text-neutral-950">{fullName}</span>.
                    Your booking enquiry (<span className="font-mono font-semibold">{submittedRef}</span>)
                    for{' '}
                    <span className="font-semibold text-neutral-950">
                      {postcode.toUpperCase()}
                    </span>{' '}
                    is ready for review via{' '}
                    <span className="font-semibold capitalize">{contactMethod}</span>.
                  </p>

                  <div className="mt-6 rounded-lg border border-neutral-200 bg-neutral-50 p-5">
                    <div className="text-xs font-semibold text-neutral-500">Selected Services</div>
                    <ul className="mt-2 space-y-1 text-sm font-medium text-neutral-950">
                      {selectedNames.map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                    {estimateRange && (
                      <div className="mt-4 flex items-baseline justify-between border-t border-neutral-200 pt-3">
                        <span className="text-sm text-neutral-600">Estimated Guide Range</span>
                        <span className="font-mono text-lg font-bold text-green-700 tabular-nums">
                          £{estimateRange.min} – £{estimateRange.max}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`https://wa.me/447701328770?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800 whitespace-nowrap shrink-0"
                    >
                      Send Photos on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-neutral-800 hover:bg-neutral-50 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Edit Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Step 1: Select Services */}
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label className="font-display text-sm font-bold text-neutral-950">
                        1. Select Services (choose one or bundle &amp; save 8%)
                      </label>
                      {selectedIds.length > 1 && (
                        <span className="text-xs font-semibold text-green-700">
                          Multi-service bundle applied
                        </span>
                      )}
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {SERVICES.map((service) => {
                        const checked = selectedIds.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleService(service.id)}
                            aria-pressed={checked}
                            className={`flex min-h-[48px] items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 ${
                              checked
                                ? 'border-green-700 bg-green-50/70 text-neutral-950'
                                : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300'
                            }`}
                          >
                            <span className="text-sm font-semibold truncate">{service.title}</span>
                            <span className="font-mono text-xs font-medium text-neutral-600 tabular-nums shrink-0">
                              {service.priceLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p className="mt-2 text-xs font-medium text-red-700" role="alert">
                        {errors.services}
                      </p>
                    )}
                  </div>

                  {/* Step 2: Property Size */}
                  <div>
                    <label className="font-display text-sm font-bold text-neutral-950">
                      2. Property Size
                    </label>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {PROPERTY_SIZE_OPTIONS.map((opt) => {
                        const active = propertySize === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setPropertySize(opt.id)}
                            className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 ${
                              active
                                ? 'border-[#0B0F0D] bg-[#0B0F0D] text-white'
                                : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Estimate Summary Box */}
                  <div className="flex flex-col justify-between gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-5 py-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="text-xs font-semibold text-neutral-500">
                        Instant Guide Estimate
                      </div>
                      <div className="mt-0.5 text-xs text-neutral-600">
                        {selectedIds.includes('roof-cleaning')
                          ? 'Includes 2-year moss warranty & full property wash-down'
                          : 'Final fixed quote confirmed upon quick address or photo check'}
                      </div>
                    </div>
                    <div className="font-mono text-xl font-bold text-green-700 tabular-nums shrink-0">
                      {estimateRange
                        ? `£${estimateRange.min} – £${estimateRange.max}${estimateRange.custom ? '+' : ''}`
                        : 'Select a service'}
                    </div>
                  </div>

                  {/* Step 3: Contact Details */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-sm font-semibold text-neutral-800"
                      >
                        Full Name
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sarah Jenkins"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-postcode"
                        className="block text-sm font-semibold text-neutral-800"
                      >
                        Postcode or Town
                      </label>
                      <input
                        id="quote-postcode"
                        type="text"
                        value={postcode}
                        onChange={(e) => setPostcode(e.target.value)}
                        placeholder="e.g. DE13 9EX"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                      />
                      {errors.postcode && (
                        <p className="mt-1 text-xs font-medium text-red-700">{errors.postcode}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-contact"
                        className="block text-sm font-semibold text-neutral-800"
                      >
                        Phone Number or Email
                      </label>
                      <input
                        id="quote-contact"
                        type="text"
                        value={phoneOrEmail}
                        onChange={(e) => setPhoneOrEmail(e.target.value)}
                        placeholder="07700 900123 or name@email.co.uk"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                      />
                      {errors.phoneOrEmail && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                          {errors.phoneOrEmail}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-neutral-800">
                        Preferred Reply Method
                      </label>
                      <div className="mt-1.5 grid grid-cols-3 gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 p-1">
                        {(['whatsapp', 'phone', 'email'] as ContactMethod[]).map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setContactMethod(method)}
                            className={`min-h-[36px] rounded-md text-xs font-semibold capitalize transition-colors cursor-pointer ${
                              contactMethod === method
                                ? 'bg-white text-neutral-950 shadow-xs'
                                : 'text-neutral-600 hover:text-neutral-950'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-notes"
                      className="block text-sm font-semibold text-neutral-800"
                    >
                      Property Notes (optional)
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Conservatory at rear, heavy moss on north-facing roof slope..."
                      className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-green-700 px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2 cursor-pointer"
                  >
                    Request Free Fixed Quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
