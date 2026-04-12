import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { MedicineService } from '../../services/medicine';
import { CategoryService } from '../../services/category';
import { CartService } from '../../services/cart.state';
import { ToastService } from '../../services/toast.state';
import { Medicine } from '../../models/medicine';
import { Category } from '../../models/category';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  medicine: Medicine | null = null;
  categoryName: string = 'General';
  loading = true;
  quantity = 1;

  constructor(
    private medicineService: MedicineService,
    private categoryService: CategoryService,
    private cart: CartService,
    private toast: ToastService,
    private route: ActivatedRoute,
    private router: Router,
    private location: Location
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = +idParam;
      this.medicineService.getById(id).subscribe({
        next: (med) => {
          this.medicine = med;
          if(med.categoryId) {
            this.categoryService.getAll().subscribe(cats => {
               const cat = cats.find(c => c.categoryId === med.categoryId);
               if(cat) this.categoryName = cat.name;
               this.loading = false;
            });
          } else {
            this.loading = false;
          }
        },
        error: () => {
          this.toast.error('Product not found');
          this.router.navigate(['/home']);
        }
      });
    }
  }

  goBack(): void {
    this.location.back();
  }

  increaseQty(): void {
    if (this.medicine && this.quantity < this.medicine.stockQuantity) {
      this.quantity++;
    }
  }

  decreaseQty(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (this.medicine && this.medicine.stockQuantity > 0) {
      this.cart.addToCart(this.medicine, this.quantity);
      this.toast.success(`Added ${this.quantity} ${this.medicine.name} to cart`);
    } else {
      this.toast.error('Item is out of stock');
    }
  }

  buyNow(): void {
    if (this.medicine && this.medicine.stockQuantity > 0) {
      this.cart.addToCart(this.medicine, this.quantity);
      this.toast.info('Added to cart, proceeding to checkout...');
    }
  }
}
