Console.WriteLine($"{Turnos("AAABBC", 2)} {Turnos("AAABBBCDE", 2)}");

// @mostrar
static int Turnos(string tareas, int descanso)
{
    var veces = tareas.CountBy(t => t).Select(p => p.Value).ToArray();
    int mas = veces.Max();
    int empatadas = veces.Count(v => v == mas); // cuántas se repiten tanto como la que más
    int marco = (mas - 1) * (descanso + 1) + empatadas; // bloques enteros, y el último
    return Math.Max(marco, tareas.Length); // si sobran tareas, no hay pausas
}
// @fin
