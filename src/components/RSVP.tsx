import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useToast } from "@/hooks/use-toast";

const RSVP = () => {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    guests: "1",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      toast({
        title: "Confirmação recebida! 🎉",
        description: "Obrigado por confirmar sua presença. Mal podemos esperar para celebrar com você!",
      });
    }, 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSubmitted) {
    return (
      <section id="confirmar" className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-2xl">
          <div className="wedding-card p-12 text-center space-y-6">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-gold to-rose-gold shadow-[var(--shadow-soft)] animate-scale-in">
              <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={2} />
            </div>
            
            <h3 className="font-serif text-4xl font-bold text-gradient-gold">
              Confirmação Recebida!
            </h3>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Obrigado por fazer parte desse momento tão especial!<br />
              Estamos ansiosos para celebrar nosso amor com você.
            </p>

            <div className="pt-6">
              <p className="text-primary font-semibold text-lg">
                Até logo! ❤️
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="confirmar" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-4 text-gradient-gold">
            Confirme sua Presença
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
          <p className="text-muted-foreground text-lg">
            Sua presença é o nosso maior presente
          </p>
        </div>

        <form onSubmit={handleSubmit} className="wedding-card p-8 md:p-12 space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-foreground">
              Nome Completo *
            </label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Digite seu nome completo"
              className="h-12 text-base border-2 focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="guests" className="block text-sm font-medium text-foreground">
              Número de Acompanhantes *
            </label>
            <Input
              id="guests"
              name="guests"
              type="number"
              min="0"
              max="5"
              value={formData.guests}
              onChange={handleChange}
              required
              className="h-12 text-base border-2 focus:border-primary"
            />
            <p className="text-xs text-muted-foreground">
              Informe quantas pessoas virão com você (além de você mesmo)
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="block text-sm font-medium text-foreground">
              Mensagem (Opcional)
            </label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Deixe uma mensagem carinhosa para os noivos..."
              rows={4}
              className="text-base border-2 focus:border-primary resize-none"
            />
          </div>

          <Button
            type="submit"
            className="w-full wedding-button text-lg py-6 h-auto"
          >
            <Send className="w-5 h-5 mr-2" />
            Confirmar Presença
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Por favor, confirme até 15 de março de 2025
          </p>
        </form>
      </div>
    </section>
  );
};

export default RSVP;
