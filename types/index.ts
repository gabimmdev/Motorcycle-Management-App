export interface Moto {
  id: string;
  brand: string;
  model: string;
  year: number;
  mileage: number;
  color: string;
  price: number;
  status: 'available' | 'unavailable';
  description?: string;
  imageUrl?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

export type Language = 'pt' | 'es';
export type Theme = 'light' | 'dark';
