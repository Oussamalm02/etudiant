import React from "react";
import "./globals.css";
export default function Header() {
  return (
    <header className="site-header">
      <nav className="nav-menu">
        <ul>
          <li><a href="https://ecoleiseem.com/">Accueil</a></li>
          <li><a href="https://ecoleiseem.com/a-propos/">A propos</a></li>
          <li><a href="https://ecoleiseem.com/articles/">Blog</a></li>
          <li><a href="https://ecoleiseem.com/formations/">Formations</a></li>
          <li><a href="https://ecoleiseem.com/admission/">Inscription</a></li>
          <li><a href="https://ecoleiseem.com/contact/">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
