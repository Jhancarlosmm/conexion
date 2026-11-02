import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { Product } from '../../../core/models/product.interface';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-catalog-page',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './catalog-page.component.html',
  styleUrls: ['./catalog-page.component.css']
})
export class CatalogPageComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  loading = true;
  activeFilter = 'Todos';

  filters = ['Todos', 'Camisas', 'Pantalones', 'Vestidos', 'Chaquetas', 'Accesorios'];

  brandValues = [
    { title: 'Sostenibilidad Ética', text: 'Materiales 100% orgánicos de origen certificado.' },
    { title: 'Ediciones Exclusivas', text: 'Producciones limitadas a 50 piezas por diseño.' },
    { title: 'Envío Global Privado', text: 'Entrega express asegurada con empaque exclusivo.' }
  ];

  featuredLooks = [
    {
      tag: 'Look 01',
      title: 'Minimalismo Estructurado',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
      description: 'Abrigo en lana merino ligera y un ajuste preciso para una presencia sobria.'
    },
    {
      tag: 'Look 02',
      title: 'Tonos Tierra & Seda',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
      description: 'Vestido midi de seda natural y accesorios de piel para un estilo cálido.'
    },
    {
      tag: 'Look 03',
      title: 'Elegancia Sobria',
      image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1200&q=80',
      description: 'Capa fluida y siluetas impecables para una mirada de alta costura.'
    }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(list => {
      this.products = list;
      this.filteredProducts = list;
      this.loading = false;
    });
  }

  applyFilter(filter: string): void {
    this.activeFilter = filter;
    this.filteredProducts = filter === 'Todos' ? this.products : this.products.filter(product => product.categoria === filter);
  }
}
