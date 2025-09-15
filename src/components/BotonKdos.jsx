export default function BotonKdos({ children, className = "", ...props }) {
  return (
    <button
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-brand text-white 
                  hover:opacity-90 active:opacity-80 transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
