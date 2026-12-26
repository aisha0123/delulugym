import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProgramsSection } from './components/ProgramsSection';
import { MembershipSection } from './components/MembershipSection';
import { TrainersSection } from './components/TrainersSection';
import { TransformationsSection } from './components/TransformationsSection';
import { GallerySection } from './components/GallerySection';
import { FaqAndContactSection } from './components/FaqAndContactSection';
import {
  FloatingUtilityControls,
  Footer,
  GalleryLightboxModal,
  JoinMembershipModal,
  ProgramDetailModal,
} from './components/ModalsAndFloatingControls';
import { FitnessProgram, GalleryItem, MembershipPlan, TrainerProfile } from './types/gym';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState<FitnessProgram | null>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);

  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const [selectedBilling, setSelectedBilling] = useState<'monthly' | 'annual'>('monthly');
  const [selectedContext, setSelectedContext] = useState<string | undefined>(undefined);
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerProfile | null>(null);

  const openGeneralJoin = () => {
    setSelectedPlan(null);
    setSelectedTrainer(null);
    setSelectedContext(undefined);
    setJoinModalOpen(true);
  };

  const handleChoosePlan = (plan: MembershipPlan, billing: 'monthly' | 'annual') => {
    setSelectedPlan(plan);
    setSelectedBilling(billing);
    setSelectedTrainer(null);
    setSelectedContext(undefined);
    setJoinModalOpen(true);
  };

  const handleBookTrainer = (trainer: TrainerProfile) => {
    setSelectedTrainer(trainer);
    setSelectedPlan(null);
    setSelectedContext(undefined);
    setJoinModalOpen(true);
  };

  const handleBookProgramTrial = (programTitle: string) => {
    setSelectedProgram(null);
    setSelectedTrainer(null);
    setSelectedPlan(null);
    setSelectedContext(programTitle);
    setJoinModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <Navbar onOpenJoin={openGeneralJoin} />

      <main>
        <HeroSection onJoinNow={openGeneralJoin} />
        <AboutSection />
        <ProgramsSection onSelectProgram={setSelectedProgram} />
        <MembershipSection onChoosePlan={handleChoosePlan} />
        <TrainersSection onBookTrainer={handleBookTrainer} />
        <TransformationsSection />
        <GallerySection onSelectImage={setSelectedGalleryItem} />
        <FaqAndContactSection />
      </main>

      <Footer />
      <FloatingUtilityControls />

      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onBookProgram={handleBookProgramTrial}
      />

      <JoinMembershipModal
        isOpen={joinModalOpen}
        initialPlan={selectedPlan}
        initialBilling={selectedBilling}
        initialContext={selectedContext}
        trainer={selectedTrainer}
        onClose={() => setJoinModalOpen(false)}
      />

      <GalleryLightboxModal
        item={selectedGalleryItem}
        onSelect={setSelectedGalleryItem}
        onClose={() => setSelectedGalleryItem(null)}
      />
    </div>
  );
}
