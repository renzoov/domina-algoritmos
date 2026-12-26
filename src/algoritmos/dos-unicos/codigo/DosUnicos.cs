int[] xs = [1, 1, 2, 2, 2, 5];
int n = Unicos(xs);
Console.WriteLine(n);
Console.WriteLine(string.Join(" ", xs[..n]));

// @mostrar
static int Unicos(int[] xs)
{
    int escribe = 0; // hasta aquí, la lista ya está limpia
    foreach (int x in xs) // el que lee mira todos
    {
        if (escribe == 0 || x != xs[escribe - 1]) xs[escribe++] = x; // nuevo: se queda
    }
    return escribe; // cuántos valen
}
// @fin
