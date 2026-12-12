using System.ComponentModel.DataAnnotations;

namespace MemoryLane.Api.Models;

public class Memory
{
    public int Id { get; set; }

    [Required, MaxLength(100)]
    public string Title { get; set; } = "";

    [Required, MaxLength(1000)]
    public string Description { get; set; } = "";

    [Required, Url, MaxLength(500)]
    public string ImageUrl { get; set; } = "";

    [Required]
    public DateOnly? MemoryDate { get; set; }

    [MaxLength(100)]
    public string? Location { get; set; }

    [Required]
    public MemoryCategory? Category { get; set; }
}
