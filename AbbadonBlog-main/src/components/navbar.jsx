import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

//===== BARRA DE NAVEGACION =====//

export const Navbar = () => {
  const [isMenuActive, setIsMenuActive] = useState(false);

  const closeMenu = () => setIsMenuActive(false);

  return (
    <header className="site-header">
      <nav className="shell nav-inner" aria-label="Navegación principal">
        <Link to="/" className="brand" onClick={closeMenu}>
          <img src="/Abbadon.png" alt="" width="40" height="40" />
          <span>AbaddonDev</span>
        </Link>

        <button
          type="button"
          className={`menu-toggle ${isMenuActive ? "is-active" : ""}`}
          aria-expanded={isMenuActive}
          aria-controls="menu-principal"
          aria-label={isMenuActive ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setIsMenuActive((open) => !open)}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        <ul
          id="menu-principal"
          className={`nav-links ${isMenuActive ? "is-active" : ""}`}
        >
          <li>
            <NavLink to="/" end onClick={closeMenu}>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={closeMenu}>
              Sobre mí
            </NavLink>
          </li>
          <li>
            <NavLink to="/networks" onClick={closeMenu}>
              Redes
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};
