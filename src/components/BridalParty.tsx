import { Users, Heart } from "lucide-react";

const BridalParty = () => {
  const bridesmaids = [
    { name: "Ana Paula Silva", role: "Madrinha", description: "Melhor amiga desde a infância" },
    { name: "Juliana Santos", role: "Madrinha", description: "A irmã que a vida me deu" },
    { name: "Mariana Costa", role: "Madrinha", description: "Confidente de todas as horas" },
  ];

  const groomsmen = [
    { name: "Pedro Guedes", role: "Padrinho", description: "Irmão e melhor amigo" },
    { name: "Rafael Oliveira", role: "Padrinho", description: "Amigo desde a faculdade" },
    { name: "Lucas Ferreira", role: "Padrinho", description: "Companheiro de aventuras" },
  ];

  const PartyMember = ({ name, role, description }: { name: string; role: string; description: string }) => (
    <div className="wedding-card p-6 text-center hover:shadow-[var(--shadow-elegant)] transition-all duration-300 group">
      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-light to-champagne flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <Heart className="w-10 h-10 text-primary" strokeWidth={1.5} />
      </div>
      <h3 className="font-serif text-xl font-semibold mb-1">{name}</h3>
      <p className="text-primary font-medium text-sm mb-2">{role}</p>
      <p className="text-muted-foreground text-sm italic">{description}</p>
    </div>
  );

  return (
    <section id="padrinhos" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-gold to-rose-gold shadow-[var(--shadow-soft)] mb-6">
            <Users className="w-10 h-10 text-white" strokeWidth={1.5} />
          </div>
          
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-4 text-gradient-gold">
            Padrinhos & Madrinhas
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
          <p className="text-muted-foreground text-lg">
            As pessoas especiais que estarão ao nosso lado neste dia inesquecível
          </p>
        </div>

        <div className="space-y-12">
          {/* Madrinhas */}
          <div>
            <h3 className="font-serif text-3xl font-semibold text-center mb-8 text-primary">
              Madrinhas da Noiva
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {bridesmaids.map((person, index) => (
                <PartyMember key={index} {...person} />
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center py-8">
            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent w-full max-w-md" />
          </div>

          {/* Padrinhos */}
          <div>
            <h3 className="font-serif text-3xl font-semibold text-center mb-8 text-primary">
              Padrinhos do Noivo
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {groomsmen.map((person, index) => (
                <PartyMember key={index} {...person} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BridalParty;
