import { ArrowRight, PlayCircle, Heart, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Hero = () => {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-container">
          <div className="hero-left">
            <span className="hero-tag">
              <Heart size={16} />
              Every Life Deserves Care
            </span>
            <h1 className="hero-title">
              AI-Powered <span> Homeless </span> Assistance Platform
            </h1>
            <p className="hero-text">
              HopeLink helps citizens report people who may need assistance using
              Photo, Video, Voice, and Live Location, enabling NGOs and
              authorities to respond quickly and responsibly.
            </p>
            <div className="hero-buttons">
              <Link to="/report">
                <button className="btn-primary">
                  🚨 Report Now <ArrowRight size={20} />
                </button>
              </Link>
              <button className="btn-secondary" onClick={() => setShowDemo(true)}>
                <PlayCircle size={20} /> Watch..
              </button>
            </div>
          </div>

          <div className="hero-right">
            <img
              src="/WhatsApp Image 2026-07-19 at 6.00.58 PM.jpeg"
              alt="HopeLink"
              className="hero-img"
            />
          </div>
        </div>
      </section>

      {/* Demo Popup with YOUR Video */}
      {showDemo && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: '20px'
        }}>
          <div style={{
            background: 'white', padding: '15px', borderRadius: '16px',
            width: '100%', maxWidth: '400px', position: 'relative'
          }}>
            <button
              onClick={() => setShowDemo(false)}
              style={{ position: 'absolute', top: '-40px', right: '0px', background: 'white', borderRadius: '50%', padding: '8px' }}
            >
              <X size={20} />
            </button>
            
            <div className="rounded-xl overflow-hidden bg-black" style={{ aspectRatio: '9/16' }}>
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/KOWBKxPN0yI?autoplay=1"
                title="HopeLink Demo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Hero;