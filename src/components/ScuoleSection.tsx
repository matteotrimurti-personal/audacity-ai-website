import { CounterAnimation } from './CounterAnimation';

export function ScuoleSection() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6 py-20 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-foreground">
          Scuole
        </h2>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-16 leading-relaxed">
          Portiamo l'Intelligenza Artificiale nelle scuole. Siamo leader in Italia per la formazione AI di docenti, studenti e personale ATA.
        </p>
        
        {/* Counters */}
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="text-4xl md:text-5xl font-bold text-yellow-primary mb-2">
              <CounterAnimation end={420} />
            </div>
            <p className="text-muted-foreground">scuole servite</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-yellow-primary mb-2">
              <CounterAnimation end={15000} />
            </div>
            <p className="text-muted-foreground">ore di formazione erogate</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-yellow-primary mb-2">
              <CounterAnimation end={16000} />
            </div>
            <p className="text-muted-foreground">docenti formati</p>
          </div>
        </div>
      </div>
    </section>
  );
}