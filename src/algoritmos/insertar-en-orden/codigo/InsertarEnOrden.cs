List<int> lista = [2, 5, 8, 12];
Console.WriteLine(Donde(lista, 6));
foreach (int x in new[] { 6, 20 }) Insertar(lista, x);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static int Donde(List<int> lista, int x)
{
    int izq = 0, der = lista.Count - 1;
    while (izq <= der)
    {
        int medio = izq + (der - izq) / 2;
        if (lista[medio] < x) izq = medio + 1;
        else der = medio - 1;
    }
    return izq; // el primero que no es menor que x
}

static void Insertar(List<int> lista, int x) => lista.Insert(Donde(lista, x), x);
// @fin
