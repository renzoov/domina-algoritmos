// Cada línea de la entrada trae una lista
while (Console.ReadLine() is { } linea)
{
    if (string.IsNullOrWhiteSpace(linea)) continue;
    Console.WriteLine(Mayor(linea.Split(' ', StringSplitOptions.RemoveEmptyEntries).Select(int.Parse).ToArray()));
}

// @mostrar
static int Mayor(int[] lista)
{
    int candidato = lista[0];
    foreach (int numero in lista)
    {
        if (numero > candidato)
            candidato = numero;
    }
    return candidato;
}
// @fin
