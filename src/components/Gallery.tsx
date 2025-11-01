import { Camera } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const Gallery = () => {
  const photos = [
    { src: gallery1, alt: "Foto 1", span: "md:row-span-2" },
    { src: gallery2, alt: "Foto 2", span: "md:col-span-2" },
    { src: gallery3, alt: "Foto 3", span: "md:row-span-2" },
    { src: gallery4, alt: "Foto 4", span: "md:col-span-2" },
  ];

  return (
    <section id="galeria" className="py-20 px-4 bg-gradient-to-b from-champagne/30 to-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-gold to-rose-gold shadow-[var(--shadow-soft)] mb-6">
            <Camera className="w-10 h-10 text-white" strokeWidth={1.5} />
          </div>
          
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-4 text-gradient-gold">
            Galeria de Momentos
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
          <p className="text-muted-foreground text-lg">
            Momentos especiais capturados ao longo de nossa jornada
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 auto-rows-[300px]">
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-xl shadow-[var(--shadow-elegant)] group cursor-pointer ${photo.span}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <p className="text-white font-serif text-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {photo.alt}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground italic text-lg">
            "Cada foto conta uma parte da nossa história de amor"
          </p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
