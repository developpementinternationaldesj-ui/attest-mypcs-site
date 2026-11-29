"use client";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`main-header${scrolled ? " scroll" : ""}${menuOpen ? " nav-is-open" : ""}`}>
      <nav className="navbar">
        <div className="nav-item nav-item-card">
          <a href="#attester" className="btn-primary">Attester ma recharge</a>
        </div>

        <a className="navbar-brand" href="/">
          <svg xmlns="http://www.w3.org/2000/svg" width="98.08" height="21.29" viewBox="0 0 98.08 21.29">
            <g transform="translate(0 0)">
              <g>
                <path d="M48.719,229.031a3.105,3.105,0,0,1-3.1-3.1V210.845a3.1,3.1,0,0,1,3.1-3.1H73.853a3.107,3.107,0,0,1,3.1,3.1v5.85a3.106,3.106,0,0,1-3.1,3.1H50.858a1.427,1.427,0,1,1,0-2.854H73.853a.252.252,0,0,0,.251-.25v-5.85a.251.251,0,0,0-.251-.248H48.719a.252.252,0,0,0-.252.248v15.083a.252.252,0,0,0,.252.25,1.426,1.426,0,0,1,0,2.853Z" transform="translate(-45.616 -207.741)" fill="#de2314"/>
                <path d="M328.786,229.031H303.648a3.107,3.107,0,0,1-3.1-3.1V210.845a3.106,3.106,0,0,1,3.1-3.1h25.138a3.1,3.1,0,0,1,3.1,3.1,1.426,1.426,0,1,1-2.853,0,.25.25,0,0,0-.25-.248H303.648a.251.251,0,0,0-.248.248v15.083a.252.252,0,0,0,.248.25h25.138a.251.251,0,0,0,.25-.25,1.426,1.426,0,1,1,2.853,0,3.105,3.105,0,0,1-3.1,3.1Z" transform="translate(-267.179 -207.741)" fill="#de2314"/>
              </g>
              <g transform="translate(66.739)">
                <path d="M583.7,216.945H558.567a.25.25,0,0,1-.251-.25v-5.85a.249.249,0,0,1,.251-.248H583.7a.25.25,0,0,1,.25.248,1.427,1.427,0,1,0,2.854,0,3.109,3.109,0,0,0-3.1-3.1H558.567a3.107,3.107,0,0,0-3.1,3.1v5.85a3.106,3.106,0,0,0,3.1,3.1H583.7a.249.249,0,0,1,.25.247v5.882a.251.251,0,0,1-.25.25H558.567a.25.25,0,0,1-.251-.25,1.427,1.427,0,0,0-2.854,0,3.108,3.108,0,0,0,3.1,3.1H583.7a3.11,3.11,0,0,0,3.1-3.1v-5.882A3.109,3.109,0,0,0,583.7,216.945Z" transform="translate(-555.463 -207.741)" fill="#de2314"/>
              </g>
            </g>
          </svg>
        </a>

        <button
          type="button"
          className="navbar-toggler"
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="hamburger-inner inner-top"></span>
          <span className="hamburger-inner inner-middle"></span>
          <span className="hamburger-inner inner-bottom"></span>
        </button>

        <div className={`mainnav-collapse${menuOpen ? " is-active" : ""}`}>
          <ul className="navbar-nav">
            <li><a href="/" className="nav-link" onClick={() => setMenuOpen(false)}>Accueil</a></li>
            <li><a href="#faq" className="nav-link" onClick={() => setMenuOpen(false)}>Aide</a></li>
            <li><a href="https://www.recharge.fr/carte-pcs" className="nav-link" target="_blank" rel="noopener noreferrer">Acheter</a></li>
            <li><a href="#attester" className="nav-link" onClick={() => setMenuOpen(false)}>Attester ma recharge</a></li>
            <li><a href="#contact" className="nav-link" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
