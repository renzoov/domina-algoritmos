string[] palabras = "sol mar sol luz mar sol".Split(' ');
Console.WriteLine(Contar(palabras)["sol"]);
Console.WriteLine(string.Join(" ", SinRepetir(palabras)));

// @mostrar
static Dictionary<string, int> Contar(string[] palabras)
{
    var veces = new Dictionary<string, int>();
    foreach (string p in palabras)
    {
        veces[p] = veces.GetValueOrDefault(p) + 1;
    }
    return veces;
}

static List<string> SinRepetir(string[] palabras)
{
    var vistas = new HashSet<string>();
    var resultado = new List<string>();
    foreach (string p in palabras)
    {
        if (vistas.Add(p)) resultado.Add(p); // Add dice si era nueva
    }
    return resultado;
}
// @fin
