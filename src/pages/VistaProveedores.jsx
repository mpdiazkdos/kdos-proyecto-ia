// pages/VistaProveedores.jsx
import { useState, useEffect } from "react";
import BotonesImportExport from "../components/comunes/BotonesImportExport";

export default function VistaProveedores() {
  const [proveedores, setProveedores] = useState([]);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [filtro, setFiltro] = useState("");

  const [paginaActual, setPaginaActual] = useState(1);
  const proveedoresPorPagina = 6;

  // 🔒 Evita sobreescribir localStorage antes de la carga inicial (StrictMode)
  const [inicializado, setInicializado] = useState(false);

  // Carga inicial desde localStorage (protegida)
  useEffect(() => {
    try {
      const guardados = localStorage.getItem("proveedores");
      if (guardados) setProveedores(JSON.parse(guardados));
    } catch {
      localStorage.removeItem("proveedores");
    } finally {
      setInicializado(true);
    }
  }, []);

  // Persistencia en localStorage (solo tras carga inicial)
  useEffect(() => {
    if (!inicializado) return;
    localStorage.setItem("proveedores", JSON.stringify(proveedores));
  }, [proveedores, inicializado]);

  // Reset de página al cambiar filtro
  useEffect(() => {
    setPaginaActual(1);
  }, [filtro]);

  const handleAgregar = (e) => {
    e.preventDefault();
    if (!nombre || !email || !telefono) return;
    const nuevo = { id: Date.now(), nombre, email, telefono };
    setProveedores((prev) => [nuevo, ...prev]);
    setNombre("");
    setEmail("");
    setTelefono("");
  };

  const handleEliminar = (id) => {
    setProveedores((prev) => prev.filter((p) => p.id !== id));
  };

  const proveedoresFiltrados = proveedores.filter((p) =>
    `${p.nombre} ${p.email} ${p.telefono}`.toLowerCase().includes(filtro.toLowerCase())
  );

  const indexInicio = (paginaActual - 1) * proveedoresPorPagina;
  const indexFin = indexInicio + proveedoresPorPagina;
  const proveedoresPaginados = proveedoresFiltrados.slice(indexInicio, indexFin);
  const totalPaginas = Math.ceil(proveedoresFiltrados.length / proveedoresPorPagina);

  const botonAgregarDeshabilitado = !nombre || !email || !telefono;

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Proveedores</h1>

      {/* Formulario de alta */}
      <form
        onSubmit={handleAgregar}
        className="bg-white dark:bg-zinc-900 rounded-2xl shadow p-4 grid grid-cols-1 md:grid-cols-4 gap-3"
      >
        <input
          type="text"
          placeholder="Nombre del proveedor"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="rounded-xl px-3 py-2 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-400"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-xl px-3 py-2 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-400"
        />
        <input
          type="tel"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          className="rounded-xl px-3 py-2 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-400"
        />
        <button
          type="submit"
          disabled={botonAgregarDeshabilitado}
          className={`rounded-xl px-4 py-2 font-medium transition
            ${
              botonAgregarDeshabilitado
                ? "bg-zinc-300 text-zinc-500 cursor-not-allowed"
                : "bg-black text-white hover:bg-zinc-800 active:scale-[0.99]"
            }`}
        >
          Agregar
        </button>
      </form>

      {/* Import / Export */}
      <BotonesImportExport
        tipo="proveedores"
        data={proveedores}
        onImportar={setProveedores} // El hijo envía un actualizador funcional
      />

      {/* Filtro */}
      <div>
        <input
          type="text"
          placeholder="Filtrar por nombre, email o teléfono"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="w-full rounded-xl px-3 py-2 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-400"
        />
      </div>

      {/* Listado */}
      <ul className="space-y-2">
        {proveedoresPaginados.map((p) => (
          <li
            key={p.id}
            className="flex items-center justify-between gap-3 bg-white dark:bg-zinc-900 border border-zinc-200 rounded-2xl px-4 py-3"
          >
            <div className="min-w-0">
              <div className="font-semibold truncate">{p.nombre}</div>
              <div className="text-sm text-zinc-600 truncate">
                {p.email} — {p.telefono}
              </div>
            </div>
            <button
              onClick={() => handleEliminar(p.id)}
              className="rounded-xl px-3 py-2 text-sm bg-red-600 text-white hover:bg-red-700 transition"
            >
              Eliminar
            </button>
          </li>
        ))}

        {proveedoresPaginados.length === 0 && (
          <li className="text-zinc-500 italic">No hay resultados.</li>
        )}
      </ul>

      {/* Paginación */}
      <div className="flex flex-wrap items-center gap-2">
        {Array.from({ length: totalPaginas }, (_, i) => {
          const page = i + 1;
          const activo = paginaActual === page;
          return (
            <button
              key={page}
              onClick={() => setPaginaActual(page)}
              disabled={activo}
              className={`px-3 py-1.5 rounded-lg border transition
                ${
                  activo
                    ? "border-black bg-black text-white cursor-default"
                    : "border-zinc-300 hover:bg-zinc-100"
                }`}
              aria-current={activo ? "page" : undefined}
            >
              {page}
            </button>
          );
        })}
      </div>
    </div>
  );
}
