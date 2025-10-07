import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

// Interfaz única con todas las propiedades opcionales
interface MenuItem {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  ingredients?: string[];
  sizes?: string[];
  flavors?: string[];
  extras?: string[];
}

type CategoryType = 'hamburguesas' | 'pizzas' | 'bebidas' | 'postres';

@Component({
  selector: 'app-menu',
  imports: [CommonModule, RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class MenuComponent {
  // Señales para el estado del menú
  protected readonly activeCategory = signal<CategoryType>('hamburguesas');
  protected readonly cartItems = signal<MenuItem[]>([]);
  
  // Datos del menú
  protected readonly menuItems = signal<Record<CategoryType, MenuItem[]>>({
    hamburguesas: [
      {
        id: 1,
        name: 'Hamburguesa Clásica',
        price: 25000,
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600',
        description: 'Carne jugosa, queso cheddar, lechuga y tomate',
        ingredients: ['Carne 200g', 'Queso cheddar', 'Lechuga', 'Tomate', 'Salsa especial']
      },
      {
        id: 2,
        name: 'Hamburguesa Doble',
        price: 35000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0TN0Gjn1Xrb2KsZlfrvEXYrIzjxmUk6g-FA&s',
        description: 'Doble carne, doble queso y panceta crocante',
        ingredients: ['Doble carne', 'Doble queso', 'Panceta', 'Cebolla caramelizada']
      },
      {
        id: 3,
        name: 'Hamburguesa BBQ',
        price: 38000,
        image: 'https://d1uz88p17r663j.cloudfront.net/original/77a0cd35f594fa70df778ab16f2dfbc9_hamburguesas_de_pollo_bbq_con_cebolla_caramelizada2.jpg',
        description: 'Carne, queso, cebolla caramelizada y salsa BBQ',
        ingredients: ['Carne 200g', 'Queso', 'Cebolla caramelizada', 'Salsa BBQ']
      },
      {
        id: 4,
        name: 'Hamburguesa Veggie',
        price: 30000,
        image: 'https://www.conasi.eu/blog/wp-content/uploads/2022/05/hamburguesa-vegana-1.jpg',
        description: 'Hamburguesa de vegetales con aguacate y lechuga',
        ingredients: ['Vegetales', 'Aguacate', 'Lechuga', 'Tomate', 'Salsa yogurt']
      }
    ],
    pizzas: [
      {
        id: 5,
        name: 'Pizza Mozzarella',
        price: 40000,
        image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=600',
        description: 'Salsa de tomate, queso mozzarella y orégano',
        ingredients: ['Masa artesanal', 'Salsa tomate', 'Mozzarella', 'Orégano']
      },
      {
        id: 6,
        name: 'Pizza Pepperoni',
        price: 50000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI0-HmskFIOzX-o3_DTZdgLshMNluWvZpwAw&s',
        description: 'Extra queso y rodajas de pepperoni',
        ingredients: ['Masa artesanal', 'Salsa tomate', 'Doble queso', 'Pepperoni']
      },
      {
        id: 7,
        name: 'Pizza Hawaiana',
        price: 48000,
        image: 'https://www.hola.com/horizon/landscape/a17cd68660e0-pizza-hawaiana-t.jpg?im=Resize=(640),type=downsize',
        description: 'Jamón, piña y extra queso mozzarella',
        ingredients: ['Masa artesanal', 'Jamón', 'Piña', 'Mozzarella', 'Salsa tomate']
      }
    ],
    bebidas: [
      {
        id: 8,
        name: 'Coca Cola',
        price: 10000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdRAddk1fz_dfuW5n6WkXw2DSP9qlU6gf9lw&s',
        description: 'Refresco clásico bien frío',
        sizes: ['500ml', '1L', '1.5L']
      },
      {
        id: 9,
        name: 'Jugo de Naranja',
        price: 12000,
        image: 'https://www.clarin.com/2022/08/21/KfHICuhUX_1200x0__1.jpg',
        description: 'Natural y recién exprimido',
        sizes: ['300ml', '500ml']
      },
      {
        id: 10,
        name: 'Batido de Fresa',
        price: 15000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlfaXLlDLT11B0FSqfAAsJfERGD7ODn4NgFA&s',
        description: 'Fresas frescas y leche batida cremosa',
        sizes: ['300ml', '500ml']
      }
    ],
    postres: [
      {
        id: 11,
        name: 'Helado',
        price: 15000,
        image: 'https://easyways.cl/storage/20210330080108helado-de-chocolate.jpg',
        description: 'Tres bochas de crema americana',
        flavors: ['Chocolate', 'Vainilla', 'Fresa', 'Dulce de Leche']
      },
      {
        id: 12,
        name: 'Brownie',
        price: 18000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKla3fUU5QCsD_mA39sf3JCn6Hf3VANGa1nQ&s',
        description: 'Brownie con nueces y chocolate caliente',
        extras: ['Helado', 'Crema chantilly', 'Sirope de chocolate']
      },
      {
        id: 13,
        name: 'Tarta de Frutillas',
        price: 20000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-cgm06jdqBXe6jBH0txoa9U_Utbjdv0fX8Q&s',
        description: 'Tarta con crema pastelera y frutillas frescas',
        extras: ['Crema batida', 'Sirope de frutilla']
      }
    ]
  });

  // Lista de categorías para el template
  protected readonly categories: CategoryType[] = ['hamburguesas', 'pizzas', 'bebidas', 'postres'];

  // Método para cambiar categoría
  setCategory(category: CategoryType) {
    this.activeCategory.set(category);
  }

  // Método para obtener items de la categoría activa
  getActiveItems(): MenuItem[] {
    return this.menuItems()[this.activeCategory()];
  }

  // Método para agregar al carrito
  addToCart(item: MenuItem) {
    const currentItems = this.cartItems();
    this.cartItems.set([...currentItems, item]);
    alert(`¡${item.name} agregado al carrito!`);
  }

  // Método para formatear precio
  formatPrice(price: number): string {
    return `$${price.toLocaleString('es-PY')} Gs`;
  }
}