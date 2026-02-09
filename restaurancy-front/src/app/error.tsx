"use client";

import Link from "next/link";
import {useState} from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & {digest?: string};
  reset: () => void;
}) {
  const [isShaking, setIsShaking] = useState(false);

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-4 text-center">
      {/* Fondo con gradiente animado sutil */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800/50 via-neutral-950 to-neutral-950 opacity-50" />

      {/* Icono animado flotante */}
      <div className="animate-float relative mb-8">
        <div className="absolute -inset-8 animate-pulse rounded-full bg-yellow-500/10 blur-2xl" />
        <button
          className={`relative flex h-32 w-32 cursor-pointer items-center justify-center rounded-full border-2 border-neutral-800 bg-neutral-900 shadow-[0_0_40px_-10px_rgba(234,179,8,0.3)] transition-transform hover:scale-105 ${isShaking ? "animate-shake" : ""}`}
          type="button"
          onClick={triggerShake}
        >
          <span className="text-6xl drop-shadow-lg filter">🍳</span>
          <div className="absolute -top-2 -right-2 animate-bounce rounded-full bg-red-500 px-2 py-1 text-xs font-bold text-white shadow-lg">
            Oops!
          </div>
        </button>
      </div>

      {/* Contenido con entrada animada */}
      <div className="animate-fade-in-up max-w-lg space-y-6" style={{animationDelay: "0.2s"}}>
        <h2 className="bg-gradient-to-r from-yellow-200 to-yellow-500 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent">
          ¡Se nos quemó la comida!
        </h2>
        <p className="text-lg leading-relaxed text-neutral-400">
          Algo salió mal en nuestra cocina digital. <br />
          <span className="text-sm text-neutral-500">
            (No te preocupes, el chef ya está investigando)
          </span>
        </p>

        {/* Botones interactivos */}
        <div className="mt-8 flex flex-col justify-center gap-4 pt-4 sm:flex-row">
          <button
            className="group relative overflow-hidden rounded-full bg-yellow-500 px-8 py-3 font-bold text-black transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(234,179,8,0.4)]"
            type="button"
            onClick={() => {
              triggerShake();
              setTimeout(() => reset(), 300);
            }}
          >
            <div className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 group-hover:translate-y-0" />
            <span className="relative flex items-center gap-2">🔄 Intentar de nuevo</span>
          </button>

          <Link
            className="group rounded-full border border-neutral-700 px-8 py-3 font-medium text-neutral-300 transition-all hover:border-neutral-500 hover:bg-neutral-800 hover:text-white"
            href="/"
          >
            <span className="inline-block transition-transform group-hover:translate-x-1">
              ⬅️ Volver al menú
            </span>
          </Link>
        </div>

        {/* Detalles técnicos ocultables/discretos */}
        {error.digest && (
          <div
            className="animate-fade-in-up mt-8 border-t border-neutral-800/50 pt-8"
            style={{animationDelay: "0.5s"}}
          >
            <p
              className="cursor-help font-mono text-xs text-neutral-600 transition-colors hover:text-neutral-500"
              title="Código de error para soporte"
            >
              Error ID: {error.digest}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
