// pages/VistaInbox.jsx
import { useState, useEffect } from "react";
import BotonesImportExport from "../components/comunes/BotonesImportExport";

export default function VistaInbox() {
  const [incidencias, setIncidencias] = useState(() => {
  try {
    const raw = localStorage.getItem("incidencias");
    return raw ? JSON.parse(raw) : [];
  } catch {
    localStorage.removeItem("incidencias");
    return [];
  }
});

  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [comunidad, setComunidad] = useState("");
  const [filtroTexto, setFiltroTexto] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("todos");

 useEffect(() => {
  localStorage.setItem("incidencias", JSON.stringify(incidencias));
}, [incidencias]);


  // Guardar en localStorage (solo tras carga inicial)
  useEffect(() => {
    if (!inicializado) return;
    localStorage.setItem("incidencias", JSON.stringify(incidencias));
  }, [incidencias, inicializado]);

  const handleAgregar = (e) => {
    e.preventDefault();
    if (!titulo.trim()) return;

    const nueva = {
      id: Date.now(),
      titulo,
      descripcion,
      comunidad,
      estado: "pendiente",
      fecha: new Date().toISOString().split("T")[0],
    };

    setIncidencias((prev) => [nueva, ...prev]);
    setTitulo("");
    setDescripcion("");
    setComunidad("");
  };

  const handleEstado = (id, nuevoEstado) => {
    setIncidencias((prev) =>
      prev.map((i) => (i.id === id ? { ...i, estado: nuevoEstado } : i))
    );
  };

  const handleEliminar = (id) => {
    setIncidencias((prev) => prev.filter((i) => i.id !== id));
  };

  const filtradas = incidencias.filter((i) => {
    const textoCoincide = `${i.titulo} ${i.descripcion} ${i.comunidad}`
      .toLowerCase()
      .includes(filtroTexto.toLowerCase());
    const estadoCoincide = filtroEstado === "todos" || i.estado === filtroEstado;
    return textoCoincide && estadoCoincide;
  });

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Bandeja de Incidencias</h1>

      {/* Formulario de alta */}
      <form
        onSubmit={handleAgregar}
        className="bg-white dark:bg-zinc-900 rounded-2xl shadow p-4 grid grid-cols-1 md:grid-cols-3 gap-3"
      >
        <input
          type="text"
          placeholder="Título de la incidencia*"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
          className="rounded-xl px-3 py-2 border border-zinc-300"
        />
        <input
          type="text"
          placeholder="Comunidad"
          value={comunidad}
          onChange={(e) => setComunidad(e.target.value)}
          className="rounded-xl px-3 py-2 border border-zinc-300"
        />
        <textarea
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="md:col-span-3 rounded-xl px-3 py-2 border border-zinc-300"
          rows={2}
        />
        <button
          type="submit"
          className="md:col-span-3 bg-black text-white rounded-xl px-4 py-2 hover:bg-zinc-800 transition"
        >
          Agregar Incidencia
        </button>
      </form>

      {/* Import / Export */}
      <BotonesImportExport
        tipo="inbox"
        data={incidencias}
        onImportar={setIncidencias} // el hijo envía actualizador funcional
      />

      {/* Filtros */}
      <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
        <input
          type="text"
          placeholder="Buscar por texto o comunidad"
          value={filtroTexto}
          onChange={(e) => setFiltroTexto(e.target.value)}
          className="flex-1 rounded-xl px-3 py-2 border border-zinc-300 w-full"
        />
        <select
          value={filtroEstado}
          onChange={(e) => setFiltroEstado(e.target.value)}
          className="rounded-xl px-3 py-2 border border-zinc-300"
        >
          <option value="todos">Todos los estados</option>
          <option value="pendiente">Pendientes</option>
          <option value="resuelta">Resueltas</option>
          <option value="archivada">Archivadas</option>
        </select>
      </div>

      {/* Listado */}
      <ul className="space-y-2">
        {filtradas.map((i) => (
          <li
            key={i.id}
            className="bg-white dark:bg-zinc-900 border border-zinc-200 rounded-2xl p-4 space-y-1"
          >
            <div className="flex justify-between items-center">
              <div className="font-semibold">{i.titulo}</div>
              <span className="text-sm text-zinc-500">{i.fecha}</span>
            </div>
            {i.comunidad && (
              <div className="text-sm text-zinc-600 italic">
                Comunidad: {i.comunidad}
              </div>
            )}
            <div className="text-sm text-zinc-700">{i.descripcion}</div>
            <div className="flex flex-wrap gap-2 mt-2">
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  i.estado === "pendiente"
                    ? "bg-yellow-100 text-yellow-800"
                    : i.estado === "resuelta"
                    ? "bg-green-100 text-green-800"
                    : "bg-zinc-200 text-zinc-700"
                }`}
              >
                {i.estado}
              </span>
              {i.estado !== "resuelta" && (
                <button
                  onClick={() => handleEstado(i.id, "resuelta")}
                  className="text-sm px-3 py-1 rounded bg-green-600 text-white hover:bg-green-700"
                >
                  Marcar como resuelta
                </button>
              )}
              {i.estado !== "archivada" && (
                <button
                  onClick={() => handleEstado(i.id, "archivada")}
                  className="text-sm px-3 py-1 rounded bg-zinc-500 text-white hover:bg-zinc-600"
                >
                  Archivar
                </button>
              )}
              <button
                onClick={() => handleEliminar(i.id)}
                className="text-sm px-3 py-1 rounded bg-red-600 text-white hover:bg-red-700"
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}

        {filtradas.length === 0 && (
          <li className="text-zinc-500 italic">No hay incidencias.</li>
        )}
      </ul>
    </div>
  );
}
