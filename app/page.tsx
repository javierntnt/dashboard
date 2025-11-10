import Image from "next/image";

export default function Home() {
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
              Interfaz demo conectada con Supabase
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <a
            href="https://dashboard-sigma-nine-45.vercel.app/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-95 transition"
          >
            Iniciar sesión
          </a>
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
                Supabase. Puedes usar el botón "Iniciar sesión" para probar el
                login de la página real.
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

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-black/[.06] dark:border-white/[.06] bg-zinc-50 dark:bg-zinc-800">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Usuarios
              </div>
              <div className="mt-2 text-2xl font-semibold text-black dark:text-zinc-50">
                1,234
              </div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Última hora
              </div>
            </div>

            <div className="p-4 rounded-xl border border-black/[.06] dark:border-white/[.06] bg-zinc-50 dark:bg-zinc-800">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Sesiones
              </div>
              <div className="mt-2 text-2xl font-semibold text-black dark:text-zinc-50">
                3,987
              </div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Hoy
              </div>
            </div>

            <div className="p-4 rounded-xl border border-black/[.06] dark:border-white/[.06] bg-zinc-50 dark:bg-zinc-800">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Ingresos
              </div>
              <div className="mt-2 text-2xl font-semibold text-black dark:text-zinc-50">
                $4,560
              </div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Últimos 7 días
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="prose dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300">
              <p>
                Este panel es una maqueta creativa que representa métricas y
                acceso a una implementación con Supabase. Para probar el flujo de
                autenticación, usa el enlace de login:
                <br />
                <a
                  href="https://dashboard-sigma-nine-45.vercel.app/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground dark:text-amber-300"
                >
                  https://dashboard-sigma-nine-45.vercel.app/login
                </a>
              </p>
            </div>

            <div className="flex gap-3">
              <a
                href="https://dashboard-sigma-nine-45.vercel.app/login"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
              >
                Ir al login
              </a>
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
    </div>
  );
}
