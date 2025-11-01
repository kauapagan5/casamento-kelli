import { Heart, Instagram, Facebook, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-background to-champagne/50 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-6">
          <Heart className="w-12 h-12 mx-auto text-primary animate-float" strokeWidth={1.5} />
          
          <div>
            <p className="font-serif text-2xl md:text-3xl font-semibold mb-2 text-gradient-gold">
              Com amor, Emílio & Kelli
            </p>
            <p className="text-muted-foreground text-lg">
              Mal podemos esperar para celebrar com você!
            </p>
          </div>

          <div className="flex justify-center gap-6 py-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-rose-gold flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-[var(--shadow-soft)]"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-rose-gold flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-[var(--shadow-soft)]"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6 text-white" />
            </a>
            <a
              href="mailto:emilio.kelli@casamento.com"
              className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-rose-gold flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-[var(--shadow-soft)]"
              aria-label="Email"
            >
              <Mail className="w-6 h-6 text-white" />
            </a>
          </div>

          <div className="pt-6 border-t border-border/50">
            <p className="text-sm text-muted-foreground">
              © 2025 Emílio & Kelli. Todos os direitos reservados.
            </p>
            <p className="text-xs text-muted-foreground/70 mt-2">
              Criado com ❤️ e muito carinho
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
