# AbaddonBlog

Catálogo de mods descargables para **Doom (1993)**. Cada mod tiene su ficha,
su portada, sus requisitos y un archivo listo para descargar.

## Arrancar el proyecto

```bash
npm install
npm run dev
```

Compilar para producción:

```bash
npm run build
npm run preview
```

## Publicar un mod nuevo

1. Copia el archivo del mod (`.zip`, `.pk3` o `.wad`) en `public/proyectos/`.
2. Añade un objeto nuevo al array `mods` de `src/data/mods.js`:

```js
{
  id: "mi-mod",                    // se usa en la URL /mod/mi-mod
  title: "Mi Mod",
  tagline: "Una frase corta.",
  category: "Mapas",               // debe existir en `categories`
  tags: ["Megawad", "Difícil"],
  version: "1.0",
  size: "12,4 MB",
  format: "WAD",
  engine: "GZDoom",
  released: "2026-11-11",
  maps: 5,                          // null si el mod no añade mapas
  art: "gate",                      // gate | forge | cathedral | hunter | audio | photo
  image: "/images/mi-portada.jpg",  // solo si art es "photo"
  video: "https://www.youtube.com/watch?v=...", // opcional: vídeo incrustado en la ficha
  file: "MiMod.zip",
  summary: "Texto que aparece en la tarjeta del catálogo.",
  description: ["Párrafo uno.", "Párrafo dos."],
  requirements: ["DOOM.WAD original.", "GZDoom 4.10 o superior."],
}
```

3. Si el mod tiene portada propia, súbela a `public/images/` y usa
   `art: "photo"` con `image`. Si no, elige una de las portadas dibujadas en
   `src/components/ModCover.jsx` o añade una composición nueva allí.

El catálogo (búsqueda, filtros, orden y ficha) se actualiza solo con esos datos.

## Panel de administración

Abre `/admin` para añadir mods y editar las fichas del catálogo. El panel guarda
los metadatos y los archivos subidos en IndexedDB del navegador actual; los
cambios se reflejan en ese navegador, pero no se publican en el servidor ni se
comparten con otros visitantes. Para publicar cambios en el sitio, sigue los
pasos manuales de arriba y vuelve a desplegarlo. El panel no incluye
autenticación y no debe considerarse un área privada.

## Archivos de descarga

Los `.zip` de `public/proyectos/` que no son Crispin son **marcadores de
posición** para que todos los botones de descarga funcionen en la demo.
Sustitúyelos por los archivos reales manteniendo el mismo nombre, o cambia el
campo `file` de cada mod.

## Rutas

- `/` — catálogo con búsqueda y filtros.
- `/mod/:id` — ficha, requisitos y descarga de cada mod.
- `/about` — sobre el modder.
- `/networks` — redes sociales.
- `/admin` — editor local de archivos y fichas de mods.
- `/crispin` y `/VistaPrevia` — redirecciones de las rutas antiguas.

## Stack

React 19, React Router 7, Vite 6 y CSS propio. Sin dependencias de UI.
