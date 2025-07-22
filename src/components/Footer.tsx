import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="bg-background border-t border-border px-6 py-20">
      <div className="max-w-6xl mx-auto">
        {/* Contact Form Section */}
        <div id="contact" className="mb-16">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Conosciamoci
            </h2>
            <p className="text-lg text-muted-foreground">
              Iniziamo insieme il tuo percorso di trasformazione AI
            </p>
          </div>
          
          <form className="max-w-lg mx-auto space-y-6">
            <div>
              <input
                type="text"
                placeholder="Nome"
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-yellow-primary"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-yellow-primary"
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Azienda"
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-yellow-primary"
              />
            </div>
            <div>
              <textarea
                rows={4}
                placeholder="Raccontaci del tuo progetto"
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-yellow-primary resize-none"
              />
            </div>
            <Button 
              type="submit" 
              variant="yellow" 
              size="lg" 
              className="w-full rounded-full"
            >
              Invia Messaggio
            </Button>
          </form>
        </div>
        
        {/* Footer Links */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-bold text-foreground mb-4">Yellow Tech</h3>
            <p className="text-sm text-muted-foreground">
              Guidiamo l'Italia nel futuro attraverso la trasformazione AI.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Servizi</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-yellow-primary transition-colors">Formazione Aziende</a></li>
              <li><a href="#" className="hover:text-yellow-primary transition-colors">Formazione Scuole</a></li>
              <li><a href="#" className="hover:text-yellow-primary transition-colors">Consulenza PA</a></li>
              <li><a href="#" className="hover:text-yellow-primary transition-colors">Community</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Risorse</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-yellow-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-yellow-primary transition-colors">Case Study</a></li>
              <li><a href="#" className="hover:text-yellow-primary transition-colors">Webinar</a></li>
              <li><a href="#" className="hover:text-yellow-primary transition-colors">Download</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contatti</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>info@yellowtech.it</li>
              <li>+39 02 1234 5678</li>
              <li>Milano, Italia</li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Yellow Tech. Tutti i diritti riservati.</p>
        </div>
      </div>
    </footer>
  );
}