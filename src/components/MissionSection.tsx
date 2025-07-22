import { useEffect, useRef, useState } from 'react';

export function MissionSection() {
  const [highlightedWord, setHighlightedWord] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      console.log('MissionSection scroll:', { 
        rectTop: rect.top, 
        rectBottom: rect.bottom, 
        viewportCenter: viewportHeight / 2,
        isInViewport: rect.top <= viewportHeight / 2 && rect.bottom >= viewportHeight / 2
      });
      
      // Check if section is in viewport
      if (rect.top <= viewportHeight / 2 && rect.bottom >= viewportHeight / 2) {
        // Determine which word should be highlighted based on scroll position
        const scrollProgress = (viewportHeight / 2 - rect.top) / rect.height;
        
        console.log('Scroll progress:', scrollProgress);
        
        if (scrollProgress < 0.33) {
          setHighlightedWord('aziende');
        } else if (scrollProgress < 0.66) {
          setHighlightedWord('scuole');
        } else {
          setHighlightedWord('pubblica-amministrazione');
        }
      } else {
        setHighlightedWord(null);
      }
    };

    // Initial call to set state on mount
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="sticky top-0 min-h-screen flex items-center justify-center bg-background z-10 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-2xl md:text-3xl lg:text-4xl leading-relaxed text-foreground">
          <span className="font-bold">Aiutiamo</span>{' '}
          <mark 
            className={`bg-yellow-primary/20 px-2 py-1 rounded transition-all duration-500 ${
              highlightedWord === 'aziende' ? 'scale-110 bg-yellow-primary text-black font-bold' : ''
            }`}
          >
            aziende
          </mark>
          ,{' '}
          <mark 
            className={`bg-yellow-primary/20 px-2 py-1 rounded transition-all duration-500 ${
              highlightedWord === 'scuole' ? 'scale-110 bg-yellow-primary text-black font-bold' : ''
            }`}
          >
            scuole
          </mark>
          {' '}e{' '}
          <mark 
            className={`bg-yellow-primary/20 px-2 py-1 rounded transition-all duration-500 ${
              highlightedWord === 'pubblica-amministrazione' ? 'scale-110 bg-yellow-primary text-black font-bold' : ''
            }`}
          >
            Pubblica Amministrazione
          </mark>
          {' '}a comprendere e applicare il potenziale dell'intelligenza artificiale attraverso percorsi formativi e progetti su misura, grazie a una{' '}
          <span className="font-bold">community di formatori certificati</span>.
        </p>
      </div>
    </section>
  );
}