import { ArrowRight } from "lucide-react";
import "./style.css"; // idha import pannu

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-container">

        <h2 className="cta-title">
          Together, We Can Make a Difference
        </h2>

        <p className="cta-text">
          Every report can help someone find safety, shelter, and hope.
          Join us in building a caring community.
        </p>

        <button className="cta-btn">
          🚨 Report a Person
          <ArrowRight size={20} />
        </button>

      </div>
    </section>
  );
};

export default CTA;