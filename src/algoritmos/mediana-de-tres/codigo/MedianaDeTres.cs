Console.WriteLine(Elegir([9, 2, 5, 7, 4]));
Console.WriteLine(Elegir([1, 2, 3, 4, 5]));

// @mostrar
// La posición de la mediana entre el primero, el medio y el último
static int Elegir(int[] lista)
{
    int a = 0, b = lista.Length / 2, c = lista.Length - 1;
    if (lista[a] > lista[b]) (a, b) = (b, a);
    if (lista[b] > lista[c]) b = lista[c] > lista[a] ? c : a;
    return b;
}
// @fin
