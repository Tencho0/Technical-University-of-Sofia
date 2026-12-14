using System.Text.Encodings.Web;
using System.Text.Json;
using MemoryLane.Api.Models;

namespace MemoryLane.Api.Services;

// Reads and writes all memories to Data/memories.json.
// Registered as a singleton, so the list is loaded once and shared by all requests.
public class MemoryService
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web)
    {
        WriteIndented = true,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping // keep ' and accents readable in the file
    };

    private readonly string _filePath;
    private readonly List<Memory> _memories;
    private readonly object _lock = new();

    public MemoryService(IWebHostEnvironment env)
    {
        _filePath = Path.Combine(env.ContentRootPath, "Data", "memories.json");

        _memories = File.Exists(_filePath)
            ? JsonSerializer.Deserialize<List<Memory>>(File.ReadAllText(_filePath), JsonOptions) ?? []
            : [];
    }

    public List<Memory> GetAll()
    {
        lock (_lock)
        {
            return _memories.OrderByDescending(m => m.MemoryDate).ToList();
        }
    }

    public Memory? GetById(int id)
    {
        lock (_lock)
        {
            return _memories.FirstOrDefault(m => m.Id == id);
        }
    }

    public Memory Add(Memory memory)
    {
        lock (_lock)
        {
            memory.Id = _memories.Count == 0 ? 1 : _memories.Max(m => m.Id) + 1;
            _memories.Add(memory);
            Save();
            return memory;
        }
    }

    public Memory? Update(int id, Memory memory)
    {
        lock (_lock)
        {
            int index = _memories.FindIndex(m => m.Id == id);
            if (index == -1) return null;

            memory.Id = id;
            _memories[index] = memory;
            Save();
            return memory;
        }
    }

    public bool Delete(int id)
    {
        lock (_lock)
        {
            int removed = _memories.RemoveAll(m => m.Id == id);
            if (removed == 0) return false;

            Save();
            return true;
        }
    }

    private void Save()
    {
        Directory.CreateDirectory(Path.GetDirectoryName(_filePath)!);
        File.WriteAllText(_filePath, JsonSerializer.Serialize(_memories, JsonOptions));
    }
}
