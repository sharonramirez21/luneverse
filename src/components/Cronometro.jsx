import { useEffect, useState } from "react";

function Cronometro({ hasta }) {
  const [ahora, setAhora] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const restante = new Date(hasta).getTime() - ahora;
  const s = Math.max(0, Math.floor(restante / 1000));
  const partes = [
    ["días", Math.floor(s / 86400)],
    ["hs", Math.floor((s % 86400) / 3600)],
    ["min", Math.floor((s % 3600) / 60)],
    ["seg", s % 60],
  ];
  const urgente = restante < 24 * 3600 * 1000;

  return (
    <div className={`crono ${urgente ? "urgente" : ""}`}>
      {partes.map(([etiqueta, valor]) => (
        <div key={etiqueta} className="crono-caja">
          <strong>{String(valor).padStart(2, "0")}</strong>
          <span>{etiqueta}</span>
        </div>
      ))}
    </div>
  );
}

export default Cronometro;