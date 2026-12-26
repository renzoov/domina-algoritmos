Console.WriteLine((LlegaAUno(19) ? "si" : "no") + " " + (LlegaAUno(4) ? "si" : "no"));

// @mostrar
static int Sigue(int n) // la «flecha» de n
{
    int s = 0;
    for (; n > 0; n /= 10) s += (n % 10) * (n % 10);
    return s;
}

static bool LlegaAUno(int n)
{
    int lento = n, rapido = n;
    do
    {
        lento = Sigue(lento);
        rapido = Sigue(Sigue(rapido));
    } while (lento != rapido); // siempre acaban en un ciclo
    return lento == 1; // el del 1 se señala a sí mismo
}
// @fin
