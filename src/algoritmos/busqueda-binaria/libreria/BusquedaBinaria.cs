// Cada línea de la entrada trae el número que se busca y, después, la lista ordenada
while (Console.ReadLine() is { } linea)
{
    if (string.IsNullOrWhiteSpace(linea)) continue;
    int[] numeros = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries).Select(int.Parse).ToArray();
    Console.WriteLine(Buscar(numeros[1..], numeros[0]));
}

// @mostrar
static int Buscar(int[] lista, int objetivo)
{
    int i = Array.BinarySearch(lista, objetivo);
    return i >= 0 ? i : -1; // negativo: no está
}
// @fin
