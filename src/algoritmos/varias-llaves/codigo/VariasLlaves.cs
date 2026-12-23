List<Persona> gente = [new("Eva", "Lima", 30), new("Leo", "Cusco", 25), new("Ana", "Lima", 41), new("Sol", "Cusco", 38)];
Console.WriteLine(string.Join(" ", Ordenar(gente).Select(p => p.Nombre)));

// @mostrar
static List<Persona> Ordenar(List<Persona> gente) =>
    [.. gente.OrderBy(p => p.Ciudad, StringComparer.Ordinal)
             .ThenByDescending(p => p.Edad)];

record Persona(string Nombre, string Ciudad, int Edad);
// @fin
