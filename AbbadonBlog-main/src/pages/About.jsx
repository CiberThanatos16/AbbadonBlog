import { Link } from "react-router-dom";

//============= SOBRE MI ==============//

export const About = () => {
  return (
    <main className="about-page">
      <div className="shell">
        <div className="about-grid">
          <div className="about-photo" data-reveal>
            <img src="/images/perfil.jpeg" alt="Retrato del modder de AbaddonDev" />
          </div>
          <div className="about-copy" data-reveal style={{ "--delay": "100ms" }}>
            <h1>Sobre mí</h1>
            <p className="about-lead">
              Soy desarrollador y me gusta crear cosas para mis videosjuegos favoritos. AbaddonDev es donde
              guardo y publico todo lo que creo para juegos como Doom, Minecraft, proyectos propios y de más.
            </p>
            <p>
              Me especializo en creación e integración de
              personajes personalizados, diseño de niveles, enemigos, armas, herramientas, mecánicas
              nuevas, etc. También trabajo en proyectos propios y recursos originales.
            </p>
            <p>
              Cada proyecto está hecho combinando programación, diseño gráfico y sonido
              para ofrecer experiencias nuevas dentro de motores clásicos. Este
              espacio está en constante evolución: aquí irán apareciendo las
              actualizaciones y los nuevos lanzamientos que yo desarrolle.
            </p>
            <div className="about-actions">
              <Link className="btn btn-primary" to="/#home">
                Ver el catálogo
              </Link>
              <Link className="link-arrow" to="/networks">
                Dónde encontrarme
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};