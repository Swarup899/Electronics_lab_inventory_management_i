export interface Component {
  id: string;
  name: string;
  manufacturer: string;
  partNumber: string;
  description: string;
  quantity: number;
  location: string;
  unitPrice: number;
  datasheetLink?: string;
  category: string;
  criticalLowThreshold: number;
  createdAt: string;
  lastMovement?: string;
}

export interface InventoryMovement {
  id: string;
  componentId: string;
  type: 'inward' | 'outward';
  quantity: number;
  user: string;
  dateTime: string;
  reason: string;
  project?: string;
}

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'user';
  name?: string;
  email?: string;
}

export interface Notification {
  id: string;
  type: 'low-stock' | 'old-stock';
  componentId: string;
  componentName: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface DashboardMetrics {
  totalComponents: number;
  lowStockCount: number;
  oldStockCount: number;
  totalValue: number;
  monthlyInward: { month: string; count: number; quantity: number }[];
  monthlyOutward: { month: string; count: number; quantity: number }[];
}