import { useEffect, useState, useMemo } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import VistaDashboard from "./pages/VistaDashboard";
import VistaInbox from "./pages/VistaInbox";
import VistaPropietarios from "./pages/VistaPropietarios";
import VistaComunidades from "./pages/VistaComunidades";
import VistaProveedores from "./pages/VistaProveedores";

export default function App() {
  // Navegación por estado, persistida en localStorage
  const [vista, setVista] = useState(() => {
    try {
      return localStorage.getItem("vista") || "Inbox";
    } catch {
      return "Inbox";
    }
  });
  useEffect(() => {
    localStorage.setItem("vista", vista);
  }, [vista]);

  const Vistas = useMemo(
    () => ({
      Dashboard: VistaDashboard,
      Inbox: VistaInbox,
      Propietarios: VistaPropietarios,
      Comunidades: VistaComunidades,
      Proveedores: VistaProveedores,
    }),
    []
  );
  const VistaActual = Vistas[vista] || VistaInbox;

  return (
    <div className="min-h-screen bg-white">
      <Header titulo={vista === "Inbox" ? "Bandeja de Incidencias" : vista} />

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr]">
        <Sidebar vista={vista} setVista={setVista} />
        <main className="mx-auto w-full max-w-6xl px-4 py-6">
          <VistaActual />
        </main>
      </div>
    </div>
  );
}
