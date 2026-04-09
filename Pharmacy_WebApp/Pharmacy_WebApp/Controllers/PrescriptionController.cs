using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Pharmacy_WebApp.Datas;
using Pharmacy_WebApp.Models;

namespace Pharmacy_WebApp.Controllers
{
    [ApiController]
    [Route("api/prescriptions")]
    public class PrescriptionsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PrescriptionsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> AddPrescription(Prescription prescription)
        {
            prescription.UploadedAt = DateTime.Now;
            prescription.Status = "pending";

            _context.Prescriptions.Add(prescription);
            await _context.SaveChangesAsync();

            return Ok(prescription);
        }

        [HttpGet]
        public async Task<IActionResult> GetPrescriptions()
        {
            var list = await _context.Prescriptions.ToListAsync();
            return Ok(list);
        }

        [HttpGet("{prescriptionId}")]
        public async Task<IActionResult> GetPrescription(int prescriptionId)
        {
            var prescription = await _context.Prescriptions
                .FirstOrDefaultAsync(p => p.PrescriptionId == prescriptionId);

            if (prescription == null)
                return NotFound();

            return Ok(prescription);
        }

        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetByUser(int userId)
        {
            var list = await _context.Prescriptions
                .Where(p => p.UserId == userId)
                .ToListAsync();

            return Ok(list);
        }

        [HttpPut("{prescriptionId}")]
        public async Task<IActionResult> UpdatePrescription(int prescriptionId, Prescription prescription)
        {
            if (prescriptionId != prescription.PrescriptionId)
                return BadRequest();

            _context.Entry(prescription).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return Ok(prescription);
        }

        // Admin-like verification
        [HttpPatch("{prescriptionId}/verify")]
        public async Task<IActionResult> VerifyPrescription(int prescriptionId, string status, int verifiedBy)
        {
            var prescription = await _context.Prescriptions.FindAsync(prescriptionId);

            if (prescription == null)
                return NotFound();

            prescription.Status = status; // approved / rejected
            prescription.VerifiedBy = verifiedBy;

            await _context.SaveChangesAsync();

            return Ok(prescription);
        }

        [HttpDelete("{prescriptionId}")]
        public async Task<IActionResult> DeletePrescription(int prescriptionId)
        {
            var prescription = await _context.Prescriptions.FindAsync(prescriptionId);

            if (prescription == null)
                return NotFound();

            _context.Prescriptions.Remove(prescription);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}