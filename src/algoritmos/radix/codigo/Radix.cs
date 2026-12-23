int[] lista = [170, 45, 75, 90, 2, 24, 66];
lista = Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static int[] PorCifra(int[] lista, long lugar)
{
    int[] inicio = new int[11];
    foreach (int x in lista) inicio[x / lugar % 10 + 1]++;
    for (int c = 1; c <= 10; c++) inicio[c] += inicio[c - 1]; // dónde empieza cada cifra
    int[] sale = new int[lista.Length];
    foreach (int x in lista) sale[inicio[x / lugar % 10]++] = x;
    return sale;
}

static int[] Ordenar(int[] lista)
{
    int mayor = lista.Max();
    for (long lugar = 1; mayor >= lugar; lugar *= 10) // unidades, decenas…
    {
        lista = PorCifra(lista, lugar);
    }
    return lista;
}
// @fin
