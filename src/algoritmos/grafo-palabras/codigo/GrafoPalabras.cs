Console.WriteLine(Escalera("masa", "peso", ["casa", "cosa", "mesa", "pesa", "coso", "peso"]));

// @mostrar
static int Escalera(string desde, string hasta, string[] palabras)
{
    static IEnumerable<string> Moldes(string p) => p.Select((_, i) => p[..i] + "*" + p[(i + 1)..]); // masa → *asa, m*sa…
    var grupos = palabras.SelectMany(p => Moldes(p).Select(m => (m, p)))
        .GroupBy(x => x.m, x => x.p).ToDictionary(g => g.Key, g => g.ToList());
    var cola = new Queue<string>([desde]);
    var largo = new Dictionary<string, int> { [desde] = 1 }; // las vistas, con su lugar en la escalera
    while (cola.TryDequeue(out var p))
    {
        if (p == hasta) return largo[p];
        foreach (var m in Moldes(p))
        {
            if (!grupos.Remove(m, out var iguales)) continue; // cada molde se usa una sola vez
            foreach (var otra in iguales)
                if (largo.TryAdd(otra, largo[p] + 1)) cola.Enqueue(otra);
        }
    }
    return 0;
}
// @fin
