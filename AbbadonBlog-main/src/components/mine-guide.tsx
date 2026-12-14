export const MinecraftGuide = () => {
    return (
        <section className="play" id="como-jugar">
            <div className="shell play-grid">
                <div className="play-intro" data-reveal>
                    <h2>Antes de descargar</h2>
                    <p>
                        Los mods no incluyen el juego. Necesitas una copia legal de Doom de
                        1993 y un source port moderno para cargarlos.
                    </p>
                    <a
                        className="link-arrow"
                        href="https://zdoom.org/downloads"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Descargar GZDoom
                        <span aria-hidden="true">→</span>
                    </a>
                </div>

                <li>
                    <div>
                        <h3>Consigue tu DOOM.WAD</h3>
                        <p>
                            El archivo del juego original "Ultimate Doom" o "Doom II". Cualquier mod de este
                            catálogo lo necesita para arrancar.
                        </p>
                    </div>
                </li>
                <li>
                    <div>
                        <h3>Instala un source port</h3>
                        <p>
                            UZDoom es la opción más cómoda. Para equipos modestos o
                            multijugador,GZDoom y Zandronum también funcionan.
                        </p>
                    </div>
                </li>
                <li>
                    <div>
                        <h3>Carga el archivo del mod</h3>
                        <p>
                            Arrastra el PK3 o WAD sobre el ejecutable o usa ZDL para
                            ordenar varios mods antes de iniciar la partida.
                        </p>
                    </div>
                </li>
            </div>
        </section >
    )
}