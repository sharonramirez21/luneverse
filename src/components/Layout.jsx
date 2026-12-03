import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";
import { useNivel } from "../context/Nivel.jsx";

const menu = [
  { ruta: "/", texto: "Inicio" },
  { ruta: "/votaciones", texto: "Votaciones" },
  { ruta: "/mascotas", texto: "Lunedex" },
  { ruta: "/integrantes", texto: "Manada" },
  { ruta: "/discografia", texto: "Discos" },
  { ruta: "/videos", texto: "Videos" },
];

function Luna({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M26 6a15 15 0 1 0 8 22A12 12 0 0 1 26 6z"
        fill="#ffde00"
        stroke="#1d2340"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Layout() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);
  const { nivel } = useNivel();

  return (
    <div>
      <header className="cabecera">
        <div className="cabecera-fila">
          <span className="logo">
            <Luna /> Luneverse
          </span>

          <div className="cabecera-der">
            <span className="nivel-chip">Nv. {nivel}</span>
            <button
              className={`hamburguesa ${abierto ? "abierto" : ""}`}
              onClick={() => setAbierto(!abierto)}
              aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={abierto}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        <nav className={`tabs ${abierto ? "abierto" : ""}`}>
          {menu.map((item) => (
            <NavLink
              key={item.ruta}
              to={item.ruta}
              end={item.ruta === "/"}
              className="tab"
              onClick={cerrar}
            >
              {item.texto}
            </NavLink>
          ))}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="pie">
        <p>Diseño web e ideas por keiyforever_21.</p> 
        <p>Sitio hecho por fans, sin fines de lucro. Los personajes pertenecen a
        sus creadores.</p>
      </footer>
    </div>
  );
}

export default Layout;