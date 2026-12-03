import { useState } from "react";
import { mascotas } from "../data/mascotas";
import { misiones } from "../data/misiones";
import { useColeccion } from "../context/Coleccion";
import MascotaCard from "../components/MascotaCard";
import "./Mascotas.css";

const tipos = ["Todos", ...new Set(mascotas.flatMap((m) => m.tipo))];

function Mascotas() {
  const { tiene, descubiertas, misionesHechas, canjearCodigo, esAdmin } =
    useColeccion();
  const [busqueda, setBusqueda] = useState("");
  const [tipo, setTipo] = useState("Todos");
  const [codigo, setCodigo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const total = mascotas.length;
  const cantidad = descubiertas.length;

  const filtradas = mascotas.filter((m) => {
    if (!tiene(m.id)) return tipo === "Todos" && busqueda === "";
    return (
      m.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
      (tipo === "Todos" || m.tipo.includes(tipo))
    );
  });

  function enviarCodigo(e) {
    e.preventDefault();
    const ok = canjearCodigo(codigo);
    setMensaje(ok ? "¡Código correcto!" : "Ese código no existe.");
    setCodigo("");
  }

  return (
    <section className="dex">
      <h1>Lunedex</h1>
      <p>
        Descubiertas {cantidad}/{total}
        {esAdmin && " · Modo admin: ves todas"}
      </p>
      <div className="barra" style={{ maxWidth: 420 }}>
        <div
          className="barra-relleno"
          style={{ width: `${(cantidad / total) * 100}%` }}
        />
      </div>

      <div className="misiones panel">
        <h3 style={{ marginTop: 0 }}>Misiones</h3>
        {misiones.map((m) => {
          const hecha = misionesHechas.includes(m.id);
          return (
            <div key={m.id}>
              <div className={`mision ${hecha ? "hecha" : ""}`}>
                <span className="mision-check" />
                <span>{m.texto}</span>
              </div>
              {m.codigo && !hecha && (
                <form className="codigo-form" onSubmit={enviarCodigo}>
                  <input
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    placeholder="Código secreto"
                  />
                  <button className="boton-juego" type="submit">
                    Canjear
                  </button>
                  {mensaje && <small>{mensaje}</small>}
                </form>
              )}
            </div>
          );
        })}
      </div>

      <input
        className="dex-buscador"
        type="text"
        placeholder="Buscar mascota..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <div className="dex-filtros">
        {tipos.map((t) => (
          <button
            key={t}
            className={`filtro ${tipo === t ? "activo" : ""}`}
            onClick={() => setTipo(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="dex-grid">
        {filtradas.map((m) => (
          <MascotaCard key={m.id} mascota={m} />
        ))}
      </div>

      {filtradas.length === 0 && <p>No se encontró ninguna mascota.</p>}
    </section>
  );
}

export default Mascotas;