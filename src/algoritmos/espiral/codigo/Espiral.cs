// Cada línea trae las filas, las columnas y los números de la matriz
while (Console.ReadLine() is { } linea)
{
    if (string.IsNullOrWhiteSpace(linea)) continue;
    int[] numeros = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries).Select(int.Parse).ToArray();
    int[][] matriz = numeros.Skip(2).Chunk(numeros[1]).ToArray();
    Console.WriteLine(string.Join(' ', Espiral(matriz)));
}

// @mostrar
static List<int> Espiral(int[][] matriz)
{
    var resultado = new List<int>();
    int arriba = 0;
    int abajo = matriz.Length - 1;
    int izquierda = 0;
    int derecha = matriz[0].Length - 1;
    while (arriba <= abajo && izquierda <= derecha)
    {
        for (int c = izquierda; c <= derecha; c++) resultado.Add(matriz[arriba][c]);
        arriba++;
        for (int f = arriba; f <= abajo; f++) resultado.Add(matriz[f][derecha]);
        derecha--;
        if (arriba <= abajo)
        {
            for (int c = derecha; c >= izquierda; c--) resultado.Add(matriz[abajo][c]);
            abajo--;
        }
        if (izquierda <= derecha)
        {
            for (int f = abajo; f >= arriba; f--) resultado.Add(matriz[f][izquierda]);
            izquierda++;
        }
    }
    return resultado;
}
// @fin
