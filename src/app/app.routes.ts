import { Routes } from '@angular/router';
import { CatalogPageComponent } from './features/catalog/catalog-page/catalog-page.component';
import { CartPageComponent } from './features/cart/cart-page/cart-page.component';

export const routes: Routes = [
	{ path: '', component: CatalogPageComponent },
	{ path: 'cart', component: CartPageComponent }
];
