import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MedicineService } from '../../services/medicine';
import { CategoryService } from '../../services/category';
import { DeliveryService } from '../../services/delivery';
import { OrderService } from '../../services/order';
import { PrescriptionService } from '../../services/prescription';
import { UserService } from '../../services/user';
import { AuthService } from '../../services/auth.state';
import { ToastService } from '../../services/toast.state';
import { Medicine } from '../../models/medicine';
import { Category } from '../../models/category';
import { Delivery } from '../../models/delivery';
import { Prescription } from '../../models/prescription';
import { Order } from '../../models/order';
import { User } from '../../models/user';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
  currentTab = 'dashboard';
  
  medicines: Medicine[] = [];
  categories: Category[] = [];
  deliveries: Delivery[] = [];
  prescriptions: Prescription[] = [];
  orders: Order[] = [];
  users: User[] = [];

  stats = {
     totalSales: 0,
     totalOrders: 0,
     pendingPrescriptions: 0,
     lowStockItems: 0
  };
  
  loading = true;

  // Edit Modals
  editModalOpen = false;
  editMode = false;
  
  // Forms objects
  medicineObj: Medicine = this.genEmptyMedicine();
  categoryObj: Category = { categoryId: 0, name: '' };

  constructor(
    private medicineService: MedicineService,
    private categoryService: CategoryService,
    private deliveryService: DeliveryService,
    private orderService: OrderService,
    private prescriptionService: PrescriptionService,
    private userService: UserService,
    private auth: AuthService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    const p = window.location.pathname;
    if (p.includes('categories')) this.currentTab = 'categories';
    else if (p.includes('deliveries')) this.currentTab = 'deliveries';
    else if (p.includes('prescriptions')) this.currentTab = 'prescriptions';
    else if (p.includes('orders')) this.currentTab = 'orders';
    else if (p.includes('users')) this.currentTab = 'users';
    else if (p.includes('products')) this.currentTab = 'products';
    else this.currentTab = 'dashboard';
    
    this.loadData();
  }

  setTab(tab: string): void {
    this.currentTab = tab;
    // update URL without full reload could be done here with router
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    if (this.currentTab === 'dashboard') {
       this.loadDashboardStats();
    } else if (this.currentTab === 'products') {
       this.medicineService.getAll().subscribe(res => { this.medicines = res; this.loading = false; });
    } else if (this.currentTab === 'categories') {
       this.categoryService.getAll().subscribe(res => { this.categories = res; this.loading = false; });
    } else if (this.currentTab === 'deliveries') {
       this.deliveryService.getAll().subscribe(res => { this.deliveries = res; this.loading = false; });
    } else if (this.currentTab === 'prescriptions') {
       this.prescriptionService.getAll().subscribe(res => { this.prescriptions = res; this.loading = false; });
    } else if (this.currentTab === 'orders') {
       this.orderService.getAll().subscribe(res => { this.orders = res; this.loading = false; });
    } else if (this.currentTab === 'users') {
       this.userService.getAll().subscribe((res: User[]) => { this.users = res; this.loading = false; });
    }
  }

  loadDashboardStats(): void {
     // Fetch multiple datasets and aggregate
     this.orderService.getAll().subscribe(ords => {
        this.orders = ords;
        this.stats.totalOrders = ords.length;
        this.stats.totalSales = ords.reduce((sum, o) => sum + o.totalAmount, 0);
        
        this.prescriptionService.getAll().subscribe(rxs => {
           this.stats.pendingPrescriptions = rxs.filter(r => r.status === 'pending').length;
           
           this.medicineService.getAll().subscribe(meds => {
              this.stats.lowStockItems = meds.filter(m => m.stockQuantity > 0 && m.stockQuantity < 10).length;
              this.loading = false;
           });
        });
     });
  }

  // --- MEDICINE ---
  genEmptyMedicine(): Medicine {
    return { medicineId: 0, name: '', description: '', price: 0, stockQuantity: 0, categoryId: 1, dosage: '', imageUrl: '', requiresPrescription: false };
  }
  openMedModal(med?: Medicine): void {
    if (med) {
      this.editMode = true;
      this.medicineObj = { ...med };
    } else {
      this.editMode = false;
      this.medicineObj = this.genEmptyMedicine();
    }
    this.editModalOpen = true;
  }
  closeModal(): void {
    this.editModalOpen = false;
  }
  saveMedicine(): void {
    if (this.editMode) {
      this.medicineService.update(this.medicineObj.medicineId, this.medicineObj).subscribe(() => {
        this.toast.success('Medicine updated');
        this.closeModal();
        this.loadData();
      });
    } else {
      this.medicineService.create(this.medicineObj).subscribe(() => {
        this.toast.success('Medicine created');
        this.closeModal();
        this.loadData();
      });
    }
  }
  deleteMedicine(id: number): void {
    if (confirm('Delete this medicine?')) {
      this.medicineService.delete(id).subscribe(() => {
        this.toast.info('Medicine deleted');
        this.loadData();
      });
    }
  }

  // --- CATEGORY ---
  openCatModal(cat?: Category): void {
    if (cat) {
      this.editMode = true;
      this.categoryObj = { ...cat };
    } else {
      this.editMode = false;
      this.categoryObj = { categoryId: 0, name: '' };
    }
    this.editModalOpen = true; // Use same flag
  }
  saveCategory(): void {
    if (this.editMode) {
      this.categoryService.update(this.categoryObj.categoryId, this.categoryObj).subscribe(() => {
        this.toast.success('Category updated');
        this.closeModal();
        this.loadData();
      });
    } else {
      this.categoryService.create(this.categoryObj).subscribe(() => {
        this.toast.success('Category created');
        this.closeModal();
        this.loadData();
      });
    }
  }
  deleteCategory(id: number): void {
    if (confirm('Delete this category?')) {
      this.categoryService.delete(id).subscribe(() => {
        this.toast.info('Category deleted');
        this.loadData();
      });
    }
  }

  // --- DELIVERY ---
  updateDeliveryStatus(id: number, status: string): void {
    const d = this.deliveries.find(x => x.deliveryId === id);
    if (d) {
      d.deliveryStatus = status;
      this.deliveryService.update(id, d).subscribe(() => {
        this.toast.success('Delivery status updated');
        this.loadData();
      });
    }
  }

  // --- ORDER ---
  updateOrderStatus(id: number, status: string): void {
     const o = this.orders.find(x => x.orderId === id);
     if(o) {
        o.status = status;
        this.orderService.update(id, o).subscribe(() => {
           this.toast.success('Order status updated');
           this.loadData();
        });
     }
  }

  // --- PRESCRIPTION ---
  verifyPrescription(id: number, status: string): void {
     const adminId = this.auth.currentUser?.userId || 1;
     this.prescriptionService.verify(id, status, adminId).subscribe(() => {
        this.toast.success(`Prescription ${status}`);
        this.loadData();
     });
  }

  getStatusClass(s: string): string {
    const l = s.toLowerCase();
    if(l === 'delivered' || l === 'approved' || l === 'completed') return 'status-approved';
    if(l === 'rejected' || l === 'cancelled') return 'status-rejected';
    return 'status-pending';
  }

  getCategoryName(id: number): string {
    return this.categories.find(c => c.categoryId === id)?.name || 'Unknown';
  }
}

