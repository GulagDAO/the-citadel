import { useState } from 'react';
import Header from './components/Header';
import PortalGrid from './components/PortalGrid';
import Footer from './components/Footer';
import DevelopmentModal from './components/DevelopmentModal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPortal, setSelectedPortal] = useState<string>('');

  const handlePortalClick = (portalName: string) => {
    setSelectedPortal(portalName);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background via-background to-accent/5">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-8 md:py-12">
        <PortalGrid onPortalClick={handlePortalClick} />
      </main>
      <Footer />
      <DevelopmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        portalName={selectedPortal}
      />
    </div>
  );
}
