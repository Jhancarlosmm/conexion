import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Product } from '../models/product.interface';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private mockProducts: Product[] = [
    {
      id: 1,
      referencia: 'CAM-001',
      nombre: 'Camisa Oxford Clásica',
      descripcion: 'Camisa de corte regular ideal para uso formal o casual.',
      precio: 89900,
      tallasDisponibles: ['S', 'M', 'L', 'XL'],
      tipoTela: 'Algodón',
      colores: ['Blanco', 'Celeste', 'Negro'],
      diseno: 'Liso',
      categoria: 'Camisas',
      imagenUrl: 'https://picsum.photos/seed/camisa1/400/500',
      stock: 25
    },
    {
      id: 2,
      referencia: 'PAN-014',
      nombre: 'Pantalón Denim Slim Fit',
      descripcion: 'Pantalón de mezclilla con corte ajustado y alta durabilidad.',
      precio: 129900,
      tallasDisponibles: ['S', 'M', 'L'],
      tipoTela: 'Denim',
      colores: ['Azul', 'Negro'],
      diseno: 'Liso',
      categoria: 'Pantalones',
      imagenUrl: 'https://picsum.photos/seed/pantalon1/400/500',
      stock: 15
    },
    {
      id: 3,
      referencia: 'VES-007',
      nombre: 'Vestido Floral Verano',
      descripcion: 'Vestido ligero con estampado floral, perfecto para clima cálido.',
      precio: 149900,
      tallasDisponibles: ['XS', 'S', 'M'],
      tipoTela: 'Lino',
      colores: ['Amarillo', 'Rosado'],
      diseno: 'Estampado floral',
      categoria: 'Vestidos',
      imagenUrl: 'https://picsum.photos/seed/vestido1/400/500',
      stock: 10
    },
    {
      id: 4,
      referencia: 'CHA-022',
      nombre: 'Chaqueta de Cuero Biker',
      descripcion: 'Chaqueta estilo motociclista con cierres metálicos.',
      precio: 349900,
      tallasDisponibles: ['M', 'L', 'XL', 'XXL'],
      tipoTela: 'Poliéster',
      colores: ['Negro', 'Café'],
      diseno: 'Liso',
      categoria: 'Chaquetas',
      imagenUrl: 'https://picsum.photos/seed/chaqueta1/400/500',
      stock: 8
    },
    {
      id: 5,
      referencia: 'ACC-005',
      nombre: 'Bufanda de Lana Escocesa',
      descripcion: 'Bufanda tejida con diseño a cuadros, ideal para invierno.',
      precio: 59900,
      tallasDisponibles: ['S', 'M', 'L'],
      tipoTela: 'Lana',
      colores: ['Rojo', 'Verde', 'Negro'],
      diseno: 'Cuadros escoceses',
      categoria: 'Accesorios',
      imagenUrl: 'https://picsum.photos/seed/accesorio1/400/500',
      stock: 30
    }
  ];

  constructor() { }

  /**
   * Obtiene todos los productos del catálogo.
   * Simula una llamada HTTP con un pequeño delay.
   */
  getProducts(): Observable<Product[]> {
    return of(this.mockProducts).pipe(delay(300));
  }

  /**
   * Obtiene un producto por su ID.
   * Útil para vistas de detalle o validaciones en el carrito.
   */
  getProductById(id: number): Observable<Product | undefined> {
    const product = this.mockProducts.find(p => p.id === id);
    return of(product).pipe(delay(150));
  }

  /**
   * Devuelve la lista de valores únicos de colores disponibles
   * en todo el catálogo (útil para poblar el filtro lateral).
   */
  getAvailableColors(): string[] {
    const colorsSet = new Set<string>();
    this.mockProducts.forEach(p => p.colores.forEach(c => colorsSet.add(c)));
    return Array.from(colorsSet);
  }

  /**
   * Devuelve la lista de valores únicos de tipos de tela.
   */
  getAvailableFabrics(): string[] {
    const fabricsSet = new Set<string>();
    this.mockProducts.forEach(p => fabricsSet.add(p.tipoTela));
    return Array.from(fabricsSet);
  }
}