// pages/VistaPropietarios.jsx
import { useState, useEffect } from "react";
import BotonesImportExport from "../components/comunes/BotonesImportExport";

export default function VistaPropietarios() {
  // ✅ Carga inicial perezosa desde localStorage (sin useEffect de carga)
  const [propietarios, setPropietarios] = useState(() => {
    try {
      const raw = localStorage.getItem("propietarios");
      return raw ? JSON.parse(raw) : [];
    } catch {
      localStorage.removeItem("propietarios");
      return [];
    }
  });

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [filtro, setFiltro] = useState("");

  const [paginaActual, setPaginaActual] = useState(1);
  const propietariosPorPagina = 6;

  // ✅ ÚNICO efecto de persistencia (ya no hace falta flag inicializado)
  useEffect(() => {
    try {
      localStorage.setItem("propietarios", JSON.stringify(propietarios));
    } catch {
      // opcional: notificar falta de espacio
    }
  }, [propietarios]);

  // Volver a la primera página cuando cambia el filtro
  useEffect(() => {
    setPaginaActual(1);
  }, [filtro]);

  const handleAgregar = (e) => {
    e.preventDefault();
    if (!nombre || !email || !telefono) return;
    const nuevo = { id: Date.now(), nombre, email, telefono };
    setPropietarios((prev) => [nuevo, ...prev]);
    setNombre("");
    setEmail("");
    setTelefono("");
  };

  const handleEliminar = (id) => {
    setPropietarios((prev) => prev.filter((p) => p.id !== id));
  };

  const propietariosFiltrados = propietarios.filter((p) =>
    `${p.nombre} ${p.email} ${p.telefono}`.toLowerCase().includes(filtro.toLowerCase())
  );

  const indexInicio = (paginaActual - 1) * propietariosPorPagina;
  const indexFin = indexInicio + propietariosPorPagina;
  const propietariosPaginados = propietariosFiltrados.slice(indexInicio, indexFin);
  const totalPaginas = Math.ceil(propietariosFiltrados.length / propietariosPorPagina);
  const botonAgregarDeshabilitado = !nombre || !email || !telefono;

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Propietarios</h1>

      {/* Formulario de alta */}
      <form
        onSubmit={handleAgregar}
        className="bg-white dark:bg-zinc-900 rounded-2xl shadow p-4 grid grid-cols-1 md:grid-cols-4 gap-3"
      >
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="input input-bordered w-full rounded-xl px-3 py-2 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-400"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input input-bordered w-full rounded-xl px-3 py-2 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-400"
        />
        <input
          type="tel"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          className="input input-bordered w-full rounded-xl px-3 py-2 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-400"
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

      {/* Filtro de búsqueda */}
      <div>
        <input
          type="text"
          placeholder="Filtrar por nombre, email o teléfono"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="w-full rounded-xl px-3 py-2 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-400"
        />
      </div>

      {/* Import / Export */}
      <BotonesImportExport
        tipo="propietarios"
        data={propietarios}
        onImportar={setPropietarios} // recibe actualizador funcional del hijo
      />

      {/* Listado */}
      <ul className="space-y-2">
        {propietariosPaginados.map((p) => (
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

        {propietariosPaginados.length === 0 && (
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
