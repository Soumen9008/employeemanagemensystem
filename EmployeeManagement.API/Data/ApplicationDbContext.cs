using Microsoft.EntityFrameworkCore;
using EmployeeManagement.API.Models.Entities;

namespace EmployeeManagement.API.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }
    public DbSet<Employee> Employees { get; set; }
    public DbSet<Department> Departments { get; set; }
    public DbSet<Attendance> Attendances { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configure relationships
        modelBuilder.Entity<Employee>()
            .HasOne(e => e.Department)
            .WithMany(d => d.Employees)
            .HasForeignKey(e => e.DepartmentId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Attendance>()
            .HasOne(a => a.Employee)
            .WithMany(e => e.Attendances)
            .HasForeignKey(a => a.EmployeeId)
            .OnDelete(DeleteBehavior.Cascade);

        // Seed initial data
        modelBuilder.Entity<Department>().HasData(
            new Department { DepartmentId = 1, DepartmentName = "IT", Description = "Information Technology", CreatedAt = DateTime.UtcNow },
            new Department { DepartmentId = 2, DepartmentName = "HR", Description = "Human Resources", CreatedAt = DateTime.UtcNow },
            new Department { DepartmentId = 3, DepartmentName = "Finance", Description = "Finance Department", CreatedAt = DateTime.UtcNow },
            new Department { DepartmentId = 4, DepartmentName = "Marketing", Description = "Marketing Department", CreatedAt = DateTime.UtcNow }
        );

        // Seed admin user (password: Admin@123)
        modelBuilder.Entity<User>().HasData(
            new User 
            { 
                UserId = 1, 
                Username = "admin", 
                Email = "admin@company.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
                Role = "Admin",
                CreatedAt = DateTime.UtcNow
            }
        );
    }
}