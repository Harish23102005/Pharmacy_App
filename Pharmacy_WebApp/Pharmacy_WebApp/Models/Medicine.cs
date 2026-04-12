using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Pharmacy_WebApp.Models
{
    public class Medicine
    {
        [Key]
        public int MedicineId { get; set; }

        public string Name { get; set; }

        public string Description { get; set; }

        public string Dosage { get; set; }

        public decimal Price { get; set; }

        public int StockQuantity { get; set; }

        public bool RequiresPrescription { get; set; }
        [ForeignKey("Category")]
        public int CategoryId { get; set; }

        public string? imageUrl { get; set; }
    }
}
