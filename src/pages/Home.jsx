import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      <main className="bg-slate-50 text-slate-900">
        <div id="home">
          <Hero />
        </div>
        
        <Card />

        <div id="features">
          <Features />
        </div>

        <div id="how-it-works">
          <HowItWorks />
        </div>

        <div id="about">
          <CTA />
        </div>

        <div id="contact">
          <Footer />
        </div>
      </main>
    </>
  );
};

export default Home;