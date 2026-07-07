import React, { useState } from 'react';
import { InventoryItem } from '../types/inventory';

interface Props {
  onClose: () => void;
  onSubmit: (newItem: Omit<InventoryItem, '_id' | 'tier' | 'createdAt' | 'createdBy'>) => void;
}

export default function CreateItemModal({ onClose, onSubmit }: Props) {
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [minStock, setMinStock] = useState<number | ''>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sku || !name || minStock === '') return;

    onSubmit({
      sku,
      name,
      currentQuantity: 0, // Todo item novo nasce zerado
      minStock: Number(minStock),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Cadastrar Novo Item</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">SKU / Código</label>
            <input 
              type="text" required
              value={sku} onChange={(e) => setSku(e.target.value.toUpperCase())}
              className="w-full border border-gray-300 rounded p-2 text-gray-800 uppercase"
              placeholder="Ex: PAR-001"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Nome do Item</label>
            <input 
              type="text" required
              value={name} onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded p-2 text-gray-800"
              placeholder="Ex: Parafuso Sextavado"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Estoque Mínimo (Alerta)</label>
            <input 
              type="number" required min="1"
              value={minStock} onChange={(e) => setMinStock(Number(e.target.value))}
              className="w-full border border-gray-300 rounded p-2 text-gray-800"
              placeholder="Ex: 50"
            />
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-100 cursor-pointer">
              Cancelar
            </button>
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer">
              Salvar Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}