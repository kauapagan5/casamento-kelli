import { useEffect, useRef } from "react";
import { Heart, Sparkles, Diamond } from "lucide-react";
import story1 from "@/assets/story-1.jpg";
import story2 from "@/assets/story-2.jpg";
import story3 from "@/assets/story-3.jpg";

const OurStory = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".scroll-fade-in").forEach((el, index) => {
              setTimeout(() => {
                el.classList.add("visible");
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const timeline = [
    {
      icon: Heart,
      title: "O Primeiro Encontro",
      date: "Primavera de 2019",
      description: "Nossos caminhos se cruzaram em um café aconchegante no centro da cidade. Um olhar, um sorriso, e já sabíamos que aquele encontro era especial. Conversamos por horas e o tempo simplesmente parou.",
      image: story1,
    },
    {
      icon: Sparkles,
      title: "Momentos Inesquecíveis",
      date: "2020 - 2023",
      description: "Ao longo dos anos, construímos memórias preciosas juntos. Viagens, risadas, apoio mútuo nos momentos difíceis. Cada dia ao seu lado reforçou a certeza de que encontramos nossa alma gêmea.",
      image: story3,
    },
    {
      icon: Diamond,
      title: "O Pedido",
      date: "Verão de 2024",
      description: "Em uma praia ao pôr do sol, Emílio ajoelhou-se com o coração acelerado e fez a pergunta que mudaria nossas vidas para sempre. Entre lágrimas de felicidade, Kelli disse sim, e um novo capítulo começou.",
      image: story2,
    },
  ];

  return (
    <section id="historia" ref={sectionRef} className="py-20 px-4 bg-gradient-to-b from-background to-champagne/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 scroll-fade-in">
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-4 text-gradient-gold">
            Nossa História
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Uma jornada de amor, cumplicidade e sonhos compartilhados
          </p>
        </div>

        <div className="space-y-20">
          {timeline.map((item, index) => {
            const Icon = item.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`scroll-fade-in flex flex-col ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                } gap-8 items-center`}
              >
                {/* Image */}
                <div className="w-full md:w-1/2">
                  <div className="relative group overflow-hidden rounded-2xl shadow-[var(--shadow-elegant)]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>

                {/* Content */}
                <div className="w-full md:w-1/2 space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-gold to-rose-gold shadow-[var(--shadow-soft)]">
                    <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="font-serif text-3xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  
                  <p className="text-primary font-medium">{item.date}</p>
                  
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurStory;
