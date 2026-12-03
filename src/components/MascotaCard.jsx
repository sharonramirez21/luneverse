import { Link } from "react-router-dom";
import { coloresTipo } from "../data/mascotas";
import { useColeccion } from "../context/Coleccion";

function MascotaCard({ mascota }) {
  const { tiene, favoritas } = useColeccion();
  const numero = String(mascota.id).padStart(3, "0");

  if (!tiene(mascota.id)) {
    return (
      <div className="dex-card panel bloqueada">
        <span className="dex-numero">N.º {numero}</span>
        <div className="dex-img">
          <img className="silueta" src={mascota.imagen} alt="Mascota bloqueada" />
        </div>
        <h3>???</h3>
        <div className="dex-tipos">
          <span className="chip chip-gris">Bloqueada</span>
        </div>
      </div>
    );
  }

  return (
    <Link to={`/mascotas/${mascota.id}`} className="dex-card panel">
      <span className="dex-numero">
        N.º {numero}
        {favoritas.includes(mascota.id) && " · Favorita"}
      </span>
      <div className="dex-img">
        <img src={mascota.imagen} alt={mascota.nombre} loading="lazy" />
      </div>
      <h3>{mascota.nombre}</h3>
      <div className="dex-tipos">
        {mascota.tipo.map((t) => (
          <span key={t} className="chip" style={{ background: coloresTipo[t] }}>
            {t}
          </span>
        ))}
      </div>
    </Link>
  );
}

export default MascotaCard;