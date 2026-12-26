Console.WriteLine(Separar("panaltos", ["pan", "panal", "al", "altos"]));

// @mostrar
static string? Separar(string texto, HashSet<string> palabras)
{
    var desde = new int[texto.Length + 1]; // desde[i]: dónde empieza la última palabra de los i primeros
    for (int i = 1; i <= texto.Length; i++)
    {
        desde[i] = -1; // de momento, no se puede
        for (int j = 0; j < i && desde[i] < 0; j++)
            if (desde[j] >= 0 && palabras.Contains(texto[j..i])) desde[i] = j;
    }
    if (desde[^1] < 0) return null;
    var sale = new Stack<string>();
    for (int i = texto.Length; i > 0; i = desde[i]) sale.Push(texto[desde[i]..i]); // de atrás hacia delante
    return string.Join(" ", sale);
}
// @fin
