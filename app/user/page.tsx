"use client";

// 👆 Este componente se ejecuta en el navegador (cliente)
import React, { useEffect, useState } from "react";
import { supabase } from "@/Lib/SupaBaseCliente"; // ruta relativa desde app/user -> app/Lib
import { useRouter } from "next/navigation";

// 🧩 Definimos el tipo (estructura) del estudiante
interface Estudiante {
    id: string;
    nombre: string;
    correo: string;
    telefono: string | null;
}
// 🚪 Función opcional: cerrar sesión -> antes del return
const handleLogout = async () => {
    await supabase.auth.signOut();
};
export default function UsuarioPage() {
    // 🧠 Estados del formulario (tipados)
    const [estudiante, setEstudiante] = useState<Estudiante | null>(null);
    const [nombre, setNombre] = useState<string>("");
    const [telefono, setTelefono] = useState<string>("");
    const [mensaje, setMensaje] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const [message, setMessage] = useState<string | null>(null);
    const router = useRouter();
    useEffect(() => {
        const checkUser = async () => {
            const { data } = await supabase.auth.getUser();
            if (!data.user) {
                // ❌ No hay usuario logueado → redirige a login
                router.push("/login");
            } else {
                // ✅ Usuario logueado, seguimos con la página
                setLoading(false);
            }
        };
        checkUser();
    }, [router]);
    // 🚀 Cargar la información del estudiante logueado
    const fetchEstudiante = async () => {
        try {
            const {
                data: { user },
            } = await supabase.auth.getUser();

            if (!user) {
                setMensaje("⚠️ No hay usuario logueado");
                setLoading(false);
                return;
            }

            // 🔍 Buscamos el registro en la tabla estudiantes
            const { data, error } = await supabase
                .from("estudiantes")
                .select("id, nombre, correo, telefono")
                .eq("id", user.id)
                .single();

            if (error) {
                console.error("❌ Error al cargar estudiante:", error.message);
                setMensaje("❌ No se encontró el estudiante");
                setEstudiante(null);
            } else if (data) {
                setEstudiante(data as Estudiante);
                setNombre((data as Estudiante).nombre);
                setTelefono(((data as Estudiante).telefono as string) || "");
                setMensaje(null);
            }
        } catch (err) {
            console.error("❌ Error inesperado al cargar estudiante:", err);
            setMensaje("❌ Error inesperado al cargar datos");
            setEstudiante(null);
        } finally {
            setLoading(false);
        }
    };

    // ⚙️ Actualizar los datos del estudiante
    const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!estudiante) return;

        try {
            const { error } = await supabase
                .from("estudiantes")
                .update({ nombre, telefono })
                .eq("id", estudiante.id);

            if (error) {
                setMensaje("❌ Error al actualizar: " + error.message);
            } else {
                setMensaje("✅ Datos actualizados correctamente");
                await fetchEstudiante(); // 🔄 Volvemos a cargar los datos actualizados
            }
        } catch (err) {
            console.error("❌ Error inesperado al actualizar:", err);
            setMensaje("❌ Error inesperado al actualizar");
        }
    };

    useEffect(() => {
        fetchEstudiante();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (loading) return <p className="text-center">⏳ Cargando...</p>;

    // 🎨 INTERFAZ VISUAL
    return (
        <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
            <h1 className="text-2xl font-bold mb-4 text-center">Mi Perfil</h1>

            {estudiante ? (
                <form onSubmit={handleUpdate} className="flex flex-col gap-4">
                    {/* Campo de nombre */}
                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Nombre completo"
                        required
                        className="border p-2 rounded"
                    />

                    {/* Campo de teléfono */}
                    <input
                        type="text"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                        placeholder="Teléfono"
                        className="border p-2 rounded"
                    />

                    {/* Campo de solo lectura (correo) */}
                    <input
                        type="email"
                        value={estudiante.correo}
                        readOnly
                        className="border p-2 rounded bg-gray-100 text-gray-600"
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                    >
                        Guardar cambios
                    </button>
                </form>
            ) : (
                <p className="text-center text-gray-600">{mensaje}</p>
            )}

            {mensaje && (
                <p className="mt-4 text-center text-gray-700 font-medium">{mensaje}</p>
            )}
            {/* 📴 Botón para cerrar sesión, esto va en el return */}
            <button
                onClick={handleLogout}
                className="bg-gray-400 text-white p-2 rounded mt-4 w-full"
            >
                Cerrar sesión
            </button>
        </div>
    );
}
