import { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import images from "../data/images";
import ArrowBtn from "./ArrowBtn";
import "./Header.css";

// Ek hi Header dono pages par: links aur button props se aate hain
function Header({ links, btnText, btnHref, btnTo, className = "" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const close = () => setMenuOpen(false);

  return (
    <header className={`header ${className}`}>
      <div className="header-inner">
        <Link to="/" className="logo">
          <img src={images.logo} alt="Bexon" />
        </Link>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <div className="nav-top">
            <img src={images.logo} alt="Bexon" />
            <button className="close-btn" onClick={close} aria-label="Close menu">
              <HiX />
            </button>
          </div>

          {links.map((link) =>
            link.to ? (
              <Link key={link.name} to={link.to} onClick={close}>
                {link.name}
              </Link>
            ) : (
              <a key={link.name} href={link.href} onClick={close}>
                {link.name}
              </a>
            )
          )}
        </nav>

        <div className="header-right">
          <div className="header-btn">
            <ArrowBtn href={btnHref} to={btnTo} variant="btn-white">
              {btnText}
            </ArrowBtn>
          </div>
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <HiMenuAlt3 />
          </button>
        </div>
      </div>

      {menuOpen && <div className="overlay" onClick={close}></div>}
    </header>
  );
}

export default Header;
