"use client";

import { useState, type SyntheticEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, User } from "lucide-react";

export default function LoginPage() {
    const router = useRouter();

    const [usuario, setUsuario] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [mostrarPassword, setMostrarPassword] = useState(false);

    function handleLogin(event: SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");

        // Credenciales provisionales para pruebas locales.
        if (usuario === "admin" && password === "demo-local") {
            sessionStorage.setItem("admin_session", "true");
            router.replace("/admin/divisa");
            return;
        }

        setError("Usuario o contraseña incorrectos.");
    }

    return (
        <div className="login-page flex flex-1 items-center justify-center bg-gray-100 p-3">
            <div
                className="w-full max-w-6xl min-h-[560px] bg-white rounded-2xl
                           shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2
                           border border-gray-200"
            >
                <div className="flex flex-col justify-center p-8 md:px-12 md:py-10 lg:px-14 lg:py-12">
                    <h1 className="text-3xl lg:text-4xl font-bold text-center text-[#DD3B37]">
                        De Moya Group &amp; Asociados
                    </h1>

                    <p className="text-gray-500 text-center mt-2 mb-10 text-lg">
                        Inicia sesión en tu cuenta
                    </p>

                    {error && (
                        <div
                            role="alert"
                            className="bg-red-100 text-red-700 p-3 rounded-lg mb-5 text-center"
                        >
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div
                            className="border border-gray-300 rounded-xl px-4 py-3
                                       focus-within:border-[#DD3B37] focus-within:ring-1
                                       focus-within:ring-[#DD3B37]"
                        >
                            <label
                                htmlFor="usuario"
                                className="text-sm font-medium text-gray-500"
                            >
                                Usuario
                            </label>

                            <div className="flex items-center gap-3 mt-1">
                                <User size={21} className="shrink-0 text-gray-400" />

                                <input
                                    id="usuario"
                                    name="usuario"
                                    type="text"
                                    value={usuario}
                                    onChange={(event) => setUsuario(event.currentTarget.value)}
                                    placeholder="Ingrese su usuario"
                                    autoComplete="username"
                                    className="w-full min-w-0 outline-none text-gray-800 bg-transparent text-lg"
                                    required
                                />
                            </div>
                        </div>

                        <div
                            className="border border-gray-300 rounded-xl px-4 py-3
                                       focus-within:border-[#DD3B37] focus-within:ring-1
                                       focus-within:ring-[#DD3B37]"
                        >
                            <label
                                htmlFor="password"
                                className="text-sm font-medium text-gray-500"
                            >
                                Contraseña
                            </label>

                            <div className="flex items-center gap-3 mt-1">
                                <LockKeyhole size={21} className="shrink-0 text-gray-400" />

                                <input
                                    id="password"
                                    name="password"
                                    type={mostrarPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(event) => setPassword(event.currentTarget.value)}
                                    placeholder="Ingrese su contraseña"
                                    autoComplete="current-password"
                                    className="w-full min-w-0 outline-none text-gray-800 bg-transparent text-lg"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setMostrarPassword((visible) => !visible)}
                                    aria-label={
                                        mostrarPassword
                                            ? "Ocultar contraseña"
                                            : "Mostrar contraseña"
                                    }
                                    className="shrink-0 cursor-pointer text-gray-500 hover:text-[#DD3B37]"
                                >
                                    {mostrarPassword ? <EyeOff size={23} /> : <Eye size={23} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex justify-center pt-2">
                            <button
                                type="submit"
                                className="w-full max-w-[280px] bg-[#DD3B37] hover:bg-[#A2241C]
                                           text-white py-4 rounded-xl font-bold text-lg
                                           shadow-md transition cursor-pointer"
                            >
                                Iniciar sesión
                            </button>
                        </div>
                    </form>

                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 text-gray-500
                                   hover:text-[#DD3B37] mt-8 transition"
                    >
                        <ArrowLeft size={18} />
                        Volver a la página principal
                    </Link>

                    <div className="flex items-center justify-center gap-2 mt-10">
                        <span className="w-2 h-2 rounded-full bg-[#A2241C]" />
                        <p className="text-sm text-gray-500">Sistema administrativo</p>
                    </div>
                </div>

                <div className="hidden md:flex items-center justify-center bg-[linear-gradient(180deg,#de3933_0%,#ffffff_100%)] border-l border-gray-200 p-12">
                    <div className="relative h-[250px] w-full max-w-[250px]">
                        <Image
                            src="/De-Moya-Group-Logo.png"
                            alt="Logo de De Moya Group"
                            fill
                            sizes="(min-width: 768px) 420px, 0px"
                            className="object-contain"
                        />
                    </div>
                </div>
            </div>

            <style>{`
                body:has(> main > .login-page) {
                    height: 100dvh;
                    min-height: 0;
                }

                body > main:has(> .login-page) {
                    display: flex;
                    flex-direction: column;
                    min-height: 0;
                    overflow-y: auto;
                }

                body > main > .login-page {
                    flex-shrink: 0;
                }
            `}</style>
        </div>
    );
}