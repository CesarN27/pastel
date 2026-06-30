"use client";

import { Lock, Mail } from "lucide-react";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });

    setLoading(false);

    if (!response.ok) {
      const body = await response.json().catch(() => null);
      setError(body?.message ?? "Credenciales inválidas.");
      return;
    }

    window.location.href = "/dashboard";
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#0A0A0A] px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-950 p-6"
      >
        <div className="mb-8">
          <p className="text-sm text-[#D4AF37]">ServicePro</p>
          <h1 className="mt-2 text-2xl font-semibold text-white">
            Iniciar sesión
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Accede al dashboard administrativo.
          </p>
        </div>

        <label className="text-sm text-zinc-300" htmlFor="email">
          Email
        </label>
        <div className="mt-2 flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-3">
          <Mail size={18} className="text-zinc-500" />
          <input
            id="email"
            name="email"
            type="email"
            defaultValue="admin@chambapasteles.com"
            required
            className="h-11 w-full bg-transparent text-sm outline-none"
          />
        </div>

        <label className="mt-5 block text-sm text-zinc-300" htmlFor="password">
          Contraseña
        </label>
        <div className="mt-2 flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-3">
          <Lock size={18} className="text-zinc-500" />
          <input
            id="password"
            name="password"
            type="password"
            defaultValue="admin12345"
            required
            className="h-11 w-full bg-transparent text-sm outline-none"
          />
        </div>

        {error && (
          <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 h-11 w-full rounded-xl bg-[#D4AF37] font-semibold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </main>
  );
}
