Console.WriteLine(EsSubsecuencia("mulo", "murcielago") ? "si" : "no");
Console.WriteLine(EsSubsecuencia("lomo", "murcielago") ? "si" : "no");

// @mostrar
static bool EsSubsecuencia(string corta, string larga)
{
    int i = 0; // cuántas letras de la corta ya están
    foreach (char c in larga)
    {
        if (i < corta.Length && corta[i] == c) i++; // encontrada: a por la siguiente
    }
    return i == corta.Length;
}
// @fin
