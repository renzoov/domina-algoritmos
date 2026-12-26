Console.WriteLine(EsPalindromo("Anita, lava la tina") ? "si" : "no");
Console.WriteLine(EsPalindromo("Casa roja") ? "si" : "no");

// @mostrar
static bool EsPalindromo(string frase)
{
    int i = 0, j = frase.Length - 1;
    while (i < j)
    {
        if (!char.IsLetterOrDigit(frase[i])) i++; // un espacio o un signo: se salta
        else if (!char.IsLetterOrDigit(frase[j])) j--;
        else if (char.ToLower(frase[i]) != char.ToLower(frase[j])) return false; // sin distinguir mayúsculas
        else { i++; j--; } // iguales: los dos se acercan
    }
    return true;
}
// @fin
