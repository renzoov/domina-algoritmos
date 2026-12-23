int[] xs = [6, 1, 4, 2];
int[] ys = [1, 2, 4, 6];
Console.WriteLine(Espera(xs));
Console.WriteLine(Espera(ys));

// @mostrar
static int Espera(int[] minutos)
{
    int total = 0, reloj = 0;
    foreach (int m in minutos)
    {
        total += reloj; // lo que ha esperado esta persona
        reloj += m;
    }
    return total;
}
// @fin
