import React, { useState } from 'react';
import { NavbarAndRail } from './components/NavbarAndRail';
import { HeroSection } from './components/HeroSection';
import { AboutPillarsSection } from './components/AboutPillarsSection';
import { DirectionsAndCasesSection } from './components/DirectionsAndCasesSection';
import { ServiceProcessSection } from './components/ServiceProcessSection';
import { ConversionCalculatorSection } from './components/ConversionCalculatorSection';
import { ReviewsAndFooterSection } from './components/ReviewsAndFooterSection';
import { AuditModal, CaseModal, ServicesCatalogModal } from './components/Modals';
import { PortfolioCase } from './data/studioData';

export const App: React.FC = () => {
  const [auditOpen, setAuditOpen] = useState(false);
  const [auditNote, setAuditNote] = useState('');
  const [selectedCase, setSelectedCase] = useState<PortfolioCase | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);

  const handleOpenAudit = (presetNote = '') => {
    setAuditNote(presetNote);
    setAuditOpen(true);
  };

  const handleRequestSimilar = (caseTitle: string) => {
    setSelectedCase(null);
    handleOpenAudit(`Запит на подібний проєкт до кейсу «${caseTitle}»`);
  };

  return (
    <div className="architectural-grid drafting-lines min-h-screen bg-[#16271F] text-[#ECEAE4]">
      <NavbarAndRail onOpenAudit={handleOpenAudit} />

      <main>
        <HeroSection onOpenAudit={handleOpenAudit} />
        <AboutPillarsSection onOpenAudit={handleOpenAudit} />
        <DirectionsAndCasesSection
          onSelectCase={setSelectedCase}
          onOpenServices={() => setServicesOpen(true)}
        />
        <ServiceProcessSection onOpenAudit={handleOpenAudit} />
        <ConversionCalculatorSection onOpenAudit={handleOpenAudit} />
        <ReviewsAndFooterSection onOpenAudit={handleOpenAudit} />
      </main>

      <AuditModal
        isOpen={auditOpen}
        presetNote={auditNote}
        onClose={() => setAuditOpen(false)}
      />

      <CaseModal
        caseItem={selectedCase}
        onClose={() => setSelectedCase(null)}
        onRequestSimilar={handleRequestSimilar}
      />

      <ServicesCatalogModal
        isOpen={servicesOpen}
        onClose={() => setServicesOpen(false)}
        onOpenAudit={handleOpenAudit}
      />
    </div>
  );
};

export default App;
