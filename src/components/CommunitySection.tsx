import { CounterAnimation } from './CounterAnimation';

export function CommunitySection() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6 py-20 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-foreground">
          Community di formatori IA
        </h2>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-16 leading-relaxed">
          Siamo la community di formatori di intelligenza artificiale più grande d'Italia!
        </p>
        
        {/* Giant counter */}
        <div className="mb-8">
          <div className="text-8xl md:text-9xl font-bold text-yellow-primary">
            <CounterAnimation end={190} duration={2000} />
          </div>
          <p className="text-xl text-muted-foreground mt-4">
            formatori attivi in tutta Italia
          </p>
        </div>
      </div>
    </section>
  );
}