'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const InventoryContext = createContext<any>(null);

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState([]);
  const [logs, setLogs] = useState([]);

  // Carrega do localStorage ao iniciar
  useEffect(() => {
    setItems(JSON.parse(localStorage.getItem('items') || '[]'));
    setLogs(JSON.parse(localStorage.getItem('logs') || '[]'));
  }, []);

  const saveInventory = (newItems: any, newLogs: any) => {
    setItems(newItems);
    setLogs(newLogs);
    localStorage.setItem('items', JSON.stringify(newItems));
    localStorage.setItem('logs', JSON.stringify(newLogs));
  };

  return (
    <InventoryContext.Provider value={{ items, logs, saveInventory }}>
      {children}
    </InventoryContext.Provider>
  );
}

export const useInventory = () => useContext(InventoryContext);