import React from 'react';

export default function TransactionHistory({ logs }: any) {
  return (
    <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#f9f9f9', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2 style={{ color: '#333', fontSize: '20px', marginBottom: '20px' }}>Histórico de Movimentações</h2>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', color: '#000' }}>
        <thead>
          <tr style={{ backgroundColor: '#e0e0e0' }}>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Data</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Responsável</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Item</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Tipo</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Qtd</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((l: any) => (
            <tr key={l.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px', border: '1px solid #eee' }}>{new Date(l.timestamp).toLocaleString()}</td>
              <td style={{ padding: '10px', border: '1px solid #eee' }}>{l.user}</td>
              <td style={{ padding: '10px', border: '1px solid #eee' }}>{l.itemName}</td>
              <td style={{ padding: '10px', border: '1px solid #eee', color: l.type === 'IN' ? 'green' : 'red', fontWeight: 'bold' }}>
                {l.type}
              </td>
              <td style={{ padding: '10px', border: '1px solid #eee' }}>{l.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}