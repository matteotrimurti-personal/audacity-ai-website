import React from 'react';
import { MissionSection } from './MissionSection';
const AziendeSection = React.lazy(() => import('./AziendeSection'));
const ScuoleSection = React.lazy(() => import('./ScuoleSection'));
const PubblicaAmministrazioneSection = React.lazy(() => import('./PubblicaAmministrazioneSection'));

export function ExpandingSections() {
  return (
    <section className="relative bg-background">
      <div className="pt-8 pb-8">
        <MissionSection />
      </div>
      <div className="flex flex-col gap-0">
        <React.Suspense fallback={<div className="text-center py-20">Caricamento...</div>}>
          <AziendeSection />
          <ScuoleSection />
          <PubblicaAmministrazioneSection />
        </React.Suspense>
      </div>
    </section>
  );
} 