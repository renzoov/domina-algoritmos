var (cuantos, desde) = MasGente([(9, 12), (10, 11), (11, 14), (11, 13), (13, 15)]);
Console.WriteLine($"{cuantos} {desde}");

// @mostrar
static (int, int) MasGente((int Entra, int Sale)[] visitas)
{
    var cambios = visitas.SelectMany(v => new[] { (v.Entra, 1), (v.Sale, -1) })
        .Order(); // a la misma hora, primero el -1: salen antes
    int dentro = 0, mejor = 0, cuando = 0;
    foreach (var (hora, x) in cambios)
    {
        dentro += x;
        if (dentro > mejor) (mejor, cuando) = (dentro, hora);
    }
    return (mejor, cuando);
}
// @fin
