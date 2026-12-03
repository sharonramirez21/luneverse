
import Cronometro from "./Cronometro";
import { useNivel } from "../context/Nivel.jsx";
import { useColeccion } from "../context/Coleccion.jsx";

const ETIQUETAS = {
  abierta: "ABIERTA",
  proxima: "PRÓXIMAMENTE",
  cerrada: "CERRADA",
};

function formatear(fecha) {
  return new Date(fecha).toLocaleString(undefined, {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function VotacionCard({ v }) {
  const abierta = v.estado === "abierta";
  const cerrada = v.estado === "cerrada";

  const { registrarVoto, votoHoy } = useNivel();
  const { completarMision } = useColeccion();

  const yaVoto = votoHoy(v.id);

  function manejarVoto() {
    if (abierta) {
      registrarVoto(v.id);
      completarMision("votar");
    }
  }

  return (
    <article className={`vcard panel ${cerrada ? "vcard-cerrada" : ""}`}>
      <div
        className="vcard-banner"
        style={{
          backgroundColor: cerrada ? "#8a92ab" : v.color,
          backgroundImage: v.imagen
            ? `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${v.imagen})`
            : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span className="etiqueta-estado">{ETIQUETAS[v.estado]}</span>
        <span>{v.plataforma}</span>
      </div>

      <h3>{v.nombre}</h3>
      <p>{v.descripcion}</p>

      {cerrada ? (
        <p className="vcard-etiqueta">
          Cerró · {formatear(v.cierre)}
        </p>
      ) : (
        <>
          <p className="vcard-etiqueta">
            {abierta ? "Cierra en" : "Abre en"} ·{" "}
            {formatear(abierta ? v.cierre : v.inicio)}
          </p>
          <Cronometro hasta={abierta ? v.cierre : v.inicio} />
        </>
      )}

      {!cerrada && (
        <a
          className="boton-juego"
          href={v.link}
          target="_blank"
          rel="noreferrer"
          onClick={manejarVoto}
        >
          {abierta
            ? yaVoto
              ? "Votaste hoy ✓"
              : "Ir a votar (+10 XP)"
            : "Ir a votar"}
        </a>
      )}
    </article>
  );
}

export default VotacionCard;