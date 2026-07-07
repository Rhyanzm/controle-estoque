'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SearchBar } from '@/components/SearchBar';

export default function HistoricoPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => { 
    // Lendo da chave correta: inventory_history
    setLogs(JSON.parse(localStorage.getItem('inventory_history') || '[]')); 
  }, []);

  const filtered = logs.filter(l => 
    (l.user?.toLowerCase() || '').includes(search.toLowerCase()) ||
    (l.sku?.toLowerCase() || '').includes(search.toLowerCase()) ||
    (l.destination?.toLowerCase() || '').includes(search.toLowerCase())
  );

  return (
    <main className="p-8 max-w-6xl mx-auto text-white">
      <Link href="/estoque" className="text-purple-400 mb-4 block hover:underline">← Voltar para Estoque</Link>
      <h1 className="text-3xl font-bold mb-6">Histórico de Movimentações</h1>
      <SearchBar onSearch={setSearch} />
      
      <div className="bg-[#1a1423] p-4 rounded-xl border border-purple-900 mt-4">
        {/* Cabeçalho da Tabela */}
        <div className="grid grid-cols-6 gap-4 p-4 border-b border-purple-900 text-xs text-gray-400 uppercase font-bold">
            <div>Data</div>
            <div>Responsável</div>
            <div>SKU</div>
            <div>Qtd</div>
            <div>Tipo</div>
            <div>Origem/Destino</div>
        </div>

        {filtered.map((l: any, index: number) => (
          <div key={index} className="grid grid-cols-6 gap-4 p-4 border-b border-purple-900/30 text-sm">
            <div>{l.date}</div>
            <div className="font-bold">{l.user || 'N/A'}</div>
            <div>{l.sku}</div>
            <div className="font-bold">{l.qty}</div>
            <div className={`font-bold ${l.type === 'IN' ? 'text-green-400' : 'text-red-400'}`}>
                {l.type === 'IN' ? 'ENTRADA' : 'SAÍDA'}
            </div>
            <div className="italic text-gray-400">{l.destination || '---'}</div>
          </div>
        ))}
      </div>
    </main>
  );
}