Console.WriteLine(string.Join(" ", Dias([20, 18, 19, 23, 21, 24])));

// @mostrar
static int[] Dias(int[] temperaturas)
{
    var espera = new int[temperaturas.Length];
    for (int i = temperaturas.Length - 2; i >= 0; i--) // de atrás hacia delante
    {
        int j = i + 1;
        while (temperaturas[j] <= temperaturas[i] && espera[j] > 0) j += espera[j]; // salta a uno más cálido que j
        if (temperaturas[j] > temperaturas[i]) espera[i] = j - i;
    }
    return espera;
}
// @fin
