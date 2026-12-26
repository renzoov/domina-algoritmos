(string, int)[] personas = [("Lima", 35), ("Quito", 28), ("Lima", 52), ("Bogota", 40), ("Lima", 30), ("Quito", 33), ("Lima", 19), ("Bogota", 25)];
var indice = personas.Select((p, fila) => (p.Item1, p.Item2, fila)).Order().ToArray();
var (filas, miradas) = Busca(indice, "Lima", 30, 40);
Console.WriteLine(string.Join(" ", filas));
Console.WriteLine(miradas);

// @mostrar
static (List<int> Filas, int Miradas) Busca((string Ciudad, int Edad, int Fila)[] indice, string ciudad, int desde, int hasta)
{
    int a = 0, b = indice.Length;
    while (a < b) // salta al primero que puede valer
    {
        int m = (a + b) / 2;
        if (indice[m].CompareTo((ciudad, desde, -1)) < 0) a = m + 1;
        else b = m;
    }
    var filas = new List<int>();
    int miradas = 0;
    foreach (var (c, edad, fila) in indice[a..])
    {
        miradas++;
        if (c != ciudad || edad > hasta) break; // todo lo demás ya queda fuera
        filas.Add(fila);
    }
    return (filas, miradas);
}
// @fin
