import { HeartHandshake, Mail, Phone, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import "./style.css"; // idha import pannu

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo */}
        <div className="footer-col">
          <div className="footer-logo">
            <HeartHandshake />
            <h2>Hope<span>Link</span></h2>
          </div>
          <p>
            AI-powered platform connecting citizens, NGOs, and authorities
            to help vulnerable people reach safety and support.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li>Home</li>
            <li>Features</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h3 className="footer-title">Contact</h3>
          <div className="footer-contact">
            <div className="footer-contact-item"><Mail /><span>support@hopelink.com</span></div>
            <div className="footer-contact-item"><Phone /><span>+91 98765 43210</span></div>
            <div className="footer-contact-item"><MapPin /><span>Tamil Nadu, India</span></div>
          </div>
        </div>

        {/* Social */}
        <div className="footer-col">
          <h3 className="footer-title">Follow Us</h3>
          <div className="footer-social">
            <FaInstagram />
            <FaLinkedin />
            <FaFacebook />
          </div>
        </div>

      </div>

      <hr className="footer-divider" />

      <p className="footer-bottom">
        © 2026 HopeLink. All Rights Reserved. Built with ❤️ for Social Impact.
      </p>
    </footer>
  );
};

export default Footer;