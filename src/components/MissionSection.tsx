import React, { useEffect, useRef, useState } from 'react';

export function MissionSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
        else setVisible(false);
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full flex justify-center items-center min-h-[40vh] py-24 md:py-32 bg-background">
      <div
        ref={ref}
        className={`mx-auto text-center max-w-7xl transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        style={{ paddingLeft: '5vw', paddingRight: '5vw' }}
      >
        <h2
          className="text-2xl md:text-4xl lg:text-5xl font-medium"
          style={{
            fontFamily: 'Darker Grotesque, sans-serif',
            fontWeight: 500,
            background: 'linear-gradient(90deg, #ffe066 0%, #fff 70%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Aiutiamo <span style={{ fontWeight: 900 }}>aziende</span>, <span style={{ fontWeight: 900 }}>scuole</span> e <span style={{ fontWeight: 900 }}>pubblica amministrazione</span> a comprendere e applicare il potenziale dell’intelligenza artificiale attraverso percorsi formativi e progetti su misura, grazie a una community di formatori certificati.
        </h2>
      </div>
    </section>
  );
}