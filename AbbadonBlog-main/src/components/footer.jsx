import { Link } from "react-router-dom";

//============ PIE ============//

export const SiteFooter = () => {
    return (
        <footer className="site-footer">
            <div className="shell">
                <p className="footer-mark">ABADDONDEV</p>
                <div className="footer-row">
                    <p>
                        Sitio personal de mods Hecho por un modder, para
                        otros modders.
                    </p>
                    <nav aria-label="Enlaces del pie">
                        <Link to="/">Inicio</Link>
                        <Link to="/about">Sobre mí</Link>
                        <Link to="/networks">Redes</Link>
                    </nav>
                </div>
                <p className="footer-note">
                    Estos mods son trabajos de fan no
                    oficiales y no están afiliados a id Software ni a Bethesda ni a mojang ni a microsoft.
                </p>
            </div>
        </footer>
    );
};