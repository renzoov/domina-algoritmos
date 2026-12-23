int[] lista = [30, 40, 50, 60, 5, 10, 20];
Console.WriteLine(Buscar(lista, 10));
Console.WriteLine(Buscar(lista, 7));

// @mostrar
static int Buscar(int[] lista, int x)
{
    int izq = 0, der = lista.Length - 1;
    while (izq <= der)
    {
        int medio = izq + (der - izq) / 2;
        if (lista[medio] == x) return medio;
        if (lista[izq] <= lista[medio]) // izquierda en orden
        {
            if (lista[izq] <= x && x < lista[medio]) der = medio - 1;
            else izq = medio + 1;
        }
        else // derecha en orden
        {
            if (lista[medio] < x && x <= lista[der]) izq = medio + 1;
            else der = medio - 1;
        }
    }
    return -1;
}
// @fin
