
import { useEffect, useState } from "react";
import { votaciones } from "../data/votaciones";
import { estadoDe } from "../utils/estadoVotacion";
import VotacionCard from "../components/VotacionCard";
import { useColeccion } from "../context/Coleccion";
import "./Inicio.css";

const filtros = [
  { id: "abierta", texto: "Abiertas" },
  { id: "proxima", texto: "Próximas" },
  { id: "cerrada", texto: "Cerradas" },
  { id: "todas", texto: "Todas" },
];

const vacioTexto = {
  abierta: "No hay votaciones abiertas ahora mismo.",
  proxima: "No hay votaciones próximas por el momento.",
  cerrada: "Todavía no hay votaciones cerradas.",
  todas: "Todavía no hay votaciones cargadas.",
};

function Votaciones() {
  const [filtro, setFiltro] = useState("abierta");
  const [ahora, setAhora] = useState(Date.now());

  const { completarMision } = useColeccion();

  // Completar misión al entrar a la página
  useEffect(() => {
    completarMision("votaciones");
  }, [completarMision]);

  useEffect(() => {
    const id = setInterval(() => setAhora(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const todas = votaciones.map((v) => ({
    ...v,
    estado: estadoDe(v, ahora),
  }));

  const cuenta = (id) =>
    id === "todas"
      ? todas.length
      : todas.filter((v) => v.estado === id).length;

  const orden = { abierta: 0, proxima: 1, cerrada: 2 };

  const lista = todas
    .filter((v) => filtro === "todas" || v.estado === filtro)
    .sort((a, b) => {
      if (a.estado !== b.estado) return orden[a.estado] - orden[b.estado];
      if (a.estado === "abierta")
        return new Date(a.cierre) - new Date(b.cierre);
      if (a.estado === "proxima")
        return new Date(a.inicio) - new Date(b.inicio);
      return new Date(b.cierre) - new Date(a.cierre);
    });

  return (
    <div className="seccion">
      <h1>Votaciones</h1>

      <div className="pildoras">
        {filtros.map((f) => (
          <button
            key={f.id}
            className={`pildora ${filtro === f.id ? "activa" : ""}`}
            onClick={() => setFiltro(f.id)}
          >
            {f.texto} ({cuenta(f.id)})
          </button>
        ))}
      </div>

      <div className="votaciones-grid">
        {lista.map((v) => (
          <VotacionCard key={v.id} v={v} />
        ))}
      </div>

      {lista.length === 0 && (
        <div className="vacio">{vacioTexto[filtro]}</div>
      )}
    </div>
  );
}

export default Votaciones;