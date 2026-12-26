var r = Huecos([[(1, 3), (6, 7)], [(2, 4)], [(2, 5), (9, 12)]]);
Console.WriteLine(string.Join(" ", r.Select(x => $"{x.Item1}-{x.Item2}")));

// @mostrar
static List<(int, int)> Huecos((int Desde, int Hasta)[][] agendas)
{
    var todas = agendas.SelectMany(a => a).OrderBy(r => r.Desde).ToList(); // juntas y en orden
    var libres = new List<(int, int)>();
    int ocupado = todas[0].Hasta; // hasta qué hora hay alguien ocupado
    foreach (var (desde, hasta) in todas)
    {
        if (desde > ocupado) libres.Add((ocupado, desde)); // nadie hasta aquí: hueco
        ocupado = Math.Max(ocupado, hasta); // el máximo: puede acabar antes
    }
    return libres;
}
// @fin
