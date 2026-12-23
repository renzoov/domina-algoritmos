// Cada línea trae cuántos lugares se rota y, después, la lista
while (Console.ReadLine() is { } linea)
{
    if (string.IsNullOrWhiteSpace(linea)) continue;
    int[] numeros = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries).Select(int.Parse).ToArray();
    int[] lista = numeros[1..];
    Rotar(lista, numeros[0]);
    Console.WriteLine(string.Join(' ', lista));
}

// @mostrar
static void Rotar(int[] lista, int k)
{
    int n = lista.Length;
    if (n == 0) return;
    k = k % n;
    if (k == 0) return;
    Invertir(lista, 0, n - 1);
    Invertir(lista, 0, k - 1);
    Invertir(lista, k, n - 1);
}

static void Invertir(int[] lista, int desde, int hasta)
{
    while (desde < hasta)
    {
        (lista[desde], lista[hasta]) = (lista[hasta], lista[desde]);
        desde++;
        hasta--;
    }
}
// @fin
