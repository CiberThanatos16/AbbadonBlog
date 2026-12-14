import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ModCover } from "../components/ModCover";
import client from "../api/client";

const FILES_URL = "http://localhost:3000/uploads";

const splitLines = (text) =>
  String(text ?? "").split("\n").map((l) => l.trim()).filter(Boolean);

const normalizeMod = (m) => ({
  ...m,
  title: m.name,
  summary: m.resume,
  category: m.tipe,
  cover: m.img ? `${FILES_URL}/${m.img}` : null,
  downloadUrl: m.file ? `${FILES_URL}/${m.file}` : "",
  tags: String(m.tag ?? "").split(",").map((t) => t.trim()).filter(Boolean),
  paragraphs: splitLines(m.description),
  reqs: splitLines(m.requirements),
});

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("es-MX", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    : "";

const getYouTubeId = (url) => {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1) || null;
    if (u.pathname.startsWith("/shorts/")) return u.pathname.split("/")[2] || null;
    if (u.pathname.startsWith("/embed/")) return u.pathname.split("/")[2] || null;
    return u.searchParams.get("v");
  } catch {
    return null;
  }
};

export const ModDetail = () => {
  const { id } = useParams();
  const [mod, setMod] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    window.scrollTo(0, 0);

    Promise.all([client.get(`/blog/${id}`), client.get("/blog")])
      .then(([one, all]) => {
        if (cancelled) return;
        const current = normalizeMod(one.data);
        setMod(current);
        setRelated(
          all.data
            .map(normalizeMod)
            .filter((m) => m.id !== current.id && m.category === current.category)
            .slice(0, 3)
        );
      })
      .catch((err) => {
        if (cancelled) return;
        setMod(null);
        setError(
          err.response?.status === 404
            ? "Este mod no existe."
            : err.response?.data?.error || err.message
        );
      })
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="detail">
        <div className="shell"><p>Cargando mod…</p></div>
      </main>
    );
  }

  if (error || !mod) {
    return (
      <main className="detail">
        <div className="shell">
          <div className="empty-state">
            <h3>{error || "No se pudo cargar el mod."}</h3>
            <Link className="btn btn-primary" to="/">Volver al catálogo</Link>
          </div>
        </div>
      </main>
    );
  }

  const videoId = getYouTubeId(mod.link_video);

  return (
    <main className="detail">
      <div className="shell">
        <header className="detail-head">
          <div className="detail-cover" data-reveal>
            {videoId ? (
              <div className="detail-video">
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?loop=1&playlist=${videoId}`}
                  title={`Vídeo de ${mod.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
                <p className="detail-video-note">
                  <span>Vídeo en bucle</span>
                  <a href={mod.link_video} target="_blank" rel="noreferrer">
                    Ver en YouTube <span aria-hidden="true">↗</span>
                  </a>
                </p>
              </div>
            ) : (
              <ModCover mod={mod} eager />
            )}
          </div>

          <div className="detail-info" data-reveal style={{ "--delay": "100ms" }}>
            <h1>{mod.title}</h1>
            <p className="detail-summary">{mod.summary}</p>
            <div className="detail-meta">
              <span>{mod.category}</span>
              <span>{formatDate(mod.created_at)}</span>
            </div>
            {mod.tags.length > 0 && (
              <ul className="tag-list" aria-label="Etiquetas">
                {mod.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}

            <div className="download-panel">
              <div className="download-file">
                <span className="download-file-name">{mod.file}</span>
                <span className="download-file-meta">
                  {mod.format} · v{mod.version} · {mod.size}
                </span>
              </div>
              <a className="btn btn-primary btn-block" href={mod.downloadUrl} download>
                Descargar ahora
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </header>

        <div className="detail-body">
          <article className="detail-about" data-reveal>
            <h2>Sobre este mod</h2>
            {mod.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <h3>Cómo cargarlo</h3>
            <p>
              Descarga el archivo, colócalo en la carpeta de tu source port y
              cárgalo junto a tu DOOM.WAD. Si usas ZDL, añade el archivo a la
              lista y arrástralo por encima del IWAD para que se cargue después.
            </p>
          </article>

          <aside className="detail-side" data-reveal style={{ "--delay": "120ms" }}>
            <h2>Ficha y requisitos</h2>
            <dl className="spec-list">
              <div><dt>Versión</dt><dd>{mod.version}</dd></div>
              <div><dt>Lanzamiento</dt><dd>{formatDate(mod.created_at)}</dd></div>
              <div><dt>Formato</dt><dd>{mod.format}</dd></div>
              <div><dt>Tamaño</dt><dd>{mod.size}</dd></div>
              <div><dt>Motor</dt><dd>{mod.engine}</dd></div>
            </dl>

            {mod.reqs.length > 0 && (
              <ul className="req-list" aria-label="Requisitos">
                {mod.reqs.map((requirement, i) => (
                  <li key={i}>{requirement}</li>
                ))}
              </ul>
            )}

            <p className="side-note">
              ¿No tienes motor? Descarga{" "}
              <a href="https://zdoom.org/downloads" target="_blank" rel="noreferrer">GZDoom</a>{" "}
              o{" "}
              <a href="https://zandronum.com/download" target="_blank" rel="noreferrer">Zandronum</a>.
            </p>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="related" aria-labelledby="related-title">
            <div className="section-head">
              <h2 id="related-title">También te puede gustar</h2>
              <p>Otros mods del archivo que encajan con este.</p>
            </div>
            <div className="related-grid">
              {related.map((item) => (
                <article className="related-card" key={item.id} data-reveal>
                  <Link to={`/mod/${item.id}`} className="related-cover">
                    <ModCover mod={item} />
                  </Link>
                  <div>
                    <h3><Link to={`/mod/${item.id}`}>{item.title}</Link></h3>
                    <span className="related-category">{item.category}</span>
                    <p>{item.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};