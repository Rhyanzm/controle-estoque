'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SearchBar } from '@/components/SearchBar';

export default function EstoquePage() {
  const [items, setItems] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [movement, setMovement] = useState({ sku: '', qty: 0, user: '', destination: '', type: 'IN' as 'IN' | 'OUT' });
  const [newItem, setNewItem] = useState({ name: '', sku: '', minStock: 0, currentQuantity: 0 });

  const refreshItems = () => {
    const data = JSON.parse(localStorage.getItem('inventory_items') || '[]');
    setItems(data);
  };

  useEffect(() => {
    refreshItems();
  }, []);

  const handleAddItem = () => {
    const updated = [...items, { ...newItem, _id: Date.now().toString() }];
    localStorage.setItem('inventory_items', JSON.stringify(updated));
    setItems(updated);
    setIsAddModalOpen(false);
    setNewItem({ name: '', sku: '', minStock: 0, currentQuantity: 0 });
  };

  const handleMovement = () => {
    const itemExists = items.find(i => i.sku === movement.sku || i.name === movement.sku);
    if (!itemExists) {
      alert("ERRO: Item não encontrado! Verifique se digitou o SKU ou Nome corretamente.");
      return;
    }

    const updatedItems = items.map(item => {
      if (item.sku === itemExists.sku) {
        const qtyNum = Number(movement.qty);
        return { 
          ...item, 
          currentQuantity: movement.type === 'IN' ? item.currentQuantity + qtyNum : item.currentQuantity - qtyNum 
        };
      }
      return item;
    });

    const history = JSON.parse(localStorage.getItem('inventory_history') || '[]');
    const newLog = { 
      ...movement, 
      sku: itemExists.sku, 
      qty: Number(movement.qty),
      date: new Date().toLocaleString() 
    };
    localStorage.setItem('inventory_history', JSON.stringify([...history, newLog]));

    localStorage.setItem('inventory_items', JSON.stringify(updatedItems));
    setItems(updatedItems);
    setIsModalOpen(false);
    alert(`Sucesso! Saldo do item ${itemExists.name} atualizado.`);
  };

  const filtered = items.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="p-8 max-w-6xl mx-auto text-white">
      {/* CABEÇALHO PADRONIZADO */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Estoque Geral</h1>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsAddModalOpen(true)} 
            className="bg-purple-900 px-4 py-2 rounded text-sm font-bold hover:bg-purple-800 transition"
          >
            + Cadastrar Item
          </button>
          <Link 
            href="/" 
            className="bg-[#1a1423] border border-purple-700 px-4 py-2 rounded text-sm font-bold hover:bg-purple-900 transition"
          >
            Home
          </Link>
          <Link 
            href="/historico" 
            className="bg-[#1a1423] border border-purple-700 px-4 py-2 rounded text-sm font-bold hover:bg-purple-900 transition"
          >
            Ver Histórico
          </Link>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <button onClick={() => { setMovement({ ...movement, type: 'IN' }); setIsModalOpen(true); }} className="bg-purple-700 px-6 py-2 rounded-lg font-bold hover:bg-purple-600 transition">+ Registrar Entrada</button>
        <button onClick={() => { setMovement({ ...movement, type: 'OUT' }); setIsModalOpen(true); }} className="bg-[#1a1423] border border-purple-700 px-6 py-2 rounded-lg font-bold hover:bg-purple-900 transition">- Registrar Saída</button>
      </div>

      <SearchBar onSearch={setSearch} />

      <div className="space-y-3">
        {filtered.map((item, index) => {
          const isLow = item.currentQuantity < item.minStock;
          return (
            <div key={item._id || index} className="flex items-center justify-between p-5 bg-[#1a1423] border border-purple-900 rounded-lg">
              <div className="flex-1"><span className="text-gray-400 text-xs uppercase">Código</span><div className="font-bold">{item.sku}</div></div>
              <div className="flex-1"><span className="text-gray-400 text-xs uppercase">Nome</span><div className="font-medium">{item.name}</div></div>
              <div className="flex-1"><span className="text-gray-400 text-xs uppercase">Saldo</span><div className="font-bold text-purple-400 text-xl">{item.currentQuantity}</div></div>
              <div className="flex-1"><span className="text-gray-400 text-xs uppercase">Mínimo</span><div className="font-bold">{item.minStock}</div></div>
              <div className="flex-1 text-right">
                <span className={`px-4 py-1 rounded-full text-[10px] font-bold ${isLow ? 'bg-red-900/50 text-red-200 border border-red-800' : 'bg-green-900/50 text-green-200 border border-green-800'}`}>
                  {isLow ? 'REPOSIÇÃO NECESSÁRIA' : 'SUFICIENTE'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-[#1a1423] p-6 rounded-xl border border-purple-700 w-full max-w-md space-y-3">
            <h2 className="font-bold text-lg">{movement.type === 'IN' ? 'Registrar Entrada' : 'Registrar Saída'}</h2>
            <div className="relative">
              <input
                value={movement.sku}
                placeholder="Digite para buscar item (Nome ou SKU)..."
                className="w-full p-3 bg-black rounded border border-purple-800"
                onChange={e => setMovement({ ...movement, sku: e.target.value })}
              />
              {movement.sku && !items.find(i => i.sku === movement.sku || i.name === movement.sku) && (
                <div className="absolute z-10 w-full bg-[#1a1423] border border-purple-700 mt-1 max-h-40 overflow-y-auto rounded shadow-lg">
                  {items.filter(i => i.name.toLowerCase().includes(movement.sku.toLowerCase()) || i.sku.toLowerCase().includes(movement.sku.toLowerCase())).map(i => (
                    <div key={i.sku} className="p-3 cursor-pointer hover:bg-purple-900 border-b border-purple-900/50" onClick={() => setMovement({ ...movement, sku: i.sku })}>
                      {i.name} <span className="text-gray-500 text-sm">({i.sku})</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <input type="number" placeholder="Quantidade" className="w-full p-3 bg-black rounded border border-purple-800" onChange={e => setMovement({ ...movement, qty: Number(e.target.value) })} />
            <input placeholder="Responsável" className="w-full p-3 bg-black rounded border border-purple-800" onChange={e => setMovement({ ...movement, user: e.target.value })} />
            <input placeholder="Destino/Origem" className="w-full p-3 bg-black rounded border border-purple-800" onChange={e => setMovement({ ...movement, destination: e.target.value })} />
            <div className="flex gap-2">
              <button onClick={handleMovement} className="flex-1 bg-purple-700 py-2 rounded font-bold hover:bg-purple-600 transition">Confirmar</button>
              <button onClick={() => setIsModalOpen(false)} className="flex-1 bg-gray-700 py-2 rounded font-bold hover:bg-gray-600 transition">Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-[#1a1423] p-6 rounded-xl border border-purple-700 w-full max-w-md space-y-3">
            <h2 className="font-bold text-lg">Cadastrar Novo Item</h2>
            <input placeholder="Nome" className="w-full p-3 bg-black rounded border border-purple-800" onChange={e => setNewItem({ ...newItem, name: e.target.value })} />
            <input placeholder="SKU" className="w-full p-3 bg-black rounded border border-purple-800" onChange={e => setNewItem({ ...newItem, sku: e.target.value })} />
            <input type="number" placeholder="Estoque Mínimo" className="w-full p-3 bg-black rounded border border-purple-800" onChange={e => setNewItem({ ...newItem, minStock: Number(e.target.value) })} />
            <input type="number" placeholder="Saldo Inicial" className="w-full p-3 bg-black rounded border border-purple-800" onChange={e => setNewItem({ ...newItem, currentQuantity: Number(e.target.value) })} />
            <div className="flex gap-2">
              <button onClick={handleAddItem} className="flex-1 bg-green-700 py-2 rounded font-bold hover:bg-green-600 transition">Salvar</button>
              <button onClick={() => setIsAddModalOpen(false)} className="flex-1 bg-gray-700 py-2 rounded font-bold hover:bg-gray-600 transition">Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}