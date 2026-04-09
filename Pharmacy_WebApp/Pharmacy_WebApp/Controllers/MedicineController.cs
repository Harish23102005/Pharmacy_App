using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Pharmacy_WebApp.Datas;
using Pharmacy_WebApp.Models;

namespace Pharmacy_WebApp.Controllers
{
    [ApiController]
    [Route("api/medicines")]
    public class MedicinesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MedicinesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> AddMedicine(Medicine medicine)
        {
            _context.Medicines.Add(medicine);
            await _context.SaveChangesAsync();
            return Ok(medicine);
        }

        [HttpGet]
        public async Task<IActionResult> GetMedicines()
        {
            var medicines = await _context.Medicines.ToListAsync();
            return Ok(medicines);
        }

        [HttpGet("{medicineId}")]
        public async Task<IActionResult> GetMedicine(int medicineId)
        {
            var medicine = await _context.Medicines
                .FirstOrDefaultAsync(m => m.MedicineId == medicineId);

            if (medicine == null)
                return NotFound();

            return Ok(medicine);
        }

        [HttpPut("{medicineId}")]
        public async Task<IActionResult> UpdateMedicine(int medicineId, Medicine medicine)
        {
            if (medicineId != medicine.MedicineId)
                return BadRequest();

            _context.Entry(medicine).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return Ok(medicine);
        }

        [HttpDelete("{medicineId}")]
        public async Task<IActionResult> DeleteMedicine(int medicineId)
        {
            var medicine = await _context.Medicines.FindAsync(medicineId);

            if (medicine == null)
                return NotFound();

            _context.Medicines.Remove(medicine);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}