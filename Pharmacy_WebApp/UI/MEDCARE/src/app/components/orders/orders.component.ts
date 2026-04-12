import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order';
import { OrderItemService } from '../../services/orderitem';
import { MedicineService } from '../../services/medicine';
import { AuthService } from '../../services/auth.state';
import { Order } from '../../models/order';
import { OrderItem } from '../../models/orderItem';
import { Medicine } from '../../models/medicine';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  loadingDetails = false;

  detailsModalOpen = false;
  selectedOrder: Order | null = null;
  orderItems: OrderItem[] = [];
  medicinesCache: { [key: number]: Medicine } = {};

  constructor(
    private orderService: OrderService,
    private orderItemService: OrderItemService,
    private medicineService: MedicineService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    if (this.auth.currentUser) {
      this.orderService.getAll().subscribe({
        next: (res) => {
          this.orders = res.filter(o => o.userId === this.auth.currentUser!.userId);
          this.loading = false;
        },
        error: () => this.loading = false
      });
    }
  }

  getStatusClass(status: string): string {
    const s = status.toLowerCase();
    if (s === 'pending') return 'status-pending';
    if (s === 'confirmed') return 'status-confirmed';
    if (s === 'shipped') return 'status-shipped';
    if (s === 'delivered') return 'status-delivered';
    return 'status-cancelled';
  }

  viewOrderDetails(order: Order): void {
    this.selectedOrder = order;
    this.detailsModalOpen = true;
    this.loadingDetails = true;
    
    this.orderItemService.getByOrderId(order.orderId).subscribe({
      next: (items) => {
        this.orderItems = items;
        const missingMedIds = items.map(i => i.medicineId).filter(id => !this.medicinesCache[id]);
        
        if (missingMedIds.length > 0) {
          Promise.all(missingMedIds.map(id => this.medicineService.getById(id).toPromise())).then(meds => {
            meds.forEach(m => { if(m) this.medicinesCache[m.medicineId] = m; });
            this.loadingDetails = false;
          }).catch(() => this.loadingDetails = false);
        } else {
          this.loadingDetails = false;
        }
      },
      error: () => this.loadingDetails = false
    });
  }

  closeDetailsModal(): void {
    this.detailsModalOpen = false;
    this.selectedOrder = null;
    this.orderItems = [];
  }
}
