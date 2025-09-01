import { exportarAExcel, importarDesdeExcel } from "../../utils/csv";

export default function BotonesImportExport({ tipo, data, onImportar }) {
  const camposPorTipo = {
    propietarios: ["nombre", "email", "telefono"],
    proveedores: ["nombre", "email", "telefono"],
    comunidades: ["nombre", "direccion"],
    inbox: ["titulo", "descripcion", "comunidad", "estado", "fecha"],
  };

  const handleExportar = () => {
    if (!data || data.length === 0) {
      alert("No hay datos para exportar.");
      return;
    }
    exportarAExcel(data, tipo);
  };

  const handleImportar = (e) => {
    const file = e.target.files[0];
    if (file) {
      importarDesdeExcel(file, camposPorTipo[tipo], (importados) => {
        const normalizados = importados.map((item) => ({
          id: Date.now() + Math.random(),
          ...item,
        }));
        onImportar((prev) => [...normalizados, ...prev]);
      });
    }
    e.target.value = ""; // Reset input file
  };

  return (
    <div className="flex gap-3 my-2">
      <button
        onClick={handleExportar}
        className="bg-black text-white px-4 py-2 rounded hover:bg-zinc-800"
      >
        Exportar CSV
      </button>

      <label className="bg-zinc-200 text-black px-4 py-2 rounded cursor-pointer hover:bg-zinc-300">
        Importar CSV
        <input
          type="file"
          accept=".csv"
          onChange={handleImportar}
          className="hidden"
        />
      </label>
    </div>
  );
}
