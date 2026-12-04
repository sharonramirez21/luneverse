
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { votaciones } from "../data/votaciones";
import { mascotas } from "../data/mascotas";
import VotacionCard from "../components/VotacionCard";
import { useColeccion } from "../context/Coleccion";
import "./Inicio.css";
import { videos } from "../data/videos";
import { discos } from "../data/Discos";
import { integrantes } from "../data/integrantes";
import IntegranteCard from "../components/IntegranteCard";

const filtros = [
  { id: "todas", texto: "Todas" },
  { id: "abierta", texto: "Abiertas" },
  { id: "proxima", texto: "Próximas" },
];

function estadoDe(v, ahora) {
  if (ahora < new Date(v.inicio).getTime()) return "proxima";
  if (ahora < new Date(v.cierre).getTime()) return "abierta";
  return "cerrada";
}

function Inicio() {
  const [filtro, setFiltro] = useState("todas");
  const [ahora, setAhora] = useState(Date.now());
  const { tiene } = useColeccion();
  const [verVideo, setVerVideo] = useState(false);

  // Obtener automáticamente el video más reciente
  const destacado = [...videos].sort(
    (a, b) => new Date(b.fecha) - new Date(a.fecha)
  )[0];

  const [verDisco, setVerDisco] = useState(false);

  // Obtener el último lanzamiento musical
  const ultimo = [...discos].sort(
    (a, b) => new Date(b.fecha) - new Date(a.fecha)
  )[0];

  useEffect(() => {
    const id = setInterval(() => setAhora(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const lista = votaciones
    .map((v) => ({ ...v, estado: estadoDe(v, ahora) }))
    .filter((v) => v.estado !== "cerrada")
    .filter((v) => filtro === "todas" || v.estado === filtro)
    .sort((a, b) => new Date(a.cierre) - new Date(b.cierre));

  return (
    <>
      <section className="hero">
        <p className="hero-etiqueta">
          Comunidad de fans de &TEAM · Latinoamérica
        </p>
        <h1>Luneverse</h1>
        <p className="hero-texto">
          Tu rincón para todo lo de &TEAM: encontrá las votaciones abiertas,
          mirá los próximos eventos y coleccioná a las mascotas.
        </p>

        <div className="hero-mascotas">
          {mascotas
            .filter((m) => tiene(m.id))
            .slice(0, 5)
            .map((m, i) => (
              <Link
                key={m.id}
                to={`/mascotas/${m.id}`}
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <img src={m.imagen} alt={m.nombre} />
              </Link>
            ))}
        </div>
      </section>

      {destacado && (
        <section className="seccion destacado">
          <div className="seccion-cab">
            <h2>Último video</h2>
            <Link to="/videos" className="ver-todo">
              Ver todos los videos →
            </Link>
          </div>

          <div className="destacado-caja panel">
            <div className="destacado-marco">
              {verVideo ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${destacado.id}?rel=0&autoplay=1`}
                  title={destacado.titulo}
                  allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <button
                  className="destacado-play"
                  onClick={() => setVerVideo(true)}
                  aria-label={`Reproducir ${destacado.titulo}`}
                >
                  <img
                    src={`https://img.youtube.com/vi/${destacado.id}/hqdefault.jpg`}
                    alt={destacado.titulo}
                  />
                  <span className="v-play"></span>
                </button>
              )}
            </div>
            <h3 className="destacado-titulo">{destacado.titulo}</h3>
            <p className="destacado-fecha">
              Publicado el{" "}
              {new Date(destacado.fecha + "T00:00:00").toLocaleDateString(
                "es-AR"
              )}
            </p>
          </div>
        </section>
      )}

      <section className="seccion" id="votaciones">
        <h2>Tablero de votaciones</h2>
        <div className="pildoras">
          {filtros.map((f) => (
            <button
              key={f.id}
              className={`pildora ${filtro === f.id ? "activa" : ""}`}
              onClick={() => setFiltro(f.id)}
            >
              {f.texto}
            </button>
          ))}
        </div>

        <div className="votaciones-grid">
          {lista.map((v) => (
            <VotacionCard key={v.id} v={v} />
          ))}
        </div>

        {lista.length === 0 && (
          <div className="vacio">
            Por ahora no hay votaciones acá. ¡Volvé pronto!
          </div>
        )}
      </section>

      {ultimo && (
        <section className="seccion">
          <div className="seccion-cab">
            <h2>Último lanzamiento</h2>
            <Link to="/discografia" className="ver-todo">
              Ver discografía →
            </Link>
          </div>

          <div className="lanzamiento panel">
            <div className="lanzamiento-portada">
              {ultimo.portada ? (
                <img src={ultimo.portada} alt={ultimo.titulo} />
              ) : (
                <span className="d-disco"></span>
              )}
            </div>

            <div className="lanzamiento-info">
              <span className="lanzamiento-tipo">
                {ultimo.tipo} ·{" "}
                {new Date(`${ultimo.fecha}T00:00:00`).toLocaleDateString(
                  "es-AR",
                  {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }
                )}
              </span>
              <h3>{ultimo.titulo}</h3>

              {verDisco ? (
                <iframe
                  className="lanzamiento-spotify"
                  src={`https://open.spotify.com/embed/${ultimo.spotifyTipo}/${ultimo.spotifyId}?utm_source=generator`}
                  title={ultimo.titulo}
                  height="152"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                />
              ) : (
                <button
                  className="boton-juego"
                  onClick={() => setVerDisco(true)}
                >
                  Escuchar ahora
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="seccion">
        <div className="seccion-cab">
          <h2>Conocé a los integrantes</h2>
          <Link to="/integrantes" className="ver-todo">
            Ver todos →
          </Link>
        </div>

        <div className="tira-integrantes">
          {integrantes.map((i) => (
            <div key={i.id} className="tira-integrante">
              <IntegranteCard integrante={i} />
            </div>
          ))}
        </div>
      </section>

      <section className="seccion">
        <div className="seccion-cab">
          <h2>Conocé a las mascotas</h2>
          <Link to="/mascotas" className="ver-todo">
            Ver Lunedex →
          </Link>
        </div>
        <div className="tira">
          {mascotas.map((m) =>
            tiene(m.id) ? (
              <Link
                key={m.id}
                to={`/mascotas/${m.id}`}
                className="mini panel"
              >
                <img src={m.imagen} alt={m.nombre} loading="lazy" />
                <span>N.º {String(m.id).padStart(3, "0")}</span>
                <strong>{m.nombre}</strong>
              </Link>
            ) : (
              <div key={m.id} className="mini panel bloqueada">
                <img
                  className="silueta"
                  src={m.imagen}
                  alt="Bloqueada"
                  loading="lazy"
                />
                <span>N.º {String(m.id).padStart(3, "0")}</span>
                <strong>???</strong>
              </div>
            )
          )}
        </div>
      </section>
    </>
  );
}

export default Inicio;