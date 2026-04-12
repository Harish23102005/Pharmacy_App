import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MedicineService } from '../../services/medicine';
import { CategoryService } from '../../services/category';
import { CartService } from '../../services/cart.state';
import { ToastService } from '../../services/toast.state';
import { Medicine } from '../../models/medicine';
import { Category } from '../../models/category';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  medicines: Medicine[] = [];
  filteredMedicines: Medicine[] = [];
  categories: Category[] = [];
  activeCategory: number | null = null;
  searchQuery = '';
  loading = true;

  constructor(
    private medicineService: MedicineService,
    private categoryService: CategoryService,
    private cart: CartService,
    private toast: ToastService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.categoryService.getAll().subscribe(res => this.categories = res);
    
    this.medicineService.getAll().subscribe({
      next: (res) => {
        this.medicines = res;
        this.filteredMedicines = res;
        this.loading = false;
        
        this.route.queryParams.subscribe(params => {
          if (params['search']) {
            this.searchQuery = params['search'].toLowerCase();
            this.filterItems();
          }
        });
      },
      error: () => this.loading = false
    });
  }

  setCategory(categoryId: number | null): void {
    this.activeCategory = categoryId;
    this.filterItems();
  }

  filterItems(): void {
    this.filteredMedicines = this.medicines.filter(m => {
      const matchCat = this.activeCategory ? m.categoryId === this.activeCategory : true;
      const matchSearch = this.searchQuery ? m.name.toLowerCase().includes(this.searchQuery) : true;
      return matchCat && matchSearch;
    });
  }

  getCategoryName(id: number): string {
    return this.categories.find(c => c.categoryId === id)?.name || 'General';
  }

  addToCart(medicine: Medicine, event: Event): void {
    event.stopPropagation();
    if (medicine.stockQuantity > 0) {
      this.cart.addToCart(medicine);
      this.toast.success(`Added ${medicine.name} to cart`);
    } else {
      this.toast.error(`${medicine.name} is out of stock`);
    }
  }

  buyNow(medicine: Medicine, event: Event): void {
    event.stopPropagation();
    if (medicine.stockQuantity > 0) {
      this.cart.addToCart(medicine);
      this.toast.info('Added to cart, proceeding to checkout...');
    }
  }

  viewDetails(id: number): void {
    this.router.navigate(['/product', id]);
  }
}
