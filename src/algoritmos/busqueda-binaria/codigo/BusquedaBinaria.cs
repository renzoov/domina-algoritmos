// Cada línea de la entrada trae el número que se busca y, después, la lista ordenada
while (Console.ReadLine() is { } linea)
{
    if (string.IsNullOrWhiteSpace(linea)) continue;
    int[] numeros = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries).Select(int.Parse).ToArray();
    Console.WriteLine(BusquedaBinaria(numeros[1..], numeros[0]));
}

// @mostrar
static int BusquedaBinaria(int[] lista, int objetivo)
{
    int izquierda = 0, derecha = lista.Length - 1; // @paso inicio
    while (izquierda <= derecha)
    {
        int medio = izquierda + (derecha - izquierda) / 2; // @paso medio
        if (lista[medio] == objetivo) // @paso comparar
            return medio; // @paso encontrado
        if (lista[medio] < objetivo)
            izquierda = medio + 1; // @paso subir
        else
            derecha = medio - 1; // @paso bajar
    }
    return -1; // @paso noesta
}
// @fin
