int[] lista = [1, 3, 3, 3, 3, 5, 8, 9];
Console.WriteLine(Extremo(lista, 3, true));
Console.WriteLine(Extremo(lista, 3, false));

// @mostrar
static int Extremo(int[] lista, int x, bool haciaIzquierda)
{
    int izq = 0, der = lista.Length - 1, respuesta = -1;
    while (izq <= der)
    {
        int medio = izq + (der - izq) / 2;
        if (lista[medio] == x)
        {
            respuesta = medio; // se anota y se sigue
            if (haciaIzquierda) der = medio - 1;
            else izq = medio + 1;
        }
        else if (lista[medio] < x) izq = medio + 1;
        else der = medio - 1;
    }
    return respuesta;
}
// @fin
