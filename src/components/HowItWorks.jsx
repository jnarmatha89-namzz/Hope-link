import {
  Camera,
  Brain,
  Building2,
  Ambulance,
  House,
} from "lucide-react";

const steps = [
  {
    icon: <Camera style={{ color: "#2563eb" }} />, // blue-600
    title: "Report",
    description: "Capture a photo, video, or voice recording and submit a report.",
  },
  {
    icon: <Brain style={{ color: "#9333ea" }} />, // purple-600
    title: "AI Analysis",
    description: "AI reviews the report and helps prioritize urgent cases.",
  },
  {
    icon: <Building2 style={{ color: "#16a34a" }} />, // green-600
    title: "NGO Verification",
    description: "The report is reviewed and verified by an NGO or authorized official.",
  },
  {
    icon: <Ambulance style={{ color: "#ef4444" }} />, // red-500
    title: "Rescue Team",
    description: "A rescue team is assigned to assist the person if needed.",
  },
  {
    icon: <House style={{ color: "#f97316" }} />, // orange-500
    title: "Safe Shelter",
    description: "The person receives care, shelter, and support through the appropriate organization.",
  },
];

const HowItWorks = () => {
  return (
    <section className="howitworks">
      <div className="container">

        {/* Heading */}
        <div className="howitworks-heading">
          <h2 className="howitworks-title">How HopeLink Works</h2>
          <p className="howitworks-subtitle">
            A simple and responsible process that helps citizens, NGOs, and
            authorities work together to support people in need.
          </p>
        </div>

        {/* Cards */}
        <div className="howitworks-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-icon">
                {step.icon}
              </div>

              <h3 className="step-title">{step.title}</h3>

              <p className="step-text">{step.description}</p>

              <div className="step-number">
                {index + 1}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;