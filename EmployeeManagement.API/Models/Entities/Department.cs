using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.API.Models.Entities;

public class Department
{
    [Key]
    public int DepartmentId { get; set; }

    [Required]
    [StringLength(100)]
    public string DepartmentName { get; set; } = string.Empty;

    [StringLength(500)]
    public string? Description { get; set; }

    public int? ManagerId { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public bool IsActive { get; set; } = true;

    // Navigation property
    public ICollection<Employee>? Employees { get; set; }
}