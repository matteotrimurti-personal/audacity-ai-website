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
            <BorderBeam duration={8} size={100} />
            <div className="bg-yellow-200 text-yellow-900 rounded-full p-4 mb-6 text-4xl z-10">
              <FaLightbulb />
            </div>
            <p className="text-base text-center font-light text-foreground z-10">
              L'AI sta rivoluzionando il modo di fare business, ma è difficile trarne davvero beneficio.
            </p>
          </div>
          <div className="relative overflow-hidden bg-muted/60 rounded-2xl p-8 flex flex-col items-center shadow-lg card-glow-animated">
            <BorderBeam duration={8} size={100} />
            <div className="bg-yellow-200 text-yellow-900 rounded-full p-4 mb-6 text-4xl z-10">
              <FaCogs />
            </div>
            <p className="text-base text-center font-light text-foreground z-10">
              Molte aziende non sanno come integrare efficacemente l'AI nei processi aziendali.
            </p>
          </div>
          <div className="relative overflow-hidden bg-muted/60 rounded-2xl p-8 flex flex-col items-center shadow-lg card-glow-animated">
            <BorderBeam duration={8} size={100} />
            <div className="bg-yellow-200 text-yellow-900 rounded-full p-4 mb-6 text-4xl z-10">
              <FaProjectDiagram />
            </div>
            <p className="text-base text-center font-light text-foreground z-10">
              Tradurre un'idea in un progetto AI concreto e realizzabile può essere una sfida complessa.
            </p>
          </div>
        </div>

        {/* Counters animati stile Bending Spoons, ora in riga */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-16 mb-20">
          <div className="flex flex-col items-center">
            <div
              className="text-7xl md:text-8xl lg:text-9xl font-black mb-2"
              style={{
                background: 'linear-gradient(90deg, #ffe066 0%, #ffe066 70%, #000 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent',
                fontFamily: 'Darker Grotesque, sans-serif',
              }}
            >
              <CounterAnimation end={500} suffix="+" />
            </div>
            <p className="text-lg md:text-xl font-light text-white text-center mt-1">manager formati</p>
          </div>
          <div className="flex flex-col items-center">
            <div
              className="text-7xl md:text-8xl lg:text-9xl font-black mb-2"
              style={{
                background: 'linear-gradient(90deg, #ffe066 0%, #ffe066 70%, #000 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent',
                fontFamily: 'Darker Grotesque, sans-serif',
              }}
            >
              <CounterAnimation end={30} suffix="+" />
            </div>
            <p className="text-lg md:text-xl font-light text-white text-center mt-1">aziende clienti</p>
          </div>
          <div className="flex flex-col items-center">
            <div
              className="text-7xl md:text-8xl lg:text-9xl font-black mb-2"
              style={{
                background: 'linear-gradient(90deg, #ffe066 0%, #ffe066 70%, #000 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent',
                fontFamily: 'Darker Grotesque, sans-serif',
              }}
            >
              <CounterAnimation end={4.8} suffix="/5" />
            </div>
            <p className="text-lg md:text-xl font-light text-white text-center mt-1">score di valutazione</p>
          </div>
        </div>
        {/* Blocco loghi clienti con marquee animata */}
        <div className="w-full flex flex-col items-center mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-foreground">Trusted by</h2>
          <div className="relative w-full max-w-5xl overflow-hidden">
            {/* Effetto fade ai lati */}
            <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-background to-transparent z-10" />
            {/* Marquee animata */}
            <div className="flex items-center gap-10 animate-marquee whitespace-nowrap">
              {logos.map((logo, i) => (
                <img
                  key={i}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-12 md:h-16 object-contain grayscale hover:grayscale-0 transition inline-block"
                />
              ))}
              {/* Duplico i loghi per effetto loop */}
              {logos.map((logo, i) => (
                <img
                  key={logos.length + i}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-12 md:h-16 object-contain grayscale hover:grayscale-0 transition inline-block"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Inizio file: definisco l'array dei loghi
const logos = [
  { src: "/logos/dussmann.png", alt: "Dussmann" },
  { src: "/logos/generali.png", alt: "Generali" },
  { src: "/logos/intesa.png", alt: "Intesa Sanpaolo" },
  { src: "/logos/bocconi.png", alt: "Bocconi" },
  { src: "/logos/ca.png", alt: "CA" },
  { src: "/logos/amazon.png", alt: "Amazon" },
  { src: "/logos/telethon.png", alt: "Telethon" },
  { src: "/logos/culligan.png", alt: "Culligan" },
  { src: "/logos/dalterfood.png", alt: "DalterFood" },
  { src: "/logos/edenred.png", alt: "Edenred" },
  { src: "/logos/kme.png", alt: "KME" },
  { src: "/logos/trigano.png", alt: "Trigano" },
];