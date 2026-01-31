using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.API.Models.DTOs;

public class EmployeeDto
{
    public int EmployeeId { get; set; }

    [Required]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    public string LastName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    public string? Phone { get; set; }

    [Required]
    public int DepartmentId { get; set; }

    public string? DepartmentName { get; set; }

    [Required]
    public string Position { get; set; } = string.Empty;

    [Required]
    public DateTime DateOfJoining { get; set; }

    [Required]
    public decimal Salary { get; set; }

    public string Status { get; set; } = "Active";

    public string? Address { get; set; }

    public DateTime? DateOfBirth { get; set; }
}

public class CreateEmployeeDto
{
    [Required]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    public string LastName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    public string? Phone { get; set; }

    [Required]
    public int DepartmentId { get; set; }

    [Required]
    public string Position { get; set; } = string.Empty;

    [Required]
    public DateTime DateOfJoining { get; set; }

    [Required]
    public decimal Salary { get; set; }

    public string? Address { get; set; }

    public DateTime? DateOfBirth { get; set; }
}