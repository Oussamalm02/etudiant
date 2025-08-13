"use client";
import "./globals.css";
import React from "react";
import { FaEnvelope, FaMap, FaPhoneAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <section className="footer-section">
      <div className="footer-container">

        {/* Logo et description */}
        <div className="footer-column">
          <img
            src="https://ecoleiseem.com/wp-content/uploads/2023/06/348423038_800229541255980_8732474221351181126_n-removebg-preview-e1704208579373-120x53.png"
            alt="Logo"
            width="173"
            height="76"
          />
          <p>
            Ecole de la formation professionnelle autorisé par l’état sous le
            numéro: 03/02/03/1999 à ElJadida.
          </p>
        </div>

        {/* A propos */}
        <div className="footer-column">
          <h6>A Propos</h6>
          <ul>
            <li><a href="https://ecoleiseem.com/a-propos/">Qui Sommes Nous</a></li>
            <li><a href="https://www.youtube.com/watch?v=bYazEfRdCfs">Nos Histoires</a></li>
            <li><a href="https://ecoleiseem.com/photos-galerie/">Photos Galerie</a></li>
            <li><a href="#">Recrutement</a></li>
          </ul>
        </div>

        {/* Formations */}
        <div className="footer-column">
          <h6>Formations</h6>
          <ul>
            <li><a href="https://ecoleiseem.com/formation-diplomante/">Formation Diplômante</a></li>
            <li><a href="https://ecoleiseem.com/formation-certifiante/">Formation Certifiante</a></li>
            <li><a href="https://ecoleiseem.com/formations/">Formation Continue</a></li>
            <li><a href="https://ecoleiseem.com/formations/">Formation Entreprise</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h6>Contactez Nous</h6>
          <ul>
            <li>
              <a href="mailto:iseem13@gmail.com">
                <FaEnvelope style={{ marginRight: "5px" }} />
                iseem13@gmail.com
              </a>
            </li>
            <li>
              <FaMap style={{ marginRight: "5px" }} />
              5 et 6 Place Hanssali El Jadida
            </li>
            <li>
              <FaPhoneAlt style={{ marginRight: "5px" }} />
              +212 6 16 14 65 92
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}
