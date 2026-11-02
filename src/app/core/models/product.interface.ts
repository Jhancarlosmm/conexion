export type Categoria = 'Camisas' | 'Pantalones' | 'Vestidos' | 'Chaquetas' | 'Accesorios';
export type Talla = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
export type TipoTela = 'Algodón' | 'Lino' | 'Poliéster' | 'Denim' | 'Lana' | 'Seda';

export interface Product {
  id: number;
  referencia: string;        // SKU interno
  nombre: string;             // Nombre/modelo de la prenda
  descripcion?: string;
  precio: number;
  tallasDisponibles: Talla[];
  tipoTela: TipoTela;
  colores: string[];          // Ej: ['Negro', 'Blanco', 'Azul']
  diseno: string;             // Ej: 'Rayas', 'Liso', 'Estampado floral'
  categoria: Categoria;
  imagenUrl: string;
  stock?: number;
}