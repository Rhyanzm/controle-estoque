'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0a14] flex flex-col items-center justify-center text-white">
      <div className="text-center space-y-6 max-w-2xl p-8 bg-[#1a1423] rounded-3xl border border-purple-900 shadow-2xl">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-white bg-clip-text text-transparent">
          Controle de Estoque Pro
        </h1>
        <p className="text-gray-400">Sistema otimizado para gestão inteligente e rastreabilidade total.</p>
        <div className="flex gap-4 justify-center">
          <Link href="/estoque" className="bg-purple-700 hover:bg-purple-600 px-8 py-3 rounded-xl font-bold transition">Entrar no Estoque</Link>
          <Link href="/historico" className="border border-purple-700 hover:bg-purple-900 px-8 py-3 rounded-xl font-bold transition">Ver Histórico</Link>
        </div>
      </div>
    </main>
  );
}