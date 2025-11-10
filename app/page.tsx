'use client';
import React, {  useState } from "react";
import Image from "next/image";

export default function Home() {
  const [showModal, setShowModal] = useState(false);

  // Datos de ejemplo / placeholders — reemplaza con tu contenido
  const DETAILS = {
    lugar: "Fue creado en Colombia, ciudad Bogota DC",
    quien: " Autor Javier Alejandro Torres",
    github: "https://github.com/javierntnt/dashboard",
    supabase: "https://supabase.com/dashboard/project/mtdxmesovpliyrewtmwx"
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-black dark:to-zinc-900 font-sans">
      <header className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="/next.svg"
            alt="Next.js"
            width={48}
            height={10}
            className="dark:invert"
          />
          <div>
            <h1 className="text-xl font-semibold text-black dark:text-zinc-50">
              Dashboard — Javier Alejandro Torres
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Interfaz demo conectada con Supabase y vercel
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          {/* Botón ahora abre un modal donde puedes dejar los detalles a completar */}
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-95 transition"
            aria-haspopup="dialog"
            aria-expanded={showModal}
          >
            Iniciar sesión
          </button>

          <a
            href="https://supabase.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block px-3 py-2 rounded-lg border border-black/[.08] dark:border-white/[.12] text-sm text-zinc-700 dark:text-zinc-300"
          >
            Sobre Supabase
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pb-16">
        <section className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-black dark:text-zinc-50">
                Bienvenido, soy Javier Alejandro Torres
              </h2>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400 max-w-xl">
                Este es un dashboard demostrativo creado con una integración a
                Supabase y vercel. Puedes usar el botón "Iniciar sesión" para ver los
                detalles del proyecto (lugar, autor, GitHub y enlace a Supabase).
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-sm text-zinc-500 dark:text-zinc-400">
                Estado:
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-green-100 dark:bg-green-900/40 px-3 py-1 text-sm font-medium text-green-700 dark:text-green-300">
                Conectado a Supabase
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="prose dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300">
              <p>
                Este panel es una maqueta creativa que representa métricas y
                acceso a una implementación con Supabase. Para probar el flujo de
                autenticación usa el botón "Iniciar sesión" (abre modal con los
                detalles a completar).
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
              >
                Ir al login
              </button>
              <a
                href="https://github.com/supabase/supabase"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/[.08] px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300"
              >
                Repositorio Supabase
              </a>
            </div>
          </div>
        </section>

        <footer className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Diseñado y creado por Javier Alejandro Torres • Demo con Supabase
        </footer>
      </main>

      {/* Modal simple con placeholders — edita DETAILS para completar la info */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-black dark:text-zinc-50">
                  Detalles del proyecto
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Completa estos campos directamente en el código cuando quieras.
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-zinc-500 dark:text-zinc-300 hover:text-zinc-700"
                aria-label="Cerrar modal"
              >
                ×
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4">
              <div className="p-4 rounded-md bg-zinc-50 dark:bg-zinc-800">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Dónde fue hecho</div>
                <div className="mt-1 text-sm text-black dark:text-zinc-50">{DETAILS.lugar}</div>
              </div>

              <div className="p-4 rounded-md bg-zinc-50 dark:bg-zinc-800">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Quién lo creó</div>
                <div className="mt-1 text-sm text-black dark:text-zinc-50">{DETAILS.quien}</div>
              </div>

              <div className="p-4 rounded-md bg-zinc-50 dark:bg-zinc-800">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">GitHub (repositorio)</div>
                <div className="mt-1 text-sm">
                  <a
                    href={DETAILS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground dark:text-amber-300 underline"
                  >
                    {DETAILS.github}
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-md bg-zinc-50 dark:bg-zinc-800">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Link Supabase</div>
                <div className="mt-1 text-sm">
                  <a
                    href={DETAILS.supabase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground dark:text-amber-300 underline"
                  >
                    {DETAILS.supabase}
                  </a>
                </div>
              </div>

              <div className="flex gap-3 justify-end">
                <a
                  href="https://dashboard-sigma-nine-45.vercel.app/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
                >
                  Abrir login real
                </a>
                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-full border px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
