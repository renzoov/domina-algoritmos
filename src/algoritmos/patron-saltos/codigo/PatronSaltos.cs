Console.WriteLine(Buscar("UN GATO Y UN PERRO", "PERRO"));

// @mostrar
static int Buscar(string texto, string patron)
{
    int n = texto.Length, m = patron.Length;
    var salto = new Dictionary<char, int>(); // cuánto avanzar según la última letra de la ventana
    for (int i = 0; i < m - 1; i++) salto[patron[i]] = m - 1 - i; // si se repite, vale la de más a la derecha
    for (int i = 0; i + m <= n;)
    {
        int j = m - 1;
        while (j >= 0 && texto[i + j] == patron[j]) j--; // de derecha a izquierda
        if (j < 0) return i;
        i += salto.GetValueOrDefault(texto[i + m - 1], m); // si no está en el patrón, se salta entero
    }
    return -1;
}
// @fin
