import React from "react";

// para la portada del mod, se muestra la imagen de portada si existe, de lo contrario se muestra un placeholder con la primera letra del título del mod. Esto es útil
// para todos los mods que aún no tienen captura propia.
export const ModCover = ({ mod, eager = false }) => {
  return (
    <div className="cover">
      {mod.cover ? (
        <img
          src={mod.cover}
          alt={`Portada del mod ${mod.title}`}
          loading={eager ? "eager" : "lazy"}
          className="cover-img"
        />
      ) : (
        <div className="cover-placeholder" aria-hidden="true">
          {mod.title?.charAt(0) ?? "?"}
        </div>
      )}
    </div>
  );
};