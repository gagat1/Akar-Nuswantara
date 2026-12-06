import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {CommitmentAndCtaSection} from './components/CommitmentAndCtaSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {PortfolioSection} from './components/PortfolioSection';
import {ServicesSection} from './components/ServicesSection';
import {WhyChooseUsSection} from './components/WhyChooseUsSection';
import {WorkflowSection} from './components/WorkflowSection';

export default function App() {
  const [selectedNeed, setSelectedNeed] = useState<string>('');

  return (
    <div className="min-h-screen flex flex-col bg-bone text-charcoal font-sans">
      <Header />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ServicesSection onSelectServiceForContact={setSelectedNeed} />
        <WhyChooseUsSection />
        <WorkflowSection />
        <PortfolioSection onSelectCategoryForContact={setSelectedNeed} />
        <CommitmentAndCtaSection />
        <ContactSection preselectedNeed={selectedNeed} />
      </main>
      <Footer />
    </div>
  );
}
