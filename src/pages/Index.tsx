import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import OurStory from "@/components/OurStory";
import WeddingDetails from "@/components/WeddingDetails";
import GiftRegistry from "@/components/GiftRegistry";
import BridalParty from "@/components/BridalParty";
import Gallery from "@/components/Gallery";
import RSVP from "@/components/RSVP";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <OurStory />
        <WeddingDetails />
        <GiftRegistry />
        <BridalParty />
        <Gallery />
        <RSVP />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
