import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar.jsx";
import DashboardHeader from "./components/DashboardHeader.jsx";
import VistaDashboard from "./pages/VistaDashboard.jsx";
import VistaPropietarios from "./pages/VistaPropietarios.jsx";
import VistaComunidades from "./pages/VistaComunidades.jsx";
import VistaInbox from "./pages/VistaInbox.jsx";
import VistaProveedores from "./pages/VistaProveedores.jsx";

function App() {
  const [vista, setVista] = useState("propietarios");

  useEffect(() => {
    const vistaGuardada = localStorage.getItem("vista");
    if (vistaGuardada) setVista(vistaGuardada);
  }, []);

  useEffect(() => {
    localStorage.setItem("vista", vista);
  }, [vista]);

  const renderVista = () => {
    switch (vista) {
      case "dashboard": return <VistaDashboard />;
      case "propietarios": return <VistaPropietarios />;
      case "comunidades": return <VistaComunidades />;
      case "inbox": return <VistaInbox />;
      case "proveedores": return <VistaProveedores />;
      default: return <VistaDashboard />;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar setVista={setVista} vistaActual={vista} />
      <main style={{ flex: 1, padding: 16 }}>
        <DashboardHeader vistaActual={vista} />
        {renderVista()}
      </main>
    </div>
  );
}

export default App;
