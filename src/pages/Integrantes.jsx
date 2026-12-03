import { integrantes } from "../data/integrantes";
import { useMision } from "../context/Coleccion";
import IntegranteCard from "../components/IntegranteCard";
import "./Integrantes.css";

function Integrantes() {
  useMision("manada");

  return (
    <section className="manada">
      <h1>La Manada</h1>
      <p className="manada-intro">
        Conocé a los {integrantes.length} integrantes de &TEAM. Tocá una carta
        para darla vuelta.
      </p>

      <div className="manada-grid">
        {integrantes.map((i) => (
          <IntegranteCard key={i.id} integrante={i} />
        ))}
      </div>
    </section>
  );
}

export default Integrantes;