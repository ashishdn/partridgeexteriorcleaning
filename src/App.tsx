import {useState} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {MethodAndProofSection} from './components/MethodAndProofSection';
import {PricingAndAreasSection} from './components/PricingAndAreasSection';
import {QuoteBookingSection} from './components/QuoteBookingSection';
import {ServicesSection} from './components/ServicesSection';

export default function App() {
  const [preselectedSelection, setPreselectedSelection] = useState<{
    ids: string[];
    replace: boolean;
    seq: number;
  } | null>(null);

  const scrollToQuote = (serviceIds?: string[], replace = false) => {
    if (serviceIds && serviceIds.length > 0) {
      setPreselectedSelection((prev) => ({
        ids: serviceIds,
        replace,
        seq: (prev?.seq ?? 0) + 1,
      }));
    }
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-950">
      <Header onRequestQuote={() => scrollToQuote()} />
      <main>
        <HeroSection onPrimaryCta={() => scrollToQuote()} />
        <ServicesSection onSelectServiceForQuote={(id) => scrollToQuote([id], false)} />
        <MethodAndProofSection onBookRoofClean={() => scrollToQuote(['roof-cleaning'], false)} />
        <PricingAndAreasSection
          onSelectService={(id) => scrollToQuote([id], false)}
          onSelectBundle={(ids) => scrollToQuote(ids, true)}
        />
        <QuoteBookingSection preselectedSelection={preselectedSelection} />
      </main>
      <Footer onBookQuote={() => scrollToQuote()} />
    </div>
  );
}
