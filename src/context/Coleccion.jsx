import { createContext, useContext, useEffect, useState } from "react";
import { mascotas } from "../data/mascotas";
import { misiones, MASCOTA_INICIAL } from "../data/misiones";

const Ctx = createContext(null);
const CLAVE = "luneverse_coleccion";
const CLAVE_ADMIN = "luneverse_admin";
const SECRETO_ADMIN = "cambiame-esta-clave"; // cambiala por la tuya

function leer(clave, defecto) {
  try {
    const v = localStorage.getItem(clave);
    return v ? JSON.parse(v) : defecto;
  } catch {
    return defecto;
  }
}
function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    /* sin almacenamiento */
  }
}
function tituloDe(n) {
  if (n >= mascotas.length) return "Alfa";
  if (n >= 6) return "Lobo luna";
  if (n >= 3) return "Lobo";
  return "Cachorro";
}

export function ColeccionProvider({ children }) {
  const [datos, setDatos] = useState(() =>
    leer(CLAVE, { misiones: [], favoritas: [] })
  );
  const [esAdmin, setEsAdmin] = useState(() => leer(CLAVE_ADMIN, false));
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("admin");
    if (p === SECRETO_ADMIN) {
      setEsAdmin(true);
      guardar(CLAVE_ADMIN, true);
    }
    if (p === "off") {
      setEsAdmin(false);
      guardar(CLAVE_ADMIN, false);
    }
  }, []);

  useEffect(() => {
    guardar(CLAVE, datos);
  }, [datos]);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(""), 4000);
    return () => clearTimeout(t);
  }, [aviso]);

  const descubiertas = [
    MASCOTA_INICIAL,
    ...misiones
      .filter((m) => datos.misiones.includes(m.id))
      .map((m) => m.mascotaId),
  ];

  const tiene = (id) => esAdmin || descubiertas.includes(id);

  function completarMision(id) {
    const m = misiones.find((x) => x.id === id);
    if (!m || datos.misiones.includes(id)) return;
    setDatos((d) =>
      d.misiones.includes(id) ? d : { ...d, misiones: [...d.misiones, id] }
    );
    const mascota = mascotas.find((x) => x.id === m.mascotaId);
    setAviso(
      `¡Misión cumplida! Desbloqueaste a ${mascota ? mascota.nombre : "una mascota"}`
    );
  }

  function canjearCodigo(texto) {
    const m = misiones.find(
      (x) => x.codigo && x.codigo.toLowerCase() === texto.trim().toLowerCase()
    );
    if (!m) return false;
    completarMision(m.id);
    return true;
  }

  function toggleFavorita(id) {
    const yaEra = datos.favoritas.includes(id);
    setDatos((d) => ({
      ...d,
      favoritas: yaEra
        ? d.favoritas.filter((x) => x !== id)
        : [...d.favoritas, id],
    }));
    if (!yaEra) completarMision("favorita");
  }

  function reiniciar() {
    setDatos({ misiones: [], favoritas: [] });
  }
  function salirAdmin() {
    setEsAdmin(false);
    guardar(CLAVE_ADMIN, false);
  }

  const valor = {
    descubiertas,
    tiene,
    esAdmin,
    favoritas: datos.favoritas,
    misionesHechas: datos.misiones,
    titulo: tituloDe(descubiertas.length),
    completarMision,
    canjearCodigo,
    toggleFavorita,
    reiniciar,
    salirAdmin,
  };

  return (
    <Ctx.Provider value={valor}>
      {children}
      {aviso && <div className="toast panel">{aviso}</div>}
    </Ctx.Provider>
  );
}

export function useColeccion() {
  return useContext(Ctx);
}

// Cumple una misión apenas se entra a la página
export function useMision(id) {
  const { completarMision } = useColeccion();
  useEffect(() => {
    completarMision(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
}