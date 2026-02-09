export default function Loading() {
  return (
    <div className="flex h-[80vh] flex-col items-center justify-center gap-6 text-center">
      {/* Spinner */}
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-neutral-800 border-t-transparent" />
      </div>

      {/* Texto */}
      <div className="space-y-2">
        <h2 className="text-lg font-medium text-neutral-200">Cargando restaurante...</h2>
        <p className="text-sm text-neutral-500">
          Espera un momento mientras traemos la información 🍽️
        </p>
      </div>

      {/* Barra animada estilo Next.js */}
      <div className="relative h-1.5 w-56 overflow-hidden rounded-full bg-neutral-800">
        <div className="absolute inset-0 animate-[loading-bar_1.5s_infinite] bg-gradient-to-r from-neutral-400 via-white to-neutral-400" />
      </div>
    </div>
  );
}
