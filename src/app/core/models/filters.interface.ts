import { Categoria, Talla, TipoTela } from './product.interface';

export interface ProductFilters {
  categoria: Categoria | null;
  precioMin: number | null;
  precioMax: number | null;
  tallas: Talla[];
  colores: string[];
  tiposTela: TipoTela[];
}

export const FILTROS_INICIALES: ProductFilters = {
  categoria: null,
  precioMin: null,
  precioMax: null,
  tallas: [],
  colores: [],
  tiposTela: []
};