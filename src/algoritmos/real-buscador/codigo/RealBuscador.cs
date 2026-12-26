string[] paginas = ["el gato duerme y el gato come", "el gato y el perro", "un gato negro", "el perro come"];
Console.WriteLine(string.Join(" ", Busca(Construye(paginas), paginas.Length, "gato negro")));

// @mostrar
static Dictionary<string, Dictionary<int, int>> Construye(string[] paginas) // de cada palabra, en qué páginas y cuántas veces
{
    var indice = new Dictionary<string, Dictionary<int, int>>();
    for (int p = 0; p < paginas.Length; p++)
    {
        foreach (string palabra in paginas[p].Split(' '))
        {
            if (!indice.TryGetValue(palabra, out var donde)) indice[palabra] = donde = [];
            donde[p] = donde.GetValueOrDefault(p) + 1;
        }
    }
    return indice;
}

static IEnumerable<int> Busca(Dictionary<string, Dictionary<int, int>> indice, int cuantas, string consulta)
{
    var puntos = new Dictionary<int, double>();
    foreach (string palabra in consulta.Split(' '))
    {
        if (!indice.TryGetValue(palabra, out var donde)) continue;
        double vale = Math.Log((double)cuantas / donde.Count); // las palabras raras valen más
        foreach (var (p, veces) in donde) puntos[p] = puntos.GetValueOrDefault(p) + veces * vale;
    }
    return puntos.Keys.OrderByDescending(p => puntos[p]).ThenBy(p => p);
}
// @fin
