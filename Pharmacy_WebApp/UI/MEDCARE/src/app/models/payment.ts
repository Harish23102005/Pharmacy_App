export interface Payment {
  paymentId: number;
  orderId: number;
  paymentMethod: string;
  paymentStatus: string;
  transactionId: string;
}