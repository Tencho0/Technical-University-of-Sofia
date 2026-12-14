using System.Text.Json.Serialization;

namespace MemoryLane.Api.Models;

// Serialized as text ("Travel", "Family", ...) both in the API and in memories.json.
[JsonConverter(typeof(JsonStringEnumConverter<MemoryCategory>))]
public enum MemoryCategory
{
    Travel,
    Family,
    Friends,
    Achievements,
    EverydayLife
}
