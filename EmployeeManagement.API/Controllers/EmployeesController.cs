using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmployeeManagement.API.Data;
using EmployeeManagement.API.Models.DTOs;
using EmployeeManagement.API.Models.Entities;

namespace EmployeeManagement.API.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class EmployeesController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public EmployeesController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET: api/Employees
    [HttpGet]
    public async Task<ActionResult<IEnumerable<EmployeeDto>>> GetEmployees()
    {
        var employees = await _context.Employees
            .Include(e => e.Department)
            .Select(e => new EmployeeDto
            {
                EmployeeId = e.EmployeeId,
                FirstName = e.FirstName,
                LastName = e.LastName,
                Email = e.Email,
                Phone = e.Phone,
                DepartmentId = e.DepartmentId,
                DepartmentName = e.Department != null ? e.Department.DepartmentName : "",
                Position = e.Position,
                DateOfJoining = e.DateOfJoining,
                Salary = e.Salary,
                Status = e.Status,
                Address = e.Address,
                DateOfBirth = e.DateOfBirth
            })
            .ToListAsync();

        return Ok(employees);
    }

    // GET: api/Employees/5
    [HttpGet("{id}")]
    public async Task<ActionResult<EmployeeDto>> GetEmployee(int id)
    {
        var employee = await _context.Employees
            .Include(e => e.Department)
            .FirstOrDefaultAsync(e => e.EmployeeId == id);

        if (employee == null)
        {
            return NotFound(new { message = "Employee not found" });
        }

        var employeeDto = new EmployeeDto
        {
            EmployeeId = employee.EmployeeId,
            FirstName = employee.FirstName,
            LastName = employee.LastName,
            Email = employee.Email,
            Phone = employee.Phone,
            DepartmentId = employee.DepartmentId,
            DepartmentName = employee.Department?.DepartmentName,
            Position = employee.Position,
            DateOfJoining = employee.DateOfJoining,
            Salary = employee.Salary,
            Status = employee.Status,
            Address = employee.Address,
            DateOfBirth = employee.DateOfBirth
        };

        return Ok(employeeDto);
    }

    // POST: api/Employees
    [HttpPost]
    public async Task<ActionResult<EmployeeDto>> CreateEmployee([FromBody] CreateEmployeeDto createEmployeeDto)
    {
        if (await _context.Employees.AnyAsync(e => e.Email == createEmployeeDto.Email))
        {
            return BadRequest(new { message = "Email already exists" });
        }

        var employee = new Employee
        {
            FirstName = createEmployeeDto.FirstName,
            LastName = createEmployeeDto.LastName,
            Email = createEmployeeDto.Email,
            Phone = createEmployeeDto.Phone,
            DepartmentId = createEmployeeDto.DepartmentId,
            Position = createEmployeeDto.Position,
            DateOfJoining = createEmployeeDto.DateOfJoining,
            Salary = createEmployeeDto.Salary,
            Address = createEmployeeDto.Address,
            DateOfBirth = createEmployeeDto.DateOfBirth,
            Status = "Active",
            CreatedAt = DateTime.UtcNow
        };

        _context.Employees.Add(employee);
        await _context.SaveChangesAsync();

        await _context.Entry(employee).Reference(e => e.Department).LoadAsync();

        var employeeDto = new EmployeeDto
        {
            EmployeeId = employee.EmployeeId,
            FirstName = employee.FirstName,
            LastName = employee.LastName,
            Email = employee.Email,
            Phone = employee.Phone,
            DepartmentId = employee.DepartmentId,
            DepartmentName = employee.Department?.DepartmentName,
            Position = employee.Position,
            DateOfJoining = employee.DateOfJoining,
            Salary = employee.Salary,
            Status = employee.Status,
            Address = employee.Address,
            DateOfBirth = employee.DateOfBirth
        };

        return CreatedAtAction(nameof(GetEmployee), new { id = employee.EmployeeId }, employeeDto);
    }

    // PUT: api/Employees/5
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateEmployee(int id, [FromBody] CreateEmployeeDto updateEmployeeDto)
    {
        var employee = await _context.Employees.FindAsync(id);

        if (employee == null)
        {
            return NotFound(new { message = "Employee not found" });
        }

        if (await _context.Employees.AnyAsync(e => e.Email == updateEmployeeDto.Email && e.EmployeeId != id))
        {
            return BadRequest(new { message = "Email already exists" });
        }

        employee.FirstName = updateEmployeeDto.FirstName;
        employee.LastName = updateEmployeeDto.LastName;
        employee.Email = updateEmployeeDto.Email;
        employee.Phone = updateEmployeeDto.Phone;
        employee.DepartmentId = updateEmployeeDto.DepartmentId;
        employee.Position = updateEmployeeDto.Position;
        employee.DateOfJoining = updateEmployeeDto.DateOfJoining;
        employee.Salary = updateEmployeeDto.Salary;
        employee.Address = updateEmployeeDto.Address;
        employee.DateOfBirth = updateEmployeeDto.DateOfBirth;
        employee.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE: api/Employees/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteEmployee(int id)
    {
        var employee = await _context.Employees.FindAsync(id);

        if (employee == null)
        {
            return NotFound(new { message = "Employee not found" });
        }

        _context.Employees.Remove(employee);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // GET: api/Employees/statistics
    [HttpGet("statistics")]
    public async Task<ActionResult> GetStatistics()
    {
        var totalEmployees = await _context.Employees.CountAsync();
        var activeEmployees = await _context.Employees.CountAsync(e => e.Status == "Active");
        var departments = await _context.Departments.CountAsync();

        var employeesByDepartment = await _context.Employees
            .Include(e => e.Department)
            .GroupBy(e => e.Department!.DepartmentName)
            .Select(g => new { Department = g.Key, Count = g.Count() })
            .ToListAsync();

        return Ok(new
        {
            TotalEmployees = totalEmployees,
            ActiveEmployees = activeEmployees,
            TotalDepartments = departments,
            EmployeesByDepartment = employeesByDepartment
        });
    }
}