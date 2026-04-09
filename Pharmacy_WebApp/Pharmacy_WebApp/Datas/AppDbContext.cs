using Microsoft.EntityFrameworkCore;

namespace Pharmacy_WebApp.Datas
{
    public class AppDbContext: DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }
        public DbSet<Models.Category> Categories { get; set; }
        public DbSet<Models.User> Users { get; set; }
        public DbSet<Models.Medicine> Medicines { get; set; }
        public DbSet<Models.Order> Orders { get; set; }
        public DbSet<Models.OrderItem> OrderItems { get; set; }
        public DbSet<Models.Prescription> Prescriptions { get; set; }
        public DbSet<Models.Delivery> Deliveries { get; set; }
        public DbSet<Models.Payment> Payments { get; set; }
    }
}
