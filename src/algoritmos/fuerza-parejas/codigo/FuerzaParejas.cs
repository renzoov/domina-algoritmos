int[] xs = [2, 9, 5, 1, 7, 4];
Console.WriteLine(string.Join(" ", Pareja(xs, 12)));

// @mostrar
static int[] Pareja(int[] numeros, int objetivo)
{
    for (int i = 0; i < numeros.Length; i++)
    {
        for (int j = i + 1; j < numeros.Length; j++) // solo hacia la derecha: sin repetir parejas
        {
            if (numeros[i] + numeros[j] == objetivo) return [numeros[i], numeros[j]];
        }
    }
    return []; // se probaron todas: no existe
}
// @fin
