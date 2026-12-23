Console.WriteLine(Cima([2, 5, 9, 14, 17, 11, 6, 3]));

// @mostrar
static int Cima(int[] lista)
{
    int izq = 0, der = lista.Length - 1;
    while (izq < der)
    {
        int tercio = (der - izq) / 3;
        int a = izq + tercio, b = der - tercio;
        if (lista[a] < lista[b]) izq = a + 1; // en a todavía se sube
        else der = b - 1; // en b ya se baja
    }
    return izq;
}
// @fin
