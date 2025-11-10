"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "@/Lib/SupaBaseCliente";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        // ✅ Usuario logueado, seguimos con la página
        setLoading(false);
      } else {
        // ❌ No hay usuario logueado → redirige a login
        router.push("/user");
      }

    };
    checkUser();
  }, [router]);
  if (loading) return <p className="text-center mt-10">Verificando
    sesión...</p>;

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage("❌ Error al iniciar sesión: " + error.message);
      return;
    }

    if (data?.user) {
      setMessage("✅ Bienvenido, sesión iniciada correctamente.");
    } else {
      setMessage("⚠️ No se encontró el usuario. Intenta de nuevo.");
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-10 p-6 border rounded-lg shadow">
      <h1 className="text-xl font-bold mb-4 text-center">Inicio de sesión</h1>

      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border p-2 rounded"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="border p-2 rounded"
        />

        <button type="submit" className="bg-green-600 text-white p-2 rounded">
          Iniciar sesión
        </button>
      </form>

      {message && <p className="mt-4 text-center">{message}</p>}
      {/* 🔗 Enlace a la página de registro */}
      <p className="mt-4 text-center">
        ¿No tienes cuenta?{" "}
        <button
          onClick={() => router.push("/register")}
          className="text-blue-600 underline"
        >
          Regístrate aquí
        </button>
      </p>
    </div>
  );
}