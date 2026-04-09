using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Pharmacy_WebApp.Datas;
using Pharmacy_WebApp.Models;

namespace Pharmacy_WebApp.Controllers
{
    [ApiController]
    [Route("api/order-items")]
    public class OrderItemsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public OrderItemsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> AddOrderItem(OrderItem item)
        {
            _context.OrderItems.Add(item);
            await _context.SaveChangesAsync();

            return Ok(item);
        }

        [HttpGet]
        public async Task<IActionResult> GetOrderItems()
        {
            var items = await _context.OrderItems.ToListAsync();
            return Ok(items);
        }

        [HttpGet("{orderItemId}")]
        public async Task<IActionResult> GetOrderItem(int orderItemId)
        {
            var item = await _context.OrderItems
                .FirstOrDefaultAsync(i => i.OrderItemId == orderItemId);

            if (item == null)
                return NotFound();

            return Ok(item);
        }

        [HttpGet("order/{orderId}")]
        public async Task<IActionResult> GetByOrder(int orderId)
        {
            var items = await _context.OrderItems
                .Where(i => i.OrderId == orderId)
                .ToListAsync();

            return Ok(items);
        }

        [HttpPut("{orderItemId}")]
        public async Task<IActionResult> UpdateOrderItem(int orderItemId, OrderItem item)
        {
            if (orderItemId != item.OrderItemId)
                return BadRequest();

            _context.Entry(item).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return Ok(item);
        }

        [HttpDelete("{orderItemId}")]
        public async Task<IActionResult> DeleteOrderItem(int orderItemId)
        {
            var item = await _context.OrderItems.FindAsync(orderItemId);

            if (item == null)
                return NotFound();

            _context.OrderItems.Remove(item);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}