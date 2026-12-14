import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client";
import "./panel.css";

const FILES_URL = "http://localhost:3000/uploads";
const CATEGORIES = ["Mapas", "Armas", "Monstruos", "Personajes", "Sonidos"];

const EMPTY_FORM = {
  link_video: "",
  name: "",
  tipe: CATEGORIES[0],
  tag: "",
  version: "",
  format: "PK3",
  engine: "",
  resume: "",
  description: "",
  requirements: "",
};

const formatSize = (bytes) =>
  bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.round(bytes / 1024)} KB`;

export const AdminPanel = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [file, setFile] = useState(null);
  const [img, setImg] = useState(null);
  const [formKey, setFormKey] = useState(0); // para limpiar los inputs de archivo
  const [editingId, setEditingId] = useState(null);

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const setField = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const fetchData = async () => {
    try {
      const res = await client.get("/blog");
      setItems(res.data);
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.error || err.message });
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchData();
  }, []);

  const visibleMods = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter(
      (m) =>
        !q ||
        String(m.name ?? "").toLowerCase().includes(q) ||
        String(m.file ?? "").toLowerCase().includes(q)
    );
  }, [items, search]);

  //para subir los datos del formulario al backend y que se guarden en la base de datos
  //también editar. El archivo solo es obligatorio al crear
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (!editingId && !file) return;

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (file) {
      formData.append("size", formatSize(file.size));
      formData.append("file", file);
    }
    if (img) formData.append("img", img);

    try {
      setSaving(true);
      setMessage({ type: "", text: "" });
      if (editingId) {
        await client.put(`/blog/${editingId}`, formData);
      } else {
        await client.post("/blog", formData);
      }
      setMessage({ type: "ok", text: editingId ? "Mod actualizado." : "Mod guardado correctamente." });
      cancelEdit(); // también deja el formulario limpio
      fetchData();
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.error || err.message });
    } finally {
      setSaving(false);
    }
  };

  // para editar un mod existente: rellena el formulario con sus datos y limpia los inputs de archivo
  const startEdit = (mod) => {
    setEditingId(mod.id);
    setForm({
      link_video: mod.link_video ?? "",
      name: mod.name ?? "",
      tipe: mod.tipe ?? CATEGORIES[0],
      tag: mod.tag ?? "",
      version: mod.version ?? "",
      format: mod.format ?? "PK3",
      engine: mod.engine ?? "",
      resume: mod.resume ?? "",
      description: mod.description ?? "",
      requirements: mod.requirements ?? "",
    });
    setFile(null);
    setImg(null);
    setFormKey((k) => k + 1); // limpia los inputs de archivo
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // para cancelar la edición de un mod existente: limpia el formulario y los inputs de archivo
  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFile(null);
    setImg(null);
    setFormKey((k) => k + 1);
  };

  // para borrar un mod existente: pide confirmación y llama al backend
  const handleDelete = async (mod) => {
    if (!window.confirm(`¿Eliminar "${mod.name}"? Esto borra también sus archivos.`)) return;
    try {
      await client.delete(`/blog/${mod.id}`);
      if (editingId === mod.id) cancelEdit();
      setMessage({ type: "ok", text: "Mod eliminado." });
      fetchData();
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.error || err.message });
    }
  };

  //cerrar sesión: borra el token y redirige al login
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <main className="admin-screen">
      <div className="admin-wrap">
        <header className="admin-heading">
          <div className="admin-heading-copy">
            <p className="admin-context">AbaddonBlog / Biblioteca</p>
            <h1>Mods</h1>
            <p>Administra los archivos y las fichas del catálogo.</p>
          </div>
          <Link className="admin-back-link" to="/">
            Volver al catálogo <span aria-hidden="true">↗</span>
          </Link>
          <button type="button" onClick={logout}>Cerrar sesión</button>
        </header>

        <div className="admin-overview" aria-label="Resumen de la biblioteca">
          <p><span>Mods del catálogo</span><strong>{items.length}</strong></p>
          <p><span>Formatos aceptados</span><strong>zip · rar · pk3 · jar · mcaddon</strong></p>
        </div>

        <div className="admin-workspace">
          <aside className="admin-library" aria-labelledby="admin-library-title">
            <div className="admin-library-heading">
              <div>
                <h2 id="admin-library-title">Biblioteca</h2>
                <span>{loading ? "Cargando…" : `${items.length} mods`}</span>
              </div>
            </div>

            <label className="admin-search">
              <span className="sr-only">Buscar mods</span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar por nombre o archivo"
              />
            </label>

            <div className="admin-mod-list">
              {visibleMods.map((mod) => (
                <article className="admin-mod-row" key={mod.id}>
                  <div className="admin-mod-row-copy">
                    <strong>{mod.name}</strong>
                    <span>
                      <a href={mod.file ? `${FILES_URL}/${mod.file}` : undefined} download>
                        {mod.file || "Sin archivo"}
                      </a>
                      {" · "}{mod.format || "—"}
                    </span>
                  </div>

                  <div className="admin-mod-row-actions">
                    <button type="button" className="admin-edit-button" onClick={() => startEdit(mod)}>Editar</button>
                    <button type="button" className="admin-cancel-button" onClick={() => handleDelete(mod)}>Eliminar</button>
                  </div>
                </article>
              ))}
              {!loading && visibleMods.length === 0 ? (
                <p className="admin-empty">No hay mods que coincidan.</p>
              ) : null}
            </div>
          </aside>

          <section className="admin-editor" aria-labelledby="admin-editor-title">
            <div className="admin-editor-heading">
              <div>
                <h2 id="admin-editor-title">{editingId ? "Editar mod" : "Añadir un mod"}</h2>
                <p>Sube los archivos y completa los campos para guardarlo en la base de datos.</p>
              </div>
            </div>

            <form className="admin-form" onSubmit={handleSubmit} key={formKey}>

              {/*=======input archivo del mod======*/}
              <div className="admin-field admin-field-wide">
                <label htmlFor="mod-file">Archivo del mod</label>
                <input
                  id="mod-file"
                  type="file"
                  accept=".zip,.pk3,.wad"
                  onChange={(e) => setFile(e.target.files[0] ?? null)}
                  required={!editingId} />
                {editingId && <span className="admin-help">Déjalo vacío para conservar el archivo actual.</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="mod-art">Portada</label>
                <input
                  id="mod-art"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={(e) => setImg(e.target.files[0] ?? null)}
                />
              </div>

              <div className="admin-form-grid">
                <div className="admin-field">
                  <label htmlFor="mod-video">Vídeo de YouTube (opcional)</label>
                  <input
                    id="mod-video"
                    type="url"
                    value={form.link_video}
                    onChange={setField("link_video")}
                    placeholder="https://www.youtube.com/watch?v=..."
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="mod-title">Nombre</label>
                  <input
                    id="mod-title"
                    value={form.name}
                    onChange={setField("name")}
                    maxLength={90}
                    required
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="mod-category">Categoría</label>
                  <select
                    id="mod-category"
                    value={form.tipe}
                    onChange={setField("tipe")}
                    required
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="admin-field">
                  <label htmlFor="mod-tags">Etiquetas</label>
                  <input
                    id="mod-tags"
                    value={form.tag}
                    onChange={setField("tag")}
                    placeholder="monster, doom, gzdoom, bedrock, java, minecraft..."
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="mod-version">Versión</label>
                  <input
                    id="mod-version"
                    value={form.version}
                    onChange={setField("version")}
                    maxLength={24}
                    required
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="mod-format">Formato del mod</label>
                  <select
                    id="mod-format"
                    value={form.format}
                    onChange={setField("format")}
                    required
                  >
                    <option value="pk3">pk3</option>
                    <option value="wad">wad</option>
                    <option value="jar">jar</option>
                    <option value="mrpack">mrpack</option>
                    <option value="mcaddon">mcaddon</option>
                    <option value="mcworld">mcworld</option>
                    <option value="mcproject">mcproject</option>
                    <option value="zip">zip</option>
                    <option value="rar">rar</option>
                  </select>
                </div>

                <div className="admin-field">
                  <label htmlFor="mod-engine">Motor compatible</label>
                  <input
                    id="mod-engine"
                    value={form.engine}
                    onChange={setField("engine")}
                    maxLength={100}
                    required
                  />
                </div>
              </div>

              <div className="admin-field admin-field-wide">
                <label htmlFor="mod-summary">Resumen del catálogo</label>
                <textarea
                  id="mod-summary"
                  rows="3"
                  value={form.resume}
                  onChange={setField("resume")}
                  required
                />
              </div>

              <div className="admin-form-grid admin-form-grid-text">
                <div className="admin-field">
                  <label htmlFor="mod-description">Descripción</label>
                  <textarea
                    id="mod-description"
                    rows="5"
                    value={form.description}
                    onChange={setField("description")}
                  />
                  <span className="admin-help">Un párrafo por línea.</span>
                </div>
                <div className="admin-field">
                  <label htmlFor="mod-requirements">Requisitos</label>
                  <textarea
                    id="mod-requirements"
                    rows="5"
                    value={form.requirements}
                    onChange={setField("requirements")}
                  />
                  <span className="admin-help">Un requisito por línea.</span>
                </div>
              </div>

              {message.text && (
                <p role="status" className={`admin-message admin-message-${message.type}`}>
                  {message.text}
                </p>
              )}

              <div className="admin-form-actions">
                {editingId && (
                  <button type="button" className="admin-cancel-button" onClick={cancelEdit}>Cancelar</button>
                )}
                <button className="admin-save-button" type="submit" disabled={saving}>
                  {saving ? "Guardando…" : editingId ? "Guardar cambios" : "Guardar mod"}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
};