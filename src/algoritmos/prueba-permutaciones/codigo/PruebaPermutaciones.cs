string[] xs = ["A", "B", "C"];
Console.WriteLine(string.Join(" ", Ordenes(xs)));

// @mostrar
static List<string> Ordenes(string[] letras)
{
    List<string> hallados = [], orden = [];
    var usada = new bool[letras.Length];
    void Probar()
    {
        if (orden.Count == letras.Length)
        {
            hallados.Add(string.Concat(orden));
            return;
        }
        for (int i = 0; i < letras.Length; i++)
        {
            if (usada[i]) continue; // ya está puesta
            usada[i] = true; // elegir
            orden.Add(letras[i]);
            Probar(); // seguir
            orden.RemoveAt(orden.Count - 1); // deshacer las dos cosas
            usada[i] = false;
        }
    }
    Probar();
    return hallados;
}
// @fin
