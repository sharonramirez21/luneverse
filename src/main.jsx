import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import {ColeccionProvider} from "./context/Coleccion.jsx";
import App from "./App.jsx";
import { NivelProvider } from "./context/Nivel";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ColeccionProvider>
        <NivelProvider>
          <App />
        </NivelProvider>
      </ColeccionProvider>
    </BrowserRouter>
  </StrictMode>
);