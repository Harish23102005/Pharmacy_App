using System.ComponentModel.DataAnnotations;
namespace Pharmacy_WebApp.Models
{
    public class Category
    {
        [Key]
        public int CategoryId { get; set; }
        public string Name { get; set; }
    }
}
