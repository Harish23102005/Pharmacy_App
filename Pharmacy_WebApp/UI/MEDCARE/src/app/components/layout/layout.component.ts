import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.state';
import { CartService, CartItem } from '../../services/cart.state';
import { ToastService, Toast } from '../../services/toast.state';
import { PrescriptionService } from '../../services/prescription';
import { OrderService } from '../../services/order';
import { OrderItemService } from '../../services/orderitem';
import { PaymentService } from '../../services/payment';
import { DeliveryService } from '../../services/delivery';
import { Order } from '../../models/order';
import { OrderItem } from '../../models/orderItem';
import { Payment } from '../../models/payment';
import { Delivery } from '../../models/delivery';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent implements OnInit {
  cartOpen = false;
  toastMessages: Toast[] = [];
  searchQuery = '';

  // Payment Modal State
  paymentModalOpen = false;
  processingPayment = false;
  paymentSuccess = false;
  deliveryAddress = '';
  deliveryCity = '';
  deliveryPostal = '';
  paymentMethod = 'credit_card';
  paymentOrderId = 0;

  constructor(
    public auth: AuthService,
    public cart: CartService,
    private toastService: ToastService,
    public router: Router,
    private prescriptionService: PrescriptionService,
    private orderService: OrderService,
    private orderItemService: OrderItemService,
    private paymentService: PaymentService,
    private deliveryService: DeliveryService
  ) {}

  ngOnInit(): void {
    this.toastService.toasts$.subscribe(t => {
      this.toastMessages = t;
    });
  }

  logout(): void {
    this.auth.logout();
    this.cart.clearCart();
    this.router.navigate(['/login']);
  }

  toggleCart(): void {
    this.cartOpen = !this.cartOpen;
  }

  closeCart(): void {
    this.cartOpen = false;
  }

  dismissToast(id: number): void {
    this.toastService.dismiss(id);
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/home'], { queryParams: { search: this.searchQuery.trim() } });
    } else {
      this.router.navigate(['/home']);
    }
  }

  checkout(): void {
    const items = this.cart.items;
    if (items.length === 0) return;
    
    const requiresRx = items.some(item => item.medicine.requiresPrescription);
    
    if (requiresRx) {
      const user = this.auth.currentUser;
      if (user) {
        this.prescriptionService.getByUser(user.userId).subscribe({
          next: (prescriptions) => {
            if (prescriptions && prescriptions.length > 0) {
              this.paymentModalOpen = true;
              this.paymentSuccess = false;
              this.closeCart();
            } else {
              this.toastService.error('Prescription required! Please upload it first.');
              this.router.navigate(['/prescriptions']);
              this.closeCart();
            }
          },
          error: () => this.toastService.error('Failed to verify prescription status.')
        });
      }
    } else {
      this.paymentModalOpen = true;
      this.paymentSuccess = false;
      this.closeCart();
    }
  }

  closePaymentModal(): void {
    this.paymentModalOpen = false;
    this.paymentSuccess = false;
  }

  processPayment(): void {
    if (!this.deliveryAddress || !this.deliveryCity || !this.deliveryPostal) {
      this.toastService.error('Please fill in the delivery address');
      return;
    }
    this.processingPayment = true;
    const userId = this.auth.currentUser?.userId || 0;

    const order: Order = {
      orderId: 0,
      userId: userId,
      totalAmount: this.cart.totalAmount,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    // 1. Create Order
    this.orderService.create(order).subscribe({
      next: (createdOrder) => {
        this.paymentOrderId = createdOrder.orderId;

        // 2. Create Order Items
        const itemPromises = this.cart.items.map(item => {
           const oItem: OrderItem = {
              orderItemId: 0,
              orderId: createdOrder.orderId,
              medicineId: item.medicine.medicineId,
              quantity: item.quantity,
              price: item.medicine.price * item.quantity
           };
           return this.orderItemService.create(oItem).toPromise();
        });

        Promise.all(itemPromises).then(() => {
          // 3. Create Payment
          const payment: Payment = {
             paymentId: 0,
             orderId: createdOrder.orderId,
             paymentMethod: this.paymentMethod,
             paymentStatus: 'Completed',
             transactionId: 'txn_' + Date.now()
          };
          this.paymentService.create(payment).subscribe({
            next: () => {
              // 4. Create Delivery
              const delivery: Delivery = {
                 deliveryId: 0,
                 orderId: createdOrder.orderId,
                 address: this.deliveryAddress,
                 city: this.deliveryCity,
                 postalCode: this.deliveryPostal,
                 deliveryStatus: 'processing'
              };
              this.deliveryService.create(delivery).subscribe({
                next: () => {
                  setTimeout(() => {
                    this.processingPayment = false;
                    this.paymentSuccess = true;
                    this.cart.clearCart();
                  }, 1500);
                },
                error: () => this.handlePaymentError()
              });
            },
            error: () => this.handlePaymentError()
          });
        }).catch(() => this.handlePaymentError());
      },
      error: () => this.handlePaymentError()
    });
  }

  handlePaymentError(): void {
    this.processingPayment = false;
    this.toastService.error('Payment processing failed. Please try again.');
  }

  goToOrders(): void {
    this.closePaymentModal();
    this.router.navigate(['/orders']);
  }
}
