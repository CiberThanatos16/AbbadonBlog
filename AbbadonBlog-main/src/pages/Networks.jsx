//============ MIS REDES ===========//

const networks = [
  { icon: "youtube.svg", label: "YouTube", href: "https://www.youtube.com" },
  { icon: "face.svg", label: "Facebook", href: "https://www.facebook.com" },
  { icon: "tiktok.svg", label: "TikTok", href: "https://www.tiktok.com" },
  { icon: "github.svg", label: "GitHub", href: "https://github.com" },
  { icon: "forge.svg", label: "CurseForge", href: "https://www.curseforge.com" },
  { icon: "large.svg", label: "Comunidad", href: "https://www.doomworld.com" },
];

export const Networks = () => {
  return (
    <main className="networks-page">
      <div className="shell">
        <div className="section-head" data-reveal>
          <h1>Sígueme</h1>
          <p>
            Novedades, avances de los mods y partidas. Los enlaces llevan a las
            plataformas; sustituye cada uno por tu perfil.
          </p>
        </div>

        <div className="network-grid" data-reveal style={{ "--delay": "100ms" }}>
          {networks.map((network) => (
            <a
              key={network.label}
              className="network-link"
              href={network.href}
              target="_blank"
              rel="noreferrer"
            >
              <img src={`/iconos/${network.icon}`} alt="" width="44" height="44" />
              <span>{network.label}</span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
};
