Console.WriteLine(Casilla("amor", 101));
Console.WriteLine(Casilla("roma", 101));

// @mostrar
static int Casilla(string texto, int casillas)
{
    int h = 0;
    foreach (char c in texto)
    {
        h = (h * 31 + c) % casillas;
    }
    return h;
}
// @fin
