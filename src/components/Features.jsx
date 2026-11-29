import {
  Camera,
  Video,
  Mic,
  MapPin,
  Brain,
  Bell,
} from "lucide-react";
import "./style.css"; // idha import pannu

const features = [
  {
    icon: <Camera style={{ color: "#2563eb" }} />, // blue-600
    title: "Photo Reporting",
    description: "Capture or upload photos to report a person who may need assistance.",
  },
  {
    icon: <Video style={{ color: "#ef4444" }} />, // red-500
    title: "Video Reporting",
    description: "Record or upload a short video to provide better information.",
  },
  {
    icon: <Mic style={{ color: "#16a34a" }} />, // green-600
    title: "Voice Recording",
    description: "Describe the situation using voice instead of typing.",
  },
  {
    icon: <MapPin style={{ color: "#f97316" }} />, // orange-500
    title: "Live Location",
    description: "Automatically capture GPS location for quick response.",
  },
  {
    icon: <Brain style={{ color: "#9333ea" }} />, // purple-600
    title: "AI Verification",
    description: "AI helps identify duplicate reports and prioritize urgent cases.",
  },
  {
    icon: <Bell style={{ color: "#db2777" }} />, // pink-600
    title: "Real-Time Updates",
    description: "Track the report status from submission to rescue.",
  },
];

const Features = () => {
  return (
    <section className="features-section">
      <div className="features-container">

        {/* Heading */}
        <div className="features-heading">
          <h2 className="features-title">Powerful Features</h2>
          <p className="features-subtitle">
            HopeLink combines modern technology with social impact to help
            citizens, NGOs, and government authorities work together.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3 className="feature-card-title">{feature.title}</h3>

              <p className="feature-card-text">{feature.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;