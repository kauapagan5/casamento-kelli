import { Gift, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";

const GiftRegistry = () => {
  const giftLists = [
    {
      store: "Amazon",
      url: "https://www.amazon.com.br",
      icon: "🛒",
    },
    {
      store: "Magazine Luiza",
      url: "https://www.magazineluiza.com.br",
      icon: "🎁",
    },
  ];

  return (
    <section id="presentes" className="py-20 px-4 bg-gradient-to-b from-champagne/30 to-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-gold to-rose-gold shadow-[var(--shadow-soft)] mb-6">
            <Gift className="w-10 h-10 text-white" strokeWidth={1.5} />
          </div>
          
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-4 text-gradient-gold">
            Lista de Presentes
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
        </div>

        <div className="wedding-card p-8 md:p-12 text-center space-y-8">
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            O melhor presente é a sua presença, mas se quiser nos presentear,
            aqui estão algumas ideias que nos ajudarão a começar nossa nova vida juntos
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {giftLists.map((list, index) => (
              <Button
                key={index}
                onClick={() => window.open(list.url, "_blank")}
                variant="outline"
                className="h-auto py-6 px-8 text-lg font-medium border-2 border-primary/20 hover:border-primary hover:bg-primary/5 transition-all duration-300 group"
              >
                <span className="text-3xl mr-3">{list.icon}</span>
                <span className="flex-1">{list.store}</span>
                <ExternalLink className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            ))}
          </div>

          <div className="pt-6 border-t border-border/50">
            <p className="text-muted-foreground italic">
              "O amor não consiste em olhar um para o outro, mas sim em olhar juntos na mesma direção."
            </p>
            <p className="text-sm text-muted-foreground/70 mt-2">— Antoine de Saint-Exupéry</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GiftRegistry;
