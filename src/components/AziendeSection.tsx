import { CounterAnimation } from './CounterAnimation';

export function AziendeSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-16 text-foreground">
          Aziende
        </h2>
        
        {/* Three columns */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="animate-fade-in opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            <p className="text-lg text-muted-foreground leading-relaxed">
              L'AI sta rivoluzionando il modo di fare business, ma è difficile trarne davvero beneficio.
            </p>
          </div>
          <div className="animate-fade-in opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Molte aziende non sanno come integrare efficacemente l'AI nei processi aziendali.
            </p>
          </div>
          <div className="animate-fade-in opacity-0" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Tradurre un'idea in un progetto AI concreto e realizzabile può essere una sfida complessa.
            </p>
          </div>
        </div>
        
        {/* Counters */}
        <div className="grid md:grid-cols-3 gap-8 mb-20 text-center">
          <div>
            <div className="text-4xl md:text-5xl font-bold text-yellow-primary mb-2">
              <CounterAnimation end={500} suffix="+" />
            </div>
            <p className="text-muted-foreground">manager formati</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-yellow-primary mb-2">
              <CounterAnimation end={30} suffix="+" />
            </div>
            <p className="text-muted-foreground">aziende clienti</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-yellow-primary mb-2">
              <CounterAnimation end={4.8} suffix="/5" />
            </div>
            <p className="text-muted-foreground">score di valutazione</p>
          </div>
        </div>
        
        {/* Logo wall */}
        <div className="text-center">
          <h3 className="text-xl text-muted-foreground mb-8">Trusted by</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 items-center justify-items-center">
            {['Telethon', 'Dussmann', 'Generali', 'Intesa Sanpaolo', 'Amazon', 'Crédit Agricole', 'Bocconi'].map((company) => (
              <div key={company} className="grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
                <div className="bg-muted rounded-lg p-4 min-h-[60px] flex items-center justify-center">
                  <span className="text-sm font-medium">{company}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}