import React, { useState } from 'react';

// Adicionamos a propriedade onClose como obrigatória
export default function GlobalTransactionModal({ items, onClose, onSubmit }: any) {
  const [form, setForm] = useState({ itemId: '', quantity: 0, user: '', destinationOs: '' });
  const [type, setType] = useState('IN');

  return (
    /* O div abaixo atua como o "fundo" (backdrop) */
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50"
      onClick={onClose} // Fecha ao clicar fora
    >
      {/* O container interno precisa ter onClick={(e) => e.stopPropagation()} 
          para não fechar quando você clicar dentro do formulário */}
      <div 
        className="bg-[#1a1423] border border-purple-900 p-8 rounded-2xl w-full max-w-md shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botão X para fechar */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl font-bold"
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold text-white mb-6">Nova Movimentação</h2>
        
        <form onSubmit={(e) => { e.preventDefault(); onSubmit({ ...form, type }); }} className="space-y-4">
          <select onChange={e => setForm({...form, itemId: e.target.value})} className="w-full bg-[#251b35] border border-purple-800 p-3 rounded text-white">
            <option value="">Selecione o item...</option>
            {items.map((i: any) => <option key={i._id} value={i._id}>{i.name}</option>)}
          </select>
          <input type="text" placeholder="Responsável" onChange={e => setForm({...form, user: e.target.value})} className="w-full bg-[#251b35] border border-purple-800 p-3 rounded text-white" />
          <input type="number" placeholder="Quantidade" onChange={e => setForm({...form, quantity: Number(e.target.value)})} className="w-full bg-[#251b35] border border-purple-800 p-3 rounded text-white" />
          
          <div className="flex gap-2">
            <button type="button" onClick={() => setType('IN')} className={`flex-1 p-3 rounded ${type === 'IN' ? 'bg-purple-700' : 'bg-gray-800'}`}>Entrada</button>
            <button type="button" onClick={() => setType('OUT')} className={`flex-1 p-3 rounded ${type === 'OUT' ? 'bg-purple-700' : 'bg-gray-800'}`}>Saída</button>
          </div>
          
          <button type="submit" className="w-full bg-white text-black py-3 rounded font-bold hover:bg-gray-200">Confirmar</button>
        </form>
      </div>
    </div>
  );
}