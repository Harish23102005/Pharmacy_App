using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Pharmacy_WebApp.Models
{
    public class Delivery
    {
        [Key]
        public int DeliveryId { get; set; }
        [ForeignKey("Order")]
        public int OrderId { get; set; }

        public string Address { get; set; }

        public string City { get; set; }

        public string PostalCode { get; set; }

        public string DeliveryStatus { get; set; }
    }
}
