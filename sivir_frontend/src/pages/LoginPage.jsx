// src/pages/LoginPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import '../styles/globals.css'

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Preencha e-mail e senha.");
      return;
    }

    try {
      setLoading(true);

      // SE VOCÊ AINDA NÃO QUER LOGIN REAL, VAI DIRETO PARA O MENU
      navigate("/menu", { replace: true });

      // Se quiser ativar login real depois, volte a usar o fetch abaixo:
      /*
      const res = await fetch("http://127.0.0.1:8000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) throw new Error("Falha no login");
      const data = await res.json();
      localStorage.setItem("sivir_token", data.access_token);
      navigate("/menu", { replace: true });
      */
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <div className="w-full max-w-md bg-[#161616] border border-zinc-800 rounded-2xl p-8 shadow-xl">
        
        <h1 className="text-4xl font-extrabold text-center">SIVIR</h1>
        <p className="text-center text-zinc-400 mt-1">
          Sistema de Monitoramento de Rede
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 mt-8">
          
          {error && (
            <div className="text-sm text-red-400 bg-red-950/30 border border-red-900 px-3 py-2 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="text-sm text-zinc-300">E-mail</label>
            <input
              type="email"
              className="mt-1 w-full rounded-xl bg-[#0f0f0f] border border-zinc-700 px-4 py-2.5 outline-none focus:ring-2 focus:ring-purple-600"
              placeholder="seu.email@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm text-zinc-300">Senha</label>
            <input
              type="password"
              className="mt-1 w-full rounded-xl bg-[#0f0f0f] border border-zinc-700 px-4 py-2.5 outline-none focus:ring-2 focus:ring-purple-600"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button disabled={loading} className="w-full rounded-xl py-2.5 font-semibold bg-white text-black hover:opacity-90 disabled:opacity-60 transition">{loading?"Entrando…":"Entrar"}</button>
        </form>

        <p className="text-center text-sm text-zinc-400 mt-6">
          Não possui conta?{" "}
          <Link to="/cadastro" className="text-purple-300 hover:text-purple-100 underline">
            Criar agora
          </Link>
        </p>

        <p className="text-center text-xs text-zinc-600 mt-8">
          © {new Date().getFullYear()} SIVIR — Todos os direitos reservados
        </p>

      </div>
    </div>
  );
}

