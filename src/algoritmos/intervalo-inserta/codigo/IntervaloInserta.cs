var r = Inserta([(1, 2), (3, 5), (6, 7), (8, 10), (12, 16)], (4, 8));
Console.WriteLine(string.Join(" ", r.Select(x => $"{x.Desde}-{x.Hasta}")));

// @mostrar
static List<(int Desde, int Hasta)> Inserta((int Desde, int Hasta)[] ratos, (int Desde, int Hasta) nuevo)
{
    var (desde, hasta) = nuevo;
    int i = 0;
    var sale = new List<(int, int)>();
    while (i < ratos.Length && ratos[i].Hasta < desde) sale.Add(ratos[i++]); // acaban antes: iguales
    for (; i < ratos.Length && ratos[i].Desde <= hasta; i++) // se tocan: se pegan al nuevo
    {
        desde = Math.Min(desde, ratos[i].Desde);
        hasta = Math.Max(hasta, ratos[i].Hasta);
    }
    sale.Add((desde, hasta));
    sale.AddRange(ratos[i..]); // empiezan después: iguales
    return sale;
}
// @fin
