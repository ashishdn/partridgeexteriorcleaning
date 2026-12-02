import {useState} from 'react';
import {ShieldCheck, Star} from 'lucide-react';
import {PROCESS_STEPS, TESTIMONIALS} from '../data/services';

interface MethodAndProofSectionProps {
  onBookRoofClean: () => void;
}

export function MethodAndProofSection({onBookRoofClean}: MethodAndProofSectionProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [proofImgFailed, setProofImgFailed] = useState(false);

  const activeStep = PROCESS_STEPS[activeStepIndex];

  return (
    <>
      {/* 4-Step Surface-Safe Process */}
      <section id="method" className="border-b border-neutral-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Visual Transformation & Interactive Stage Note */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-sm font-semibold text-green-700">How We Work</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                  Four controlled stages. Zero tile damage.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-neutral-600">
                  Harsh jet-washing strips protective tile coatings and forces water under felt. Our
                  four-stage workflow pairs manual scraping with low-pressure steam and HSE-licensed
                  biocides.
                </p>
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-neutral-200 bg-[#0B0F0D]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {!proofImgFailed ? (
                    <img
                      src="/src/assets/images/service_roof_cleaning_1796203137873.jpg"
                      alt="Contrast between moss-covered roof tiles and freshly steam-sanitised terracotta tiles"
                      referrerPolicy="no-referrer"
                      onError={() => setProofImgFailed(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
                      <ShieldCheck className="h-10 w-10 text-green-400" aria-hidden="true" />
                      <p className="mt-3 font-display text-lg font-semibold">
                        2-Year Moss-Free Warranty
                      </p>
                    </div>
                  )}
                </div>

                <div className="border-t border-neutral-800 bg-[#0B0F0D] p-5 text-white">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-green-400">
                      Stage {activeStep.number} of 04
                    </span>
                    <span className="text-xs text-neutral-400">{activeStep.standard}</span>
                  </div>
                  <p className="mt-1.5 font-display text-base font-semibold text-white">
                    {activeStep.title}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive 4-Step Editorial List */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div className="divide-y divide-neutral-200 border-y border-neutral-200">
                {PROCESS_STEPS.map((step, index) => {
                  const isActive = index === activeStepIndex;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveStepIndex(index)}
                      className={`w-full py-5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 cursor-pointer sm:py-6 ${
                        isActive
                          ? 'rounded-lg bg-neutral-50 px-4 sm:px-5'
                          : 'px-2 hover:bg-neutral-50/70'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3 sm:gap-4">
                          <span
                            className={`font-mono text-sm font-semibold tabular-nums ${
                              isActive ? 'text-green-700' : 'text-neutral-400'
                            }`}
                          >
                            {step.number}.
                          </span>
                          <h3 className="font-display text-lg font-bold text-neutral-950 sm:text-xl">
                            {step.title}
                          </h3>
                        </div>
                        <span className="hidden text-xs font-medium text-neutral-500 sm:inline whitespace-nowrap shrink-0">
                          {step.standard}
                        </span>
                      </div>
                      <p className="mt-2 pl-7 text-sm leading-relaxed text-neutral-600 sm:pl-9 sm:text-[15px]">
                        {step.detail}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <p className="font-display text-base font-bold text-neutral-950">
                    Every full roof clean includes our 2-year moss-free warranty.
                  </p>
                  <p className="mt-1 text-sm text-neutral-600">
                    Plus a complimentary full wash-down of walls, gutters, fascias, and paths.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onBookRoofClean}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                >
                  Estimate Roof Clean
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof & Verified Local Reviews */}
      <section
        id="reviews"
        className="border-b border-neutral-800 bg-gradient-to-b from-[#0B0F0D] via-[#0B1410] to-[#0B0F0D] py-14 text-white sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-emerald-400">Customer Proof</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Trusted by homeowners across Burton-upon-Trent and the Midlands.
              </h2>
            </div>

            <div className="flex items-center gap-3 text-sm text-neutral-300">
              <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="font-mono font-semibold text-white tabular-nums">5.0 / 5.0</span>
              <span className="text-neutral-500">·</span>
              <span>Verified Homeowner Feedback</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-xl border border-emerald-900/50 bg-[#0E1712] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-400">
                    <span>{review.service}</span>
                    <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 stars">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-emerald-400">
                    Outcome: {review.beforeAfterOutcome}
                  </p>

                  <blockquote className="mt-3 text-sm leading-relaxed text-neutral-200 sm:text-[15px]">
                    “{review.quote}”
                  </blockquote>
                </div>

                <footer className="mt-6 border-t border-emerald-900/40 pt-4">
                  <div className="font-display text-sm font-semibold text-white">
                    {review.author}
                  </div>
                  <div className="mt-0.5 text-xs text-neutral-400">{review.location}</div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
