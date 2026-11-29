import { Link } from "react-router-dom";
import { Menu, X, HeartHandshake } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // Smooth scroll function
  const handleScroll = (e, id) => {
    e.preventDefault();
    closeMenu();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      // vera page la iruntha home ku poyi scroll pannum
      window.location.href = `/#${id}`;
    }
  };

  return (
    <header className="navbar">
      <nav className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <HeartHandshake />
          <h1>Hope<span>Link</span></h1>
        </Link>

        <ul className="navbar-menu">
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><a href="#features" onClick={(e) => handleScroll(e, "features")}>Features</a></li>
          <li><a href="#how-it-works" onClick={(e) => handleScroll(e, "how-it-works")}>How It Works</a></li>
          <li><a href="#about" onClick={(e) => handleScroll(e, "about")}>About</a></li>
          <li><a href="#contact" onClick={(e) => handleScroll(e, "contact")}>Contact</a></li>
        </ul>

        <div className="navbar-buttons">
          <Link to="/login"><button className="btn-outline">Login</button></Link>
          <Link to="/register"><button className="btn-solid">Register</button></Link>
        </div>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28}/> : <Menu size={28}/>}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <ul>
            <li><Link to="/" onClick={closeMenu}>Home</Link></li>
            <li><a href="#features" onClick={(e) => handleScroll(e, "features")}>Features</a></li>
            <li><a href="#how-it-works" onClick={(e) => handleScroll(e, "how-it-works")}>How It Works</a></li>
            <li><a href="#about" onClick={(e) => handleScroll(e, "about")}>About</a></li>
            <li><a href="#contact" onClick={(e) => handleScroll(e, "contact")}>Contact</a></li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;