import "./Donation.css";
import { useNavigate } from "react-router-dom";

import {
  HeartHandshake,
  Shirt,
  UtensilsCrossed,
  BookOpen,
  ToyBrick,
  Sofa,
  Pill,
  Laptop,
  ArrowRight,
  Building2,
  Users,
  HandHeart
} from "lucide-react";

const DonationHome = () => {

  const navigate = useNavigate();

  const categories = [
    { name: "Clothes", icon: <Shirt size={40} /> },
    { name: "Food", icon: <UtensilsCrossed size={40} /> },
    { name: "Books", icon: <BookOpen size={40} /> },
    { name: "Toys", icon: <ToyBrick size={40} /> },
    { name: "Furniture", icon: <Sofa size={40} /> },
    { name: "Medicines", icon: <Pill size={40} /> },
    { name: "Electronics", icon: <Laptop size={40} /> },
    { name: "Others", icon: <HeartHandshake size={40} /> }
  ];

  return (

    <div className="donation-page">

      {/* ================= HERO ================= */}

      <section className="donation-hero">

        <div className="hero-left">

          <h1>
            Every Donation <span>Creates Hope ❤️</span>
          </h1>

          <p>
            Your unused items can become someone's greatest blessing.
            Donate clothes, food, books, medicines and more to
            nearby homes and NGOs.
          </p>

          <button
            className="donate-btn"
            onClick={() => navigate("/donation-form")}
          >
            Donate Now
            <ArrowRight />
          </button>

        </div>

        <div className="hero-right">

          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800"
            alt="Donation"
          />

        </div>

      </section>


      {/* ================= CATEGORIES ================= */}

      <section className="categories">

        <h2>Donation Categories</h2>

        <div className="category-grid">

          {categories.map((item, index) => (

            <div
              className="category-card"
              key={index}
            >

              {item.icon}

              <h3>{item.name}</h3>

            </div>

          ))}

        </div>

      </section>


      {/* ================= HOW IT WORKS ================= */}

      <section className="steps">

        <h2>How It Works</h2>

        <div className="step-grid">

          <div className="step">

            <span>1</span>

            <h3>Select Category</h3>

            <p>
              Select what you want to donate.
            </p>

          </div>


          <div className="step">

            <span>2</span>

            <h3>Fill Details</h3>

            <p>
              Provide donation information.
            </p>

          </div>


          <div className="step">

            <span>3</span>

            <h3>Choose Organization</h3>

            <p>
              System suggests nearby organizations.
            </p>

          </div>


          <div className="step">

            <span>4</span>

            <h3>Donation Completed</h3>

            <p>
              Organization receives your donation.
            </p>

          </div>

        </div>

      </section>


      {/* ================= IMPACT ================= */}

      <section className="impact">

        <h2>Your Impact</h2>

        <div className="impact-grid">

          <div className="impact-card">

            <Building2 size={40} />

            <h3>25+</h3>

            <p>Organizations</p>

          </div>


          <div className="impact-card">

            <Users size={40} />

            <h3>300+</h3>

            <p>Families Helped</p>

          </div>


          <div className="impact-card">

            <HandHeart size={40} />

            <h3>1200+</h3>

            <p>Items Donated</p>

          </div>

        </div>

      </section>

    </div>

  );

};

export default DonationHome;