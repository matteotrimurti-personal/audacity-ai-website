import { CounterAnimation } from './CounterAnimation';

function FormattedCounter({ end, ...props }: { end: number; suffix?: string }) {
  // Mostra il numero con la virgola per i migliaia
  return <span>{end.toLocaleString()}</span>;
}

const ScuoleSection = () => (
  <section className="min-h-[60vh] flex flex-col items-center justify-center bg-background py-20">
    <h1
      className="text-center text-6xl md:text-8xl lg:text-9xl tracking-tight mb-10 text-foreground"
      style={{ lineHeight: 1.1, fontFamily: 'Darker Grotesque, sans-serif', fontWeight: 500 }}
    >
      Scuole
    </h1>
    <p className="text-xl md:text-2xl text-center text-foreground max-w-2xl mb-16 font-light px-2 md:px-6">
      Portiamo l’Intelligenza Artificiale nelle scuole. Siamo Leader in Italia per la formazione AI di docenti, studenti e personale ATA.
    </p>
    <div className="flex flex-col md:flex-row items-center justify-center gap-16">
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
          <FormattedCounter end={420} />
        </div>
        <p className="text-lg md:text-xl font-light text-white text-center mt-1">scuole servite</p>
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
          <FormattedCounter end={15000} />
        </div>
        <p className="text-lg md:text-xl font-light text-white text-center mt-1">ore di formazione erogate</p>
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
          <FormattedCounter end={16000} />
        </div>
        <p className="text-lg md:text-xl font-light text-white text-center mt-1">docenti formati</p>
      </div>
    </div>
  </section>
);

export default ScuoleSection;