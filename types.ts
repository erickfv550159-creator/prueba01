
export enum Category {
  GENERICO = 'Genérico',
  LABORATORIO = 'Laboratorio',
  CUIDADO_PERSONAL = 'Cuidado Personal',
  BIENESTAR = 'Bienestar'
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  presentation: string;
  description: string;
  warnings: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderDetails {
  customerName: string;
  address: string;
  paymentMethod: 'Yape' | 'Efectivo';
  total: number;
}
