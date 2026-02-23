import {useState} from "react";
import {Link, NavLink} from "react-router-dom";
import "./navbar.css";

export default function Navbar(){
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return(
    <nav className="nav">
      <div className="nav-brand-wrap">
        <Link to="/" className="nav-brand" onClick={closeMenu}>Dr. Prabha R</Link>
        <button className="menu-btn" onClick={() => setIsOpen((prev) => !prev)}>{isOpen ? "✕" : "☰"}</button>
      </div>

      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <NavLink to="/" onClick={closeMenu} className={({isActive}) => `nav-tab ${isActive ? "active" : ""}`}>Home</NavLink>
        <NavLink to="/about" onClick={closeMenu} className={({isActive}) => `nav-tab ${isActive ? "active" : ""}`}>About</NavLink>
        <NavLink to="/research" onClick={closeMenu} className={({isActive}) => `nav-tab ${isActive ? "active" : ""}`}>Research</NavLink>
        <NavLink to="/patents" onClick={closeMenu} className={({isActive}) => `nav-tab ${isActive ? "active" : ""}`}>Patents & Conferences</NavLink>
        <NavLink to="/others" onClick={closeMenu} className={({isActive}) => `nav-tab ${isActive ? "active" : ""}`}>Honors & Awards</NavLink>
        <NavLink to="/contact" onClick={closeMenu} className={({isActive}) => `nav-tab ${isActive ? "active" : ""}`}>Contact</NavLink>
      </div>
    </nav>
  );
}
