export const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-full bg-yellow-400/20 blur-3xl" />
        <div className="relative rounded-3xl border border-white/10 bg-neutral-900 p-8 shadow-2xl">
          <svg
            className="h-16 w-16 text-yellow-500"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      <h3 className="mb-3 text-2xl font-bold tracking-tight text-white">
        No se encontraron resultados
      </h3>
      <p className="mx-auto max-w-sm leading-relaxed text-neutral-400 shadow-sm">
        Lo sentimos, no pudimos encontrar ningún restaurante que coincida con tu búsqueda.
        <span className="mt-2 block font-medium text-yellow-500/80 italic">
          ¡Prueba con otro plato o nombre!
        </span>
      </p>
    </div>
  );
};
