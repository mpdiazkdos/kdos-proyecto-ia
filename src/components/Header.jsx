import BotonKdos from "./BotonKdos";

export default function Header({ titulo = "Panel Kdos" }) {
  return (
    <header className="w-full bg-white border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-brand">{titulo}</h1>
        <div className="flex items-center gap-2">
          <BotonKdos>Nuevo</BotonKdos>
          <BotonKdos className="bg-white text-brand border border-brand hover:bg-brand hover:text-white">
            Exportar
          </BotonKdos>
        </div>
      </div>
    </header>
  );
}
