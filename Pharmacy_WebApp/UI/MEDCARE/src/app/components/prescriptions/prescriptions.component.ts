import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrescriptionService } from '../../services/prescription';
import { AuthService } from '../../services/auth.state';
import { ToastService } from '../../services/toast.state';
import { Prescription } from '../../models/prescription';

@Component({
  selector: 'app-prescriptions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prescriptions.component.html',
  styleUrl: './prescriptions.component.css'
})
export class PrescriptionsComponent implements OnInit {
  prescriptions: Prescription[] = [];
  loading = true;
  uploading = false;
  selectedFile: File | null = null;
  selectedFileName = '';

  constructor(
    private prescriptionService: PrescriptionService,
    private auth: AuthService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadPrescriptions();
  }

  loadPrescriptions(): void {
    const user = this.auth.currentUser;
    if (!user) return;

    this.prescriptionService.getByUser(user.userId).subscribe({
      next: (res) => {
        this.prescriptions = res;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.selectedFileName = file.name;
    }
  }

  upload(): void {
    if (!this.selectedFile) return;

    const user = this.auth.currentUser;
    if (!user) {
      this.toast.error('You must be logged in');
      return;
    }

    this.uploading = true;
    this.prescriptionService.uploadFile(this.selectedFile).subscribe({
      next: (res: any) => {
        const fileUrl = res.url || res.filePath || 'dummy-url.pdf';
        
        const pres = {
          prescriptionId: 0,
          userId: user.userId,
          fileUrl: fileUrl,
          status: 'pending',
          uploadedAt: new Date().toISOString(),
          verifiedBy: undefined
        } as Prescription;

        this.prescriptionService.create(pres).subscribe({
          next: () => {
             this.toast.success('Prescription uploaded successfully!');
             this.selectedFile = null;
             this.selectedFileName = '';
             this.uploading = false;
             this.loadPrescriptions();
          },
          error: () => {
             this.toast.error('Failed to save prescription record');
             this.uploading = false;
          }
        });
      },
      error: () => {
        this.toast.error('Failed to upload file');
        this.uploading = false;
      }
    });
  }

  getStatusClass(status: string): string {
    const s = status.toLowerCase();
    if (s === 'approved') return 'status-approved';
    if (s === 'rejected') return 'status-rejected';
    return 'status-pending';
  }
}
