// pages/VistaComunidades.jsx
import { useState, useEffect } from "react";
import BotonesImportExport from "../components/comunes/BotonesImportExport";

export default function VistaComunidades() {
  const [comunidades, setComunidades] = useState([]);
  const [nombre, setNombre] = useState("");
  const [direccion, setDireccion] = useState("");
  const [filtro, setFiltro] = useState("");

  const [paginaActual, setPaginaActual] = useState(1);
  const comunidadesPorPagina = 6;

  // 🔒 Evita sobreescribir localStorage antes de la carga inicial (StrictMode)
  const [inicializado, setInicializado] = useState(false);

  // Carga inicial desde localStorage (protegida)
  useEffect(() => {
    try {
      const guardadas = localStorage.getItem("comunidades");
      if (guardadas) setComunidades(JSON.parse(guardadas));
    } catch {
      localStorage.removeItem("comunidades");
    } finally {
      setInicializado(true);
    }
  }, []);

  // Persistencia en localStorage (solo tras carga inicial)
  useEffect(() => {
    if (!inicializado) return;
    localStorage.setItem("comunidades", JSON.stringify(comunidades));
  }, [comunidades, inicializado]);

  // Reset página al cambiar filtro
  useEffect(() => {
    setPaginaActual(1);
  }, [filtro]);

  const handleAgregar = (e) => {
    e.preventDefault();
    if (!nombre || !direccion) return;
    const nueva = { id: Date.now(), nombre, direccion };
    setComunidades((prev) => [nueva, ...prev]);
    setNombre("");
    setDireccion("");
  };

  const handleEliminar = (id) => {
    setComunidades((prev) => prev.filter((c) => c.id !== id));
  };

  const comunidadesFiltradas = comunidades.filter((c) =>
    `${c.nombre} ${c.direccion}`.toLowerCase().includes(filtro.toLowerCase())
  );

  const indexInicio = (paginaActual - 1) * comunidadesPorPagina;
  const indexFin = indexInicio + comunidadesPorPagina;
  const comunidadesPaginadas = comunidadesFiltradas.slice(indexInicio, indexFin);
  const totalPaginas = Math.ceil(comunidadesFiltradas.length / comunidadesPorPagina);

  const botonAgregarDeshabilitado = !nombre || !direccion;

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Comunidades</h1>

      {/* Formulario de alta */}
      <form
        onSubmit={handleAgregar}
        className="bg-white dark:bg-zinc-900 rounded-2xl shadow p-4 grid grid-cols-1 md:grid-cols-3 gap-3"
      >
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="rounded-xl px-3 py-2 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-400"
        />
        <input
          type="text"
          placeholder="Dirección"
          value={direccion}
          onChange={(e) => setDireccion(e.target.value)}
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
        tipo="comunidades"
        data={comunidades}
        onImportar={setComunidades} // el hijo envía actualizador funcional
      />

      {/* Filtro */}
      <div>
        <input
          type="text"
          placeholder="Filtrar por nombre o dirección"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="w-full rounded-xl px-3 py-2 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-400"
        />
      </div>

      {/* Listado */}
      <ul className="space-y-2">
        {comunidadesPaginadas.map((c) => (
          <li
            key={c.id}
            className="flex items-center justify-between gap-3 bg-white dark:bg-zinc-900 border border-zinc-200 rounded-2xl px-4 py-3"
          >
            <div className="min-w-0">
              <div className="font-semibold truncate">{c.nombre}</div>
              <div className="text-sm text-zinc-600 truncate">{c.direccion}</div>
            </div>
            <button
              onClick={() => handleEliminar(c.id)}
              className="rounded-xl px-3 py-2 text-sm bg-red-600 text-white hover:bg-red-700 transition"
            >
              Eliminar
            </button>
          </li>
        ))}

        {comunidadesPaginadas.length === 0 && (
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
