using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Pharmacy_WebApp.Datas;
using Pharmacy_WebApp.Models;

using Pharmacy_WebApp.Services;

namespace Pharmacy_WebApp.Controllers
{
    [ApiController]
    [Route("api/orders")]
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IEmailService _emailService;

        public OrdersController(AppDbContext context, IEmailService emailService)
        {
            _context = context;
            _emailService = emailService;
        }

        [HttpPost]
        public async Task<IActionResult> AddOrder(Order order)
        {
            order.CreatedAt = DateTime.Now;

            _context.Orders.Add(order);
            await _context.SaveChangesAsync();

            // Fetch user to send email
            var user = await _context.Users.FindAsync(order.UserId);
            if (user != null)
            {
                await _emailService.SendEmailAsync(
                    user.Email,
                    $"Medshin Order Confirmation #{order.OrderId}",
                    $"Hello {user.Name},\n\nYour order for ₹{order.TotalAmount} has been successfully placed and is currently pending verification.\n\nThank you for choosing Medshin Pharmacy!"
                );
            }

            return Ok(order);
        }

        [HttpGet]
        public async Task<IActionResult> GetOrders()
        {
            var orders = await _context.Orders.ToListAsync();
            return Ok(orders);
        }

        [HttpGet("{orderId}")]
        public async Task<IActionResult> GetOrder(int orderId)
        {
            var order = await _context.Orders
                .FirstOrDefaultAsync(o => o.OrderId == orderId);

            if (order == null)
                return NotFound();

            return Ok(order);
        }

        [HttpPut("{orderId}")]
        public async Task<IActionResult> UpdateOrder(int orderId, Order order)
        {
            if (orderId != order.OrderId)
                return BadRequest();

            _context.Entry(order).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            // Notify user of status update
            var user = await _context.Users.FindAsync(order.UserId);
            if (user != null)
            {
                await _emailService.SendEmailAsync(
                    user.Email,
                    $"Medshin Order Status Update: #{order.OrderId}",
                    $"Hello {user.Name},\n\nYour order #{order.OrderId} status has been updated to: {order.Status.ToUpper()}.\n\nThank you for choosing Medshin Pharmacy!"
                );
            }

            return Ok(order);
        }

        [HttpDelete("{orderId}")]
        public async Task<IActionResult> DeleteOrder(int orderId)
        {
            var order = await _context.Orders.FindAsync(orderId);

            if (order == null)
                return NotFound();

            _context.Orders.Remove(order);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}