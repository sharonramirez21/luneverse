import { Link, useParams } from "react-router-dom";
import { mascotas, coloresTipo } from "../data/mascotas";
import { useColeccion } from "../context/Coleccion";
import "./Mascotas.css";

const etiquetas = {
  energia: "Energía",
  ternura: "Ternura",
  travesura: "Travesura",
  velocidad: "Velocidad",
};

function MascotaDetalle() {
  const { id } = useParams();
  const { tiene, favoritas, toggleFavorita } = useColeccion();
  const indice = mascotas.findIndex((m) => m.id === Number(id));
  const m = mascotas[indice];

  if (!m) {
    return (
      <section className="dex">
        <h1>No encontrada</h1>
        <Link to="/mascotas" className="boton-juego">Volver al Lunedex</Link>
      </section>
    );
  }

  if (!tiene(m.id)) {
    return (
      <section className="dex">
        <Link to="/mascotas" className="volver">← Lunedex</Link>
        <div className="ficha panel bloqueada-ficha">
          <img className="silueta" src={m.imagen} alt="Mascota bloqueada" style={{ maxWidth: 200 }} />
          <div>
            <h1 style={{ color: "var(--tinta)" }}>???</h1>
            <p>
              Todavía no descubriste a esta mascota. Cumplí misiones para
              desbloquearla.
            </p>
            <Link to="/mascotas" className="boton-juego">Ver misiones</Link>
          </div>
        </div>
      </section>
    );
  }

  const anterior = mascotas[indice - 1];
  const siguiente = mascotas[indice + 1];
  const esFav = favoritas.includes(m.id);
  const nombreDe = (x) => (tiene(x.id) ? x.nombre : "???");

  return (
    <section className="dex">
      <Link to="/mascotas" className="volver">← Lunedex</Link>

      <div className="ficha panel">
        <div className="ficha-img">
          <span className="dex-numero">N.º {String(m.id).padStart(3, "0")}</span>
          <img src={m.imagen} alt={m.nombre} />
        </div>

        <div className="ficha-info">
          <h1 style={{ color: "var(--tinta)" }}>{m.nombre}</h1>
          <div className="dex-tipos" style={{ justifyContent: "flex-start" }}>
            {m.tipo.map((t) => (
              <span key={t} className="chip" style={{ background: coloresTipo[t] }}>
                {t}
              </span>
            ))}
          </div>
          <p>{m.descripcion}</p>
          <p><strong>Compañera de:</strong> {m.integrante}</p>

          <button
            className={`boton-fav ${esFav ? "activo" : ""}`}
            onClick={() => toggleFavorita(m.id)}
          >
            {esFav ? "Quitar de favoritas" : "Marcar como favorita"}
          </button>

          <h3 style={{ color: "var(--tinta)" }}>Estadísticas</h3>
          {Object.entries(m.stats).map(([clave, valor]) => (
            <div key={clave} className="stat-fila">
              <span>{etiquetas[clave]}</span>
              <div className="barra">
                <div className="barra-relleno" style={{ width: `${valor}%` }} />
              </div>
              <span>{valor}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ficha-nav">
        {anterior ? (
          <Link to={`/mascotas/${anterior.id}`} className="boton-juego">
            ← {nombreDe(anterior)}
          </Link>
        ) : <span />}
        {siguiente && (
          <Link to={`/mascotas/${siguiente.id}`} className="boton-juego">
            {nombreDe(siguiente)} →
          </Link>
        )}
      </div>
    </section>
  );
}

export default MascotaDetalle;