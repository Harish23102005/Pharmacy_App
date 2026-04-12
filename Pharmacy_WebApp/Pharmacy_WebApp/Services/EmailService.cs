using Microsoft.Extensions.Logging;

namespace Pharmacy_WebApp.Services
{
    public class EmailService : IEmailService
    {
        private readonly ILogger<EmailService> _logger;

        public EmailService(ILogger<EmailService> logger)
        {
            _logger = logger;
        }

        public Task SendEmailAsync(string toEmail, string subject, string body)
        {
            // For now, log the email to the console to simulate sending
            _logger.LogInformation("===============================================");
            _logger.LogInformation($"[EMAIL SENT TO]: {toEmail}");
            _logger.LogInformation($"[SUBJECT]: {subject}");
            _logger.LogInformation($"[BODY]: {body}");
            _logger.LogInformation("===============================================");
            
            return Task.CompletedTask;
        }
    }
}
