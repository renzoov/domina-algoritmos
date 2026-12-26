Console.WriteLine(PrimerChoque([(9, 10), (13, 15), (10, 12), (14, 16), (17, 18)]) is var (a, b)
    ? $"{a.Item1}-{a.Item2} {b.Item1}-{b.Item2}" : "ninguna");

// @mostrar
static ((int, int), (int, int))? PrimerChoque((int Desde, int Hasta)[] citas)
{
    var orden = citas.OrderBy(c => c.Desde).ToArray(); // por la hora de empezar
    foreach (var (a, b) in orden.Zip(orden.Skip(1))) // basta con las vecinas
    {
        if (b.Desde < a.Hasta) return (a, b); // empieza antes de que acabe la otra
    }
    return null;
}
// @fin
