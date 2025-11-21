import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  name: string;
  price: number;
  image: string;
  tag?: string; // Optional tag like 'New' or 'Sale'
}

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.page.html',
  styleUrls: ['./product-list.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ProductListPage {
  searchText: string = '';
  cart: Product[] = [];

  products: Product[] = [
  { name: 'Gaming Mouse', price: 49.99, image: 'assets/images/mouse.jpg', tag: 'New' },
  { name: 'Mechanical Keyboard', price: 89.99, image: 'assets/images/keyboard.jpg' },
  { name: 'GPU RTX 4070', price: 599.99, image: 'assets/images/gpu.png', tag: 'Sale' },
  { name: 'Gaming Headset', price: 79.99, image: 'assets/images/headset.webp' },
  { name: 'SSD 1TB', price: 129.99, image: 'assets/images/ssd.png', tag: 'New' },
  { name: 'Gaming Monitor', price: 299.99, image: 'assets/images/monitor.jpg' },
  { name: 'CPU Ryzen 9 7900X', price: 549.99, image: 'assets/images/cpu.avif' },
  { name: 'RAM 32GB', price: 159.99, image: 'assets/images/ram.webp', tag: 'Sale' }
];


  filteredProducts: Product[] = [...this.products];

  filterProducts(event: any) {
    const term = event.target.value?.toLowerCase() || '';
    this.filteredProducts = this.products.filter(p =>
      p.name.toLowerCase().includes(term)
    );
  }

  addToCart(product: Product) {
    this.cart.push(product);
    console.log(`${product.name} added to cart`, this.cart);
  }

  getCartCount(): number {
    return this.cart.length;
  }
}
