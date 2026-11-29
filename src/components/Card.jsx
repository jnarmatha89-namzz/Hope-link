import "./Card.css";
import { useNavigate } from "react-router-dom";
import {
  User,
  HandHeart,
  Building2,
  Gift,
  ArrowRight
} from "lucide-react";

const Card = () => {

  const navigate = useNavigate();

  return (

    <section>

      <div className="portal-heading">
        <h2>Choose Your Portal</h2>
        <p>Select your role or service to continue.</p>
      </div>

      <div className="portal-container">

        {/* Citizen */}

        <div
          className="portal-card citizen-card"
          onClick={() => navigate("/login")}
        >
          <div className="portal-icon citizen">
            <User size={40} />
          </div>

          <h3>Citizen Portal</h3>

          <p>
            Report homeless people or anyone in need of immediate assistance.
          </p>

          <div className="portal-footer">
            <span>Continue</span>
            <ArrowRight size={20} />
          </div>
        </div>

        {/* Volunteer */}

        <div
          className="portal-card volunteer-card"
          onClick={() => navigate("/volunteer-login")}
        >
          <div className="portal-icon volunteer">
            <HandHeart size={40} />
          </div>

          <h3>Volunteer Portal</h3>

          <p>
            Help people nearby by accepting and responding to reports.
          </p>

          <div className="portal-footer">
            <span>Continue</span>
            <ArrowRight size={20} />
          </div>
        </div>

        {/* Organization */}

        <div
          className="portal-card organization-card"
          onClick={() => navigate("/organization-login")}
        >
          <div className="portal-icon organization">
            <Building2 size={40} />
          </div>

          <h3>Support Organization</h3>

          <p>
            Government Homes, NGOs and Shelter Homes can manage cases here.
          </p>

          <div className="portal-footer">
            <span>Continue</span>
            <ArrowRight size={20} />
          </div>
        </div>

        {/* Donation */}

        <div
          className="portal-card donation-card"
          onClick={() => navigate("/donation")}
        >
          <div className="portal-icon donation">
            <Gift size={40} />
          </div>

          <h3>Donation Portal</h3>

          <p>
            Donate clothes, food, books, medicines and other essentials to people in need.
          </p>

          <div className="portal-footer">
            <span>Donate Now</span>
            <ArrowRight size={20} />
          </div>
        </div>

      </div>

    </section>

  );
};

export default Card;