import { useRef, useState } from "react";
import { discos, tiposDisco } from "../data/Discos";
import { useMision } from "../context/Coleccion";
import "./Discografia.css";

function Discografia() {
  useMision("discos");

  const [tipo, setTipo] = useState("Todos");
  const [actual, setActual] = useState(null);
  const reproductor = useRef(null);

  const lista = discos
    .filter((d) => tipo === "Todos" || d.tipo === tipo)
    .sort((a, b) => b.anio - a.anio);

  function elegir(d) {
    setActual(d);
    setTimeout(() => {
      reproductor.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  return (
    <section className="discos">
      <h1>Discografía</h1>

      <div className="d-reproductor panel" ref={reproductor}>
        {actual ? (
          <>
            <h3>{actual.titulo}</h3>
            <iframe
              key={actual.id}
              className="d-spotify"
              src={`https://open.spotify.com/embed/${actual.spotifyTipo}/${actual.spotifyId}?utm_source=generator`}
              title={actual.titulo}
              height="352"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
            <div className="d-enlaces">
              <a
                href={`https://open.spotify.com/${actual.spotifyTipo}/${actual.spotifyId}`}
                target="_blank"
                rel="noreferrer"
              >
                Abrir en Spotify
              </a>
              {actual.youtube && (
                <a href={actual.youtube} target="_blank" rel="noreferrer">
                  Ver en YouTube
                </a>
              )}
            </div>
          </>
        ) : (
          <p className="d-vacio">Tocá un disco para escucharlo acá.</p>
        )}
      </div>

      <div className="d-filtros">
        {tiposDisco.map((t) => (
          <button
            key={t}
            className={`d-filtro ${tipo === t ? "activo" : ""}`}
            onClick={() => setTipo(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="d-grid">
        {lista.map((d) => (
          <button
            key={d.id}
            className={`d-card panel ${actual?.id === d.id ? "actual" : ""}`}
            onClick={() => elegir(d)}
          >
            <div className="d-portada">
              {d.portada ? (
                <img src={d.portada} alt={d.titulo} loading="lazy" />
              ) : (
                <span className="d-disco"></span>
              )}
            </div>
            <strong>{d.titulo}</strong>
            <span className="d-meta">
              {d.tipo} · {d.anio}
            </span>
          </button>
        ))}
      </div>

      {lista.length === 0 && <p>No hay discos de este tipo.</p>}
    </section>
  );
}

export default Discografia;