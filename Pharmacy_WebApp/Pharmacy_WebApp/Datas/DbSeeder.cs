using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Pharmacy_WebApp.Datas;
using Pharmacy_WebApp.Models;

namespace Pharmacy_WebApp
{
    public static class DbSeeder
    {
        public static async Task Seed(AppDbContext context)
        {
            if (await context.Categories.AnyAsync()) return;

            var catPain = new Category { Name = "Pain Relief" };
            var catAntibiotic = new Category { Name = "Antibiotics" };
            var catVitamins = new Category { Name = "Vitamins & Supplements" };
            var catAllergy = new Category { Name = "Allergy & Cough" };
            
            context.Categories.AddRange(catPain, catAntibiotic, catVitamins, catAllergy);
            await context.SaveChangesAsync();

            var med1 = new Medicine { Name = "Paracetamol", Description = "Effective pain reliever and fever reducer.", Dosage = "500mg", Price = 45m, StockQuantity = 100, RequiresPrescription = false, CategoryId = catPain.CategoryId, imageUrl = "paracetamol.png" };
            var med2 = new Medicine { Name = "Ibuprofen", Description = "Nonsteroidal anti-inflammatory drug used for pain.", Dosage = "400mg", Price = 60m, StockQuantity = 80, RequiresPrescription = false, CategoryId = catPain.CategoryId, imageUrl = "ibuprofen.png" };
            var med3 = new Medicine { Name = "Aspirin", Description = "Medication to reduce pain, fever, or inflammation.", Dosage = "100mg", Price = 30m, StockQuantity = 150, RequiresPrescription = false, CategoryId = catPain.CategoryId, imageUrl = "aspirin.png" };
            
            var med4 = new Medicine { Name = "Amoxicillin", Description = "Common antibiotic used to treat bacterial infections.", Dosage = "500mg", Price = 120m, StockQuantity = 50, RequiresPrescription = true, CategoryId = catAntibiotic.CategoryId, imageUrl = "amoxicillin.png" };
            var med5 = new Medicine { Name = "Azithromycin", Description = "Broad-spectrum antibiotic.", Dosage = "250mg", Price = 180m, StockQuantity = 40, RequiresPrescription = true, CategoryId = catAntibiotic.CategoryId, imageUrl = "azithromycin.png" };
            
            var med6 = new Medicine { Name = "Vitamin C", Description = "Boosts immunity and antioxidant properties.", Dosage = "1000mg", Price = 200m, StockQuantity = 120, RequiresPrescription = false, CategoryId = catVitamins.CategoryId, imageUrl = "vitamin_c.png" };
            var med7 = new Medicine { Name = "Vitamin D3", Description = "Essential for bone health and immunity.", Dosage = "2000 IU", Price = 250m, StockQuantity = 90, RequiresPrescription = false, CategoryId = catVitamins.CategoryId, imageUrl = "vitamin_d.png" };
            var med8 = new Medicine { Name = "Multivitamin", Description = "Complete multivitamin for daily health.", Dosage = "1 tablet", Price = 350m, StockQuantity = 75, RequiresPrescription = false, CategoryId = catVitamins.CategoryId, imageUrl = "multivitamin.png" };
            
            var med9 = new Medicine { Name = "Cetirizine", Description = "Antihistamine for allergy relief.", Dosage = "10mg", Price = 40m, StockQuantity = 200, RequiresPrescription = false, CategoryId = catAllergy.CategoryId, imageUrl = "cetirizine.png" };
            var med10 = new Medicine { Name = "Cough Syrup", Description = "Soothes throat and relieves dry cough.", Dosage = "100ml", Price = 95m, StockQuantity = 110, RequiresPrescription = false, CategoryId = catAllergy.CategoryId, imageUrl = "cough_syrup.png" };
            
            context.Medicines.AddRange(med1, med2, med3, med4, med5, med6, med7, med8, med9, med10);

            context.Users.Add(new User { Name = "Admin", Email = "admin@medshin.com", PasswordHash = "admin123", Phone = "1234567890", Role = "Admin" });
            context.Users.Add(new User { Name = "Test User", Email = "user@medshin.com", PasswordHash = "user123", Phone = "0987654321", Role = "User" });
            
            await context.SaveChangesAsync();
        }
    }
}
