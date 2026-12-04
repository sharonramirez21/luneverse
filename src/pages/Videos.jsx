
import { useRef, useState } from "react";
import { videos, categorias, canalUrl } from "../data/videos";
import { useMision } from "../context/Coleccion";
import "./Videos.css";

function Videos() {
  useMision("videos");

  const [categoria, setCategoria] = useState("Todos");

  // Ordenar los videos del más reciente al más antiguo
  const videosOrdenados = [...videos].sort(
    (a, b) => new Date(b.fecha) - new Date(a.fecha)
  );

  // El video inicial será el más reciente
  const [actual, setActual] = useState(videosOrdenados[0]);

  const [reproducir, setReproducir] = useState(false);
  const reproductor = useRef(null);

  // Filtrar por categoría y mantener el orden por fecha
  const lista = videosOrdenados.filter(
    (v) => categoria === "Todos" || v.categoria === categoria
  );

  function elegir(v) {
    setActual(v);
    setReproducir(true);
    reproductor.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  if (!actual) {
    return (
      <section className="videos">
        <h1>Videos</h1>
        <p>Todavía no hay videos cargados.</p>
      </section>
    );
  }

  return (
    <section className="videos">
      <h1>Videos</h1>

      <div className="v-reproductor panel" ref={reproductor}>
        <div className="v-marco">
          <iframe
            key={actual.id + reproducir}
            src={`https://www.youtube-nocookie.com/embed/${actual.id}?rel=0${
              reproducir ? "&autoplay=1" : ""
            }`}
            title={actual.titulo}
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>

        <div className="v-info">
          <h3>{actual.titulo}</h3>

          <span className="v-cat">{actual.categoria}</span>

          <span className="v-fecha">
            {new Date(actual.fecha + "T00:00:00").toLocaleDateString("es-AR")}
          </span>

          <a
            className="v-enlace"
            href={`https://www.youtube.com/watch?v=${actual.id}`}
            target="_blank"
            rel="noreferrer"
          >
            Ver en YouTube
          </a>
        </div>
      </div>

      <div className="v-filtros">
        {categorias.map((c) => (
          <button
            key={c}
            className={`v-filtro ${categoria === c ? "activo" : ""}`}
            onClick={() => setCategoria(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="v-grid">
        {lista.map((v) => (
          <button
            key={v.id}
            className={`v-card panel ${v.id === actual.id ? "actual" : ""}`}
            onClick={() => elegir(v)}
          >
            <div className="v-mini">
              <img
                src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                alt={v.titulo}
                loading="lazy"
              />
              <span className="v-play"></span>
            </div>

            <strong>{v.titulo}</strong>

            <span className="v-cat">{v.categoria}</span>

            <span className="v-fecha">
              {new Date(v.fecha + "T00:00:00").toLocaleDateString("es-AR")}
            </span>
          </button>
        ))}
      </div>

      {lista.length === 0 && (
        <p>No hay videos en esta categoría.</p>
      )}

      <p className="v-canal">
        ¿Querés ver más?{" "}
        <a href={canalUrl} target="_blank" rel="noreferrer">
          Visitá el canal de YouTube
        </a>
      </p>
    </section>
  );
}

export default Videos;