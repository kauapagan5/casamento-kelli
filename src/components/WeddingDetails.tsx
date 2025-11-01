import { Calendar, Clock, MapPin, Navigation } from "lucide-react";
import { Button } from "./ui/button";
import venuePhoto from "@/assets/venue-photo.jpg";

const WeddingDetails = () => {
  const openMaps = () => {
    window.open("https://www.google.com/maps/search/?api=1&query=Chácara+Encanto+Verde+Serra+Negra+SP", "_blank");
  };

  return (
    <section id="detalhes" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-4 text-gradient-gold">
            Detalhes do Casamento
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
          <p className="text-muted-foreground text-lg">
            Marque em sua agenda e venha celebrar conosco
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Image */}
          <div className="order-2 md:order-1">
            <div className="relative overflow-hidden rounded-2xl shadow-[var(--shadow-elegant)] group">
              <img
                src={venuePhoto}
                alt="Chácara Encanto Verde"
                className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-serif text-2xl font-semibold mb-2">
                  Chácara Encanto Verde
                </h3>
                <p className="text-white/90">
                  Um lugar mágico cercado pela natureza, perfeito para celebrar nosso amor
                </p>
              </div>
            </div>
          </div>

          {/* Details Cards */}
          <div className="order-1 md:order-2 space-y-6">
            <div className="wedding-card p-6 hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-rose-gold flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold mb-2">Data</h3>
                  <p className="text-muted-foreground text-lg">12 de Abril de 2025</p>
                  <p className="text-sm text-muted-foreground mt-1">Sábado</p>
                </div>
              </div>
            </div>

            <div className="wedding-card p-6 hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-rose-gold flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold mb-2">Horário</h3>
                  <p className="text-muted-foreground text-lg">16h00</p>
                  <p className="text-sm text-muted-foreground mt-1">Cerimônia seguida de recepção</p>
                </div>
              </div>
            </div>

            <div className="wedding-card p-6 hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-rose-gold flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl font-semibold mb-2">Local</h3>
                  <p className="text-muted-foreground text-lg mb-1">
                    Chácara Encanto Verde
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Serra Negra - SP
                  </p>
                </div>
              </div>
            </div>

            <Button
              onClick={openMaps}
              className="w-full wedding-button text-lg py-6 h-auto"
            >
              <Navigation className="w-5 h-5 mr-2" />
              Como Chegar
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeddingDetails;
