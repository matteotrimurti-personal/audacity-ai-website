import { CounterAnimation } from './CounterAnimation';
import { FaLightbulb, FaCogs, FaProjectDiagram } from 'react-icons/fa';
import { BorderBeam } from './ui/border-beam';

export default function AziendeSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 bg-background">
      <div className="max-w-5xl w-full mx-auto">
        {/* Titolo grande stile Bending Spoons */}
        <h1
          className="text-center text-6xl md:text-8xl lg:text-9xl tracking-tight mb-16 text-foreground"
          style={{ lineHeight: 1.1, fontFamily: 'Darker Grotesque, sans-serif', fontWeight: 500 }}
        >
          Aziende
        </h1>

        {/* Blocco a 3 colonne con icone e testo + border beam */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="relative overflow-hidden bg-muted/60 rounded-2xl p-8 flex flex-col items-center shadow-lg card-glow-animated">
            <BorderBeam size={90} colorFrom="#ffe066" colorTo="#fff" borderWidth={2} />
            <div className="bg-yellow-200 text-yellow-900 rounded-full p-4 mb-6 text-4xl z-10">
              <FaLightbulb />
            </div>
            <p className="text-base text-center font-light text-foreground z-10">
              L'AI sta rivoluzionando il modo di fare business, ma è difficile trarne davvero beneficio.
            </p>
          </div>
          <div className="relative overflow-hidden bg-muted/60 rounded-2xl p-8 flex flex-col items-center shadow-lg card-glow-animated">
            <BorderBeam size={90} colorFrom="#ffe066" colorTo="#fff" borderWidth={2} />
            <div className="bg-yellow-200 text-yellow-900 rounded-full p-4 mb-6 text-4xl z-10">
              <FaCogs />
            </div>
            <p className="text-base text-center font-light text-foreground z-10">
              Molte aziende non sanno come integrare efficacemente l'AI nei processi aziendali.
            </p>
          </div>
          <div className="relative overflow-hidden bg-muted/60 rounded-2xl p-8 flex flex-col items-center shadow-lg card-glow-animated">
            <BorderBeam size={90} colorFrom="#ffe066" colorTo="#fff" borderWidth={2} />
            <div className="bg-yellow-200 text-yellow-900 rounded-full p-4 mb-6 text-4xl z-10">
              <FaProjectDiagram />
            </div>
            <p className="text-base text-center font-light text-foreground z-10">
              Tradurre un'idea in un progetto AI concreto e realizzabile può essere una sfida complessa.
            </p>
          </div>
        </div>

        {/* Counters animati stile Bending Spoons, ora in colonna */}
        <div className="flex flex-col items-center gap-16 mb-20">
          <div>
            <div
              className="text-7xl md:text-8xl lg:text-9xl font-black mb-4"
              style={{
                background: 'linear-gradient(90deg, #ffe066 0%, #ffe066 70%, #fff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent',
                fontFamily: 'Darker Grotesque, sans-serif',
              }}
            >
              <CounterAnimation end={500} suffix="+" />
            </div>
            <p className="text-2xl md:text-3xl font-medium text-white">manager formati</p>
          </div>
          <div>
            <div
              className="text-7xl md:text-8xl lg:text-9xl font-black mb-4"
              style={{
                background: 'linear-gradient(90deg, #ffe066 0%, #ffe066 70%, #fff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent',
                fontFamily: 'Darker Grotesque, sans-serif',
              }}
            >
              <CounterAnimation end={30} suffix="+" />
            </div>
            <p className="text-2xl md:text-3xl font-medium text-white">aziende clienti</p>
          </div>
          <div>
            <div
              className="text-7xl md:text-8xl lg:text-9xl font-black mb-4"
              style={{
                background: 'linear-gradient(90deg, #ffe066 0%, #ffe066 70%, #fff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent',
                fontFamily: 'Darker Grotesque, sans-serif',
              }}
            >
              <CounterAnimation end={4.8} suffix="/5" />
            </div>
            <p className="text-2xl md:text-3xl font-medium text-white">score di valutazione</p>
          </div>
        </div>
      </div>
    </section>
  );
}