foreach (int n in new[] { 5, 10, 20 }) Console.WriteLine(Pasos(n));

// @mostrar
static int Pasos(int n, int i = 0) // el texto son n letras a, sin ninguna b
{
    int cuenta = 0;
    for (int fin = n; fin > i; fin--) // un a+ desde i: primero, todo lo que pueda; después, una menos
    {
        cuenta += 1 + Pasos(n, fin); // otra vuelta del + de fuera; la b nunca aparece
    }
    return cuenta;
}
// @fin
