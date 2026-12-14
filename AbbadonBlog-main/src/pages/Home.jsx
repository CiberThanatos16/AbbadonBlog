import React, { useMemo, useState, useEffect } from "react";
import client from "../api/client";
import { Link } from "react-router-dom";
import { ModCover } from "../components/ModCover";

export const FILES_URL = import.meta.env.VITE_FILES_URL;

const normalizeMod = (m) => ({
  ...m,
  title: m.name,
  summary: m.resume,
  category: m.tipe,
  cover: m.img ? `${FILES_URL}/${m.img}` : null,
  downloadUrl: m.file ? `${FILES_URL}/${m.file}` : "",
});

export const Home = () => {
  const [mods, setMods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [order, setOrder] = useState("recientes");

  useEffect(() => {
    client
      .get("/blog")
      .then((res) => setMods(res.data.map(normalizeMod)))
      .catch((err) => setError(err.response?.data?.error || err.message))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => ["Todos", ...new Set(mods.map((m) => m.category).filter(Boolean))],
    [mods]
  );

  const visibleMods = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = mods.filter((m) => {
      const matchCategory = category === "Todos" || m.category === category;
      const matchQuery =
        !q ||
        [m.title, m.engine, m.tag, m.category].some((v) =>
          String(v ?? "").toLowerCase().includes(q)
        );
      return matchCategory && matchQuery;
    });

    if (order === "recientes") list = [...list].sort((a, b) => b.id - a.id);
    if (order === "antiguos") list = [...list].sort((a, b) => a.id - b.id);
    if (order === "alfabetico")
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [mods, query, category, order]);

  // El destacado es el último mod publicado
  const featured = useMemo(
    () => (mods.length ? [...mods].sort((a, b) => b.id - a.id)[0] : null),
    [mods]
  );

  const resetFilters = () => {
    setQuery("");
    setCategory("Todos");
  };

  return (
    <main>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy" data-reveal>
            <h1>
              Bienvenido a AbaddonDev
              <br />
            </h1>
            <p className="hero-lead">
              AbaddonDev es el archivo donde publico cada mod que hago para Doom, Minecraft y otros juegos. Encontrarás:
              mapas, armas, personajes y sonidos. Todo descargable y listo para
              cargar en tu source port y/o juego.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#catalogo">
                Explorar el catálogo
              </a>
              <a className="link-arrow" href="#como-jugar">
                Cómo instalar un mod
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="hero-stats">
              <p>
                <strong>{mods.length}</strong> mods disponibles
              </p>
              <p>
                <strong>PK3 · WAD</strong> formatos
              </p>
              <p>
                <strong>GZDoom</strong> motor recomendado
              </p>
            </div>
          </div>

          {featured && (
            <aside className="featured" data-reveal style={{ "--delay": "120ms" }}>
              <div className="featured-top">
                <span>Destacado</span>
                <span>v{featured.version}</span>
              </div>
              <Link to={`/mod/${featured.id}`} className="featured-cover">
                <ModCover mod={featured} eager />
              </Link>
              <div className="featured-body">
                <h2>
                  <Link to={`/mod/${featured.id}`}>{featured.title}</Link>
                </h2>
                <p>{featured.summary}</p>
                <div className="featured-actions">
                  <a className="btn btn-primary" href={featured.downloadUrl} download>
                    Descargar gratis
                  </a>
                  <Link className="link-arrow" to={`/mod/${featured.id}`}>
                    Ver ficha
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </aside>
          )}
        </div>
      </section>

      <section className="catalog" id="catalogo">
        <div className="shell">
          <div className="section-head" data-reveal>
            <h2>Catálogo de mods</h2>
            <p>
              Todo lo que he publicado para el Doom original. Filtra por tipo de
              mod o busca por nombre, motor o etiqueta.
            </p>
          </div>

          <div className="controls" data-reveal>
            <div className="search-field">
              <label htmlFor="buscar-mod">Buscar</label>
              <input
                id="buscar-mod"
                type="search"
                placeholder="mapas, minecrfaft, doom, armas..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="filter-group" role="group" aria-label="Filtrar por categoría">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`chip ${category === item ? "is-active" : ""}`}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="order-field">
              <label htmlFor="ordenar">Ordenar por</label>
              <select
                id="ordenar"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
              >
                <option value="recientes">Más recientes</option>
                <option value="antiguos">Más antiguos</option>
                <option value="alfabetico">Nombre, A–Z</option>
              </select>
            </div>
          </div>

          <div className="results-bar">
            <p aria-live="polite">
              {loading
                ? "Cargando mods…"
                : `${visibleMods.length} de ${mods.length} mods`}
            </p>
            <p className="results-hint">Todos los archivos son gratuitos</p>
          </div>

          {error ? (
            <div className="empty-state">
              <h3>No se pudieron cargar los mods</h3>
              <p>{error}</p>
            </div>
          ) : visibleMods.length > 0 ? (
            <div className="mod-grid">
              {visibleMods.map((mod, index) => (
                <article
                  className="mod-card"
                  key={mod.id}
                  data-reveal
                  style={{ "--delay": `${Math.min(index, 5) * 70}ms` }}
                >
                  <Link
                    to={`/mod/${mod.id}`}
                    className="mod-card-cover"
                    aria-label={`Ver la ficha de ${mod.title}`}
                  >
                    <ModCover mod={mod} />
                  </Link>

                  <div className="mod-card-body">
                    <h3>
                      <Link to={`/mod/${mod.id}`}>{mod.title}</Link>
                    </h3>
                    <div className="mod-card-meta">
                      <span>{mod.category}</span>
                      <span>v{mod.version}</span>
                    </div>
                    <p className="mod-card-summary">{mod.summary}</p>
                    <div className="mod-card-foot">
                      <span className="mod-file">
                        {mod.format} · {mod.size}
                      </span>
                      <a className="btn btn-download" href={mod.downloadUrl} download>
                        Descargar
                        <span aria-hidden="true">↓</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            !loading && (
              <div className="empty-state">
                <h3>Ningún mod coincide con esa búsqueda</h3>
                <p>
                  Prueba con otra palabra o vuelve al catálogo completo. Todavía
                  puedes descargar cualquiera de los {mods.length} mods disponibles.
                </p>
                <button type="button" className="btn btn-primary" onClick={resetFilters}>
                  Limpiar filtros
                </button>
              </div>
            )
          )}
        </div>
      </section>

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

          <ol className="steps" data-reveal style={{ "--delay": "100ms" }}>
            <li>
              <div>
                <h3>Consigue tu DOOM.WAD</h3>
                <p>
                  El archivo del juego original de 1993. Cualquier mod de este
                  catálogo lo necesita para arrancar.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>Instala un source port</h3>
                <p>
                  GZDoom es la opción más cómoda. Para equipos modestos o
                  multijugador, Zandronum también funciona.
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
          </ol>
        </div>
      </section>
    </main>
  );
};