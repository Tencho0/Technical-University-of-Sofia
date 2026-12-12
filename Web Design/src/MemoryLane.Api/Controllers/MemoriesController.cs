using MemoryLane.Api.Models;
using MemoryLane.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace MemoryLane.Api.Controllers;

[ApiController]
[Route("api/memories")]
public class MemoriesController(MemoryService service) : ControllerBase
{
    [HttpGet]
    public List<Memory> GetAll() => service.GetAll();

    [HttpGet("{id}")]
    public ActionResult<Memory> GetById(int id)
    {
        var memory = service.GetById(id);
        return memory is null ? NotFound() : memory;
    }

    [HttpPost]
    public ActionResult<Memory> Create(Memory memory)
    {
        var created = service.Add(memory);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id}")]
    public ActionResult<Memory> Update(int id, Memory memory)
    {
        var updated = service.Update(id, memory);
        return updated is null ? NotFound() : updated;
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        return service.Delete(id) ? NoContent() : NotFound();
    }
}
