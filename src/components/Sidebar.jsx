export default function Sidebar({ setVista, vistaActual }) {
  const opciones = [
    { key: "dashboard", label: "Dashboard" },
    { key: "propietarios", label: "Propietarios" },
    { key: "comunidades", label: "Comunidades" },
    { key: "inbox", label: "Inbox" },
    { key: "proveedores", label: "Proveedores" },
  ];

  return (
    <aside style={{ width: 200, background: "#f4f4f4", padding: 16 }}>
      <h3>Kdos IA</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {opciones.map((op) => (
          <li
            key={op.key}
            onClick={() => setVista(op.key)}
            style={{
              margin: "8px 0",
              cursor: "pointer",
              fontWeight: vistaActual === op.key ? "bold" : "normal",
            }}
          >
            {op.label}
          </li>
        ))}
      </ul>
    </aside>
  );
}
