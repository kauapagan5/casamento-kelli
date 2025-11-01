import { Heart } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "@/assets/hero-couple.jpg";

const Hero = () => {
  const scrollToRSVP = () => {
    const element = document.getElementById("confirmar");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Emílio Guedes e Kelli Pagan - Casamento 12 de Abril de 2025"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 py-32">
        <div className="animate-fade-in-slow">
          <Heart className="w-16 h-16 mx-auto mb-8 text-gold animate-float" strokeWidth={1.5} />
          
          <h1 className="font-serif text-6xl md:text-8xl font-bold mb-4 text-white">
            Emílio & Kelli
          </h1>
          
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8" />
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Dois corações, uma só história<br />
            Venha celebrar conosco esse amor eterno
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={scrollToRSVP}
              className="wedding-button text-lg px-10 py-6 h-auto"
            >
              Confirmar Presença
            </Button>
          </div>

          <div className="mt-16 text-white/80 font-medium">
            <p className="text-lg mb-2">12 de Abril de 2025</p>
            <p className="text-md">Chácara Encanto Verde • Serra Negra - SP</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
