// Cada línea de la entrada trae una lista
while (Console.ReadLine() is { } linea)
{
    if (string.IsNullOrWhiteSpace(linea)) continue;
    int[] lista = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries).Select(int.Parse).ToArray();
    Invertir(lista);
    Console.WriteLine(string.Join(' ', lista));
}

// @mostrar
static void Invertir(int[] lista)
{
    int izquierda = 0;
    int derecha = lista.Length - 1;
    while (izquierda < derecha)
    {
        (lista[izquierda], lista[derecha]) = (lista[derecha], lista[izquierda]);
        izquierda++;
        derecha--;
    }
}
// @fin
