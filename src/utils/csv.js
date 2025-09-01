export function exportarAExcel(data, nombreArchivo) {
  const encabezados = Object.keys(data[0] || {});
  const csv = [
    encabezados.join(","),
    ...data.map((fila) =>
      encabezados.map((key) => `"${fila[key] || ""}"`).join(",")
    ),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${nombreArchivo}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function importarDesdeExcel(file, camposEsperados, callback) {
  const reader = new FileReader();
  reader.onload = (event) => {
    const texto = event.target.result;
    const filas = texto
      .split("\n")
      .map((f) => f.trim())
      .filter(Boolean);

    const [cabecera, ...resto] = filas;
    const columnas = cabecera.split(",").map((c) => c.trim().toLowerCase());

    const normalizados = columnas.map((c) => c.trim().toLowerCase());

if (!camposEsperados.every((campo) => normalizados.includes(campo))) {
  alert("El archivo no tiene las columnas esperadas: " + camposEsperados.join(", "));
  return;
}


    const data = resto.map((linea) => {
      const valores = linea.split(",");
      const entrada = {};
      columnas.forEach((col, i) => {
        entrada[col] = valores[i]?.replace(/^"|"$/g, "") || "";
      });
      return entrada;
    });

    callback(data);
  };

  reader.readAsText(file);
}

