// src/components/Sidebar.jsx
const ITEMS = [
  { id: "Dashboard", label: "Dashboard" },
  { id: "Inbox", label: "Bandeja de Incidencias" },
  { id: "Propietarios", label: "Propietarios" },
  { id: "Comunidades", label: "Comunidades" },
  { id: "Proveedores", label: "Proveedores" },
];

export default function Sidebar({ vista, setVista }) {
  return (
    <aside className="border-r bg-white">
      <div className="px-4 py-3 text-xs uppercase text-gray-500">Navegación</div>
      <nav className="flex flex-col">
        {ITEMS.map((it) => {
          const active = vista === it.id;
          return (
            <button
              key={it.id}
              onClick={() => setVista(it.id)}
              className={`text-left px-4 py-2 transition
                ${active
                  ? "bg-brand/10 text-brand font-semibold"
                  : "text-gray-700 hover:bg-gray-50"}`}
            >
              {it.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

