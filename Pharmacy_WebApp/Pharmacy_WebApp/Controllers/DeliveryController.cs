using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Pharmacy_WebApp.Datas;
using Pharmacy_WebApp.Models;

namespace Pharmacy_WebApp.Controllers
{
    [ApiController]
    [Route("api/deliveries")]
    public class DeliveriesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DeliveriesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> AddDelivery(Delivery delivery)
        {
            _context.Deliveries.Add(delivery);
            await _context.SaveChangesAsync();

            return Ok(delivery);
        }

        [HttpGet]
        public async Task<IActionResult> GetDeliveries()
        {
            var deliveries = await _context.Deliveries.ToListAsync();
            return Ok(deliveries);
        }

        [HttpGet("{deliveryId}")]
        public async Task<IActionResult> GetDelivery(int deliveryId)
        {
            var delivery = await _context.Deliveries
                .FirstOrDefaultAsync(d => d.DeliveryId == deliveryId);

            if (delivery == null)
                return NotFound();

            return Ok(delivery);
        }

        [HttpPut("{deliveryId}")]
        public async Task<IActionResult> UpdateDelivery(int deliveryId, Delivery delivery)
        {
            if (deliveryId != delivery.DeliveryId)
                return BadRequest();

            _context.Entry(delivery).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return Ok(delivery);
        }

        [HttpDelete("{deliveryId}")]
        public async Task<IActionResult> DeleteDelivery(int deliveryId)
        {
            var delivery = await _context.Deliveries.FindAsync(deliveryId);

            if (delivery == null)
                return NotFound();

            _context.Deliveries.Remove(delivery);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}