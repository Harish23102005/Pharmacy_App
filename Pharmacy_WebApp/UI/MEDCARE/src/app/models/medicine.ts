export interface Medicine{
medicineId : number;
name: string;
description: string;        
dosage: string;
price: number;
stockQuantity: number;
requiresPrescription: boolean;
categoryId: number;
imageUrl: string | null;
}