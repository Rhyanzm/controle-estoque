export interface InventoryItem {
  _id: string;
  sku: string;
  name: string;
  currentQuantity: number;
  minStock: number;
  createdBy: string;
  createdAt: string;
}

export interface TransactionPayload {
  itemId: string;
  type: 'IN' | 'OUT';
  quantity: number;
  user: string; // Colaborador
  destinationOs?: string;
  lot?: string;
  qualityObs?: string;
  isAdminOverride?: boolean;
}

export interface TransactionLog extends TransactionPayload {
  id: string;
  itemName: string;
  timestamp: string;
}