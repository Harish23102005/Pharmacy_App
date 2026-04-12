export interface Prescription {
  prescriptionId: number;
  userId: number;
  fileUrl: string;
  status: string;
  uploadedAt: string;
  verifiedBy?: number; 
}