export default function DashboardHeader({ vistaActual }) {
  const titulos = {
    dashboard: "Dashboard",
    propietarios: "Gestión de Propietarios",
    comunidades: "Gestión de Comunidades",
    inbox: "Bandeja de Incidencias",
    proveedores: "Proveedores y Servicios",
  };
  return (
    <header style={{ borderBottom: "1px solid #ddd", marginBottom: "1rem" }}>
      <h2>{titulos[vistaActual] ?? "Dashboard"}</h2>
    </header>
  );
}
