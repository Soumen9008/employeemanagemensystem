using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmployeeManagement.API.Data;
using EmployeeManagement.API.Models.Entities;

namespace EmployeeManagement.API.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class AttendanceController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public AttendanceController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult> GetAttendance([FromQuery] DateTime date)
    {
        var attendanceRecords = await _context.Attendances
            .Include(a => a.Employee)
            .ThenInclude(e => e!.Department)
            .Where(a => a.Date.Date == date.Date)
            .ToListAsync();

        return Ok(attendanceRecords);
    }

    [HttpPost]
    public async Task<ActionResult> SaveAttendance([FromBody] List<AttendanceDto> attendanceList)
    {
        try
        {
            foreach (var att in attendanceList)
            {
                var existing = await _context.Attendances
                    .FirstOrDefaultAsync(a => a.EmployeeId == att.EmployeeId && a.Date.Date == att.Date.Date);

                if (existing != null)
                {
                    existing.Status = att.Status;
                }
                else
                {
                    var attendance = new Attendance
                    {
                        EmployeeId = att.EmployeeId,
                        Date = att.Date,
                        Status = att.Status,
                        CreatedAt = DateTime.UtcNow
                    };
                    _context.Attendances.Add(attendance);
                }
            }

            await _context.SaveChangesAsync();
            return Ok(new { message = "Attendance saved successfully" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Failed to save attendance", error = ex.Message });
        }
    }

    [HttpGet("report")]
    public async Task<ActionResult> GetAttendanceReport([FromQuery] DateTime startDate, [FromQuery] DateTime endDate)
    {
        var records = await _context.Attendances
            .Include(a => a.Employee)
            .ThenInclude(e => e!.Department)
            .Where(a => a.Date >= startDate && a.Date <= endDate)
            .ToListAsync();

        return Ok(records);
    }
}

public class AttendanceDto
{
    public int EmployeeId { get; set; }
    public DateTime Date { get; set; }
    public string Status { get; set; } = "Present";
}