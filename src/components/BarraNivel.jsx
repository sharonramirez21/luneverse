import { useNivel } from "../context/Nivel";

function BarraNivel() {
  const { nivel, xpEnNivel, XP_POR_NIVEL } = useNivel();

  return (
    <div className="nivel panel">
      <strong>Nivel {nivel}</strong>
      <div className="nivel-barra">
        <div
          className="nivel-relleno"
          style={{ width: `${(xpEnNivel / XP_POR_NIVEL) * 100}%` }}
        />
      </div>
      <small>{xpEnNivel} / {XP_POR_NIVEL} XP</small>
    </div>
  );
}

export default BarraNivel;