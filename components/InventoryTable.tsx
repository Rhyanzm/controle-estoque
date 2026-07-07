import React from 'react';
import { InventoryItem } from '../types/inventory';

interface Props {
  items: InventoryItem[];
  itemTiers?: Record<string, number>;
  onAction: () => void;
}

export default function InventoryTable({ items, itemTiers = {}, onAction }: Props) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-700 font-semibold">
          <tr>
            <th className="px-6 py-4">Item (SKU / Nome)</th>
            <th className="px-6 py-4">Estoque Atual</th>
            <th className="px-6 py-4">Mínimo</th>
            <th className="px-6 py-4 text-center">Curva (Tier)</th>
            <th className="px-6 py-4">Registro de Criação</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {items.map((item) => {
            const isLowStock = item.currentQuantity < item.minStock;
            const tier = itemTiers[item._id] || 1;

            return (
              <tr key={item._id} className={`hover:bg-gray-50 transition-colors ${isLowStock ? 'bg-red-50' : ''}`}>
                <td className="px-6 py-4">
                  <div className="font-mono text-xs text-gray-500 mb-1">{item.sku}</div>
                  <div className="font-medium text-gray-900">{item.name}</div>
                </td>
                <td className={`px-6 py-4 font-bold text-lg ${isLowStock ? 'text-red-600' : 'text-green-600'}`}>
                  {item.currentQuantity}
                  {isLowStock && <span className="ml-2 px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">Abaixo Mín.</span>}
                </td>
                <td className="px-6 py-4 text-gray-500">{item.minStock}</td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    tier === 5 ? 'bg-purple-100 text-purple-800' : 
                    tier >= 3 ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-600'
                  }`}>
                    Tier {tier}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs text-gray-500">
                  <div>Criado por: <strong>{item.createdBy}</strong></div>
                  <div>Em: {new Date(item.createdAt).toLocaleDateString('pt-BR')}</div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}