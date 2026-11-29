import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import SocialLinks from "@/components/SocialLinks";
import Actualites from "@/components/Actualites";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Actualites />
      <SocialLinks />
      <Footer />
    </div>
  );
};

export default Index;
