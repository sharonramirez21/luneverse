
import { useState } from "react";
import { useColeccion } from "../context/Coleccion";

function IntegranteCard({ integrante }) {
  const [girada, setGiradas] = useState(false);
  const { completarMision } = useColeccion();

  function girar() {
    setGiradas(!girada);
    completarMision("carta");
  }

  function alTeclear(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      girar();
    }
  }

  return (
    <div
      className={`flip ${girada ? "girada" : ""}`}
      role="button"
      tabIndex={0}
      aria-pressed={girada}
      aria-label={`Carta de ${integrante.nombre}. Tocá para darla vuelta`}
      onClick={girar}
      onKeyDown={alTeclear}
    >
      <div className="flip-interior">

        {/* Frente */}
        <div className="flip-cara frente panel">
          <div
            className="carta-banda"
            style={{ background: integrante.color }}
          >
            {integrante.nombre}
          </div>

          {integrante.foto ? (
            <img
              className="carta-foto"
              src={integrante.foto}
              alt={integrante.nombre}
              loading="lazy"
              style={{ borderColor: integrante.color }}
            />
          ) : (
            <div
              className="carta-foto carta-inicial"
              style={{
                background: integrante.color,
                borderColor: integrante.color
              }}
            >
              {integrante.nombre[0]}
            </div>
          )}

          <div className="carta-pie">
            <span
              className="chip"
              style={{ background: integrante.color }}
            >
              {integrante.posicion}
            </span>
            <small>Tocá para girar</small>
          </div>
        </div>

        {/* Dorso */}
        <div className="flip-cara dorso panel">
          <div
            className="carta-banda"
            style={{ background: integrante.color }}
          >
            {integrante.nombre}
          </div>

          <dl className="carta-datos">
            <dt>Posición</dt>
            <dd>{integrante.posicion}</dd>

            <dt>Nacimiento</dt>
            <dd>{integrante.nacimiento}</dd>

            <dt>Dato curioso</dt>
            <dd>{integrante.dato}</dd>

            {integrante.credito && (
              <>
                <dt>Foto</dt>
                <dd>{integrante.credito}</dd>
              </>
            )}
          </dl>
        </div>

      </div>
    </div>
  );
}

export default IntegranteCard;