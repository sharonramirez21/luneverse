import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Inicio from "./pages/Inicio";
import Integrantes from "./pages/Integrantes";
import Mascotas from "./pages/Mascotas";
import MascotasDetalles from "./pages/MascotaDetalle";
import Votaciones from "./pages/Votaciones";
import Eventos from "./pages/Eventos";
import Discografia from "./pages/Discografia";
import Videos from "./pages/Videos";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/integrantes" element={<Integrantes />} />
        <Route path="/mascotas" element={<Mascotas />} />
        <Route path="/votaciones" element={<Votaciones />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/discografia" element={<Discografia />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/mascotas" element={<Mascotas />} />
        <Route path="/mascotas/:id" element={<MascotasDetalles />} />
      </Route>
    </Routes>
  );
}

export default App;