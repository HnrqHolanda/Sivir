import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import '../styles/globals.css'

export default function SignupPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
    //     e.preventDefault();
    //     setError("");
    //     if (!name || !email || !password) {
    //     setError("Preencha todos os campos.");
    //     return;
    //     }
    //     try {
    //     setLoading(true);
    // // TODO: troque a URL para seu endpoint real de cadastro
    //     const res = await fetch("http://127.0.0.1:8000/auth/register", {
    //         method: "POST",
    //         headers: { "Content-Type": "application/json" },
    //         body: JSON.stringify({ name, email, password })
    //     });
    //     if (!res.ok) {
    //         const data = await res.json().catch(() => ({}));
    //         throw new Error(data?.message || "Falha no cadastro");
    //     }
    //     // Após cadastrar, mande para o login
        
    //     } catch (err) {
    //         setError(err.message);
    //     } finally {
    //         setLoading(false);
    //     }

        navigate("/login", { replace: true });
    }


return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
            <div className="bg-zinc-900/80 backdrop-blur rounded-2xl shadow-xl border border-zinc-800 overflow-hidden">
                <div className="px-8 pt-8 pb-6 text-center">
                    <span className="text-4xl font-extrabold tracking-tight">SIVIR</span>
                    <p className="mt-2 text-zinc-400 text-sm">Criar conta</p>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
                <form onSubmit={handleSubmit} className="px-8 py-6 space-y-4">
                    {error && (
                    <div className="text-sm text-red-400 bg-red-950/30 border border-red-900 px-3 py-2 rounded-lg">{error}</div>
                    )}
                    <label className="block">
                        <span className="mb-1 block text-sm text-zinc-300">Nome</span>
                        <input className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-2.5 text-white outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700 transition" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Seu nome" />
                    </label>
                    <label className="block">
                        <span className="mb-1 block text-sm text-zinc-300">E‑mail</span>
                        <input type="email" className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-2.5 text-white outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700 transition" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="seu.email@exemplo.com" />
                    </label>
                    <label className="block">
                        <span className="mb-1 block text-sm text-zinc-300">Senha</span>
                        <input type="password" className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-2.5 text-white outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700 transition" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" />
                    </label>
                    <button disabled={loading} className="w-full rounded-xl py-2.5 font-semibold bg-white text-black hover:opacity-90 disabled:opacity-60 transition">{loading?"Cadastrando…":"Cadastrar"}</button>
                </form>
                <div className="px-8 pb-6 text-center text-sm text-zinc-400">
                    Já tem conta? <Link to="/login" className="text-zinc-200 underline underline-offset-4 hover:text-white">Entrar</Link>
                </div>
            </div>
        </div>
    </div>
    );
}