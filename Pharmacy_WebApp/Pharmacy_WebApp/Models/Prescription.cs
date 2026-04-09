using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Pharmacy_WebApp.Models
{
    public class Prescription
    {
        [Key]
        public int PrescriptionId { get; set; }
        [ForeignKey("User")]
        public int UserId { get; set; }

        public string FileUrl { get; set; }

        public string Status { get; set; }

        public DateTime UploadedAt { get; set; }= DateTime.Now;

        public int? VerifiedBy { get; set; }
    }
}
