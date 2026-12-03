import { createContext, useContext, useEffect, useState } from "react";
import { useColeccion } from "./Coleccion.jsx";
import { mascotas } from "../data/mascotas";

const NivelContext = createContext(null);
const CLAVE = "luneverse-nivel";
const XP_POR_NIVEL = 100;
const XP_VOTO = 10;
const XP_MASCOTA = 50; // XP por cada mascota desbloqueada

const inicial = { xp: 0, votos: {} };

function hoy() {
  return new Date().toISOString().slice(0, 10);
}

export function NivelProvider({ children }) {
  const { tiene } = useColeccion();

  const [estado, setEstado] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CLAVE)) ?? inicial;
    } catch {
      return inicial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado));
    } catch {}
  }, [estado]);

  const votoHoy = (id) => estado.votos[id] === hoy();

  function registrarVoto(id) {
    if (votoHoy(id)) return;
    setEstado((e) => ({
      xp: e.xp + XP_VOTO,
      votos: { ...e.votos, [id]: hoy() },
    }));
  }

  // XP total = votos + mascotas desbloqueadas
  const desbloqueadas = mascotas.filter((m) => tiene(m.id)).length;
  const xpTotal = estado.xp + desbloqueadas * XP_MASCOTA;

  const nivel = Math.floor(xpTotal / XP_POR_NIVEL) + 1;
  const xpEnNivel = xpTotal % XP_POR_NIVEL;

  return (
    <NivelContext.Provider
      value={{
        xp: xpTotal,
        nivel,
        xpEnNivel,
        XP_POR_NIVEL,
        desbloqueadas,
        registrarVoto,
        votoHoy,
      }}
    >
      {children}
    </NivelContext.Provider>
  );
}

export function useNivel() {
  return useContext(NivelContext);
}