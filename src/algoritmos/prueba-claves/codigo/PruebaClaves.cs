Console.WriteLine(string.Join(" ", Claves(3)));

// @mostrar
static List<string> Claves(int n)
{
    List<string> halladas = [];
    List<char> clave = [];
    void Probar()
    {
        if (clave.Count == n) // completa: se apunta
        {
            halladas.Add(string.Concat(clave));
            return;
        }
        foreach (char cifra in "01")
        {
            if (cifra == '1' && clave.Count > 0 && clave[^1] == '1') continue; // no se permite
            clave.Add(cifra); // elegir
            Probar(); // seguir
            clave.RemoveAt(clave.Count - 1); // deshacer
        }
    }
    Probar();
    return halladas;
}
// @fin
