import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem } from '../models/cart-item.interface';
import { Product } from '../models/product.interface';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);

  // Observable público de solo lectura. Los componentes se suscriben aquí.
  public cartItems$: Observable<CartItem[]> = this.cartItemsSubject.asObservable();

  // Observable derivado: cantidad total de ítems (para el badge del Navbar)
  public cartCount$: Observable<number> = this.cartItems$.pipe(
    map(items => items.reduce((total, item) => total + item.cantidad, 0))
  );

  // Observable derivado: total a pagar
  public cartTotal$: Observable<number> = this.cartItems$.pipe(
    map(items => items.reduce((total, item) => total + (item.product.precio * item.cantidad), 0))
  );

  constructor() { }

  /**
   * Devuelve el snapshot actual del carrito (valor síncrono).
   * Útil dentro de este mismo servicio para calcular el próximo estado.
   */
  private getCurrentItems(): CartItem[] {
    return this.cartItemsSubject.getValue();
  }

  /**
   * Añade un producto al carrito. Si ya existe el mismo producto
   * con la misma talla y color, incrementa la cantidad en lugar
   * de crear una línea duplicada.
   */
  addToCart(product: Product, talla: string, color: string, cantidad: number = 1): void {
    const currentItems = this.getCurrentItems();

    const existingItemIndex = currentItems.findIndex(item =>
      item.product.id === product.id &&
      item.tallaSeleccionada === talla &&
      item.colorSeleccionado === color
    );

    if (existingItemIndex > -1) {
      // Ya existe: actualizamos cantidad de forma inmutable
      const updatedItems = currentItems.map((item, index) => {
        if (index === existingItemIndex) {
          return { ...item, cantidad: item.cantidad + cantidad };
        }
        return item;
      });
      this.cartItemsSubject.next(updatedItems);
    } else {
      // No existe: creamos una nueva línea
      const newItem: CartItem = {
        product,
        cantidad,
        tallaSeleccionada: talla,
        colorSeleccionado: color
      };
      this.cartItemsSubject.next([...currentItems, newItem]);
    }
  }

  /**
   * Actualiza la cantidad de un ítem específico del carrito.
   * Si la cantidad resultante es 0 o menor, elimina el ítem.
   */
  updateQuantity(productId: number, talla: string, color: string, nuevaCantidad: number): void {
    if (nuevaCantidad <= 0) {
      this.removeFromCart(productId, talla, color);
      return;
    }

    const updatedItems = this.getCurrentItems().map(item => {
      if (item.product.id === productId &&
          item.tallaSeleccionada === talla &&
          item.colorSeleccionado === color) {
        return { ...item, cantidad: nuevaCantidad };
      }
      return item;
    });

    this.cartItemsSubject.next(updatedItems);
  }

  /**
   * Elimina completamente un ítem del carrito
   * (identificado por producto + talla + color).
   */
  removeFromCart(productId: number, talla: string, color: string): void {
    const filteredItems = this.getCurrentItems().filter(item =>
      !(item.product.id === productId &&
        item.tallaSeleccionada === talla &&
        item.colorSeleccionado === color)
    );

    this.cartItemsSubject.next(filteredItems);
  }

  /**
   * Vacía el carrito por completo (ej. tras finalizar la compra).
   */
  clearCart(): void {
    this.cartItemsSubject.next([]);
  }
}