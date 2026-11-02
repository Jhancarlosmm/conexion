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
  loading = true;
  storyTitle = 'Nuestra historia en cada prenda';
  storyText = 'Cada pieza nace de la idea de unir estilo, comodidad y una narrativa que perdura. Creamos colecciones pensadas para quienes quieren vestir con identidad y recordar el origen de cada elección.';
  reviews = [
    {
      author: 'Sofía R.',
      role: 'Cliente fiel',
      quote: 'La colección transmite una historia muy especial; cada prenda se siente cuidada y con personalidad.'
    },
    {
      author: 'Mateo L.',
      role: 'Diseñador visual',
      quote: 'Encontré una propuesta elegante, moderna y con un enfoque muy humano en cada detalle.'
    }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(list => {
      this.products = list;
      this.loading = false;
    });
  }
}
