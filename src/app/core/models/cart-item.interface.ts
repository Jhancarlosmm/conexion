import { Product } from './product.interface';

export interface CartItem {
  product: Product;
  cantidad: number;
  tallaSeleccionada: string;
  colorSeleccionado: string;
}