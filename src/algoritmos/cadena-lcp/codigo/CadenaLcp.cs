Console.WriteLine(string.Join(" ", Lcp("banana", [5, 3, 1, 0, 4, 2])));

// @mostrar
static int[] Lcp(string t, int[] sufijos)
{
    int n = t.Length, h = 0;
    int[] puesto = new int[n], res = new int[n];
    for (int k = 0; k < n; k++) puesto[sufijos[k]] = k; // en qué puesto quedó cada sufijo
    for (int i = 0; i < n; i++) // en el orden del texto, no en el del arreglo
    {
        if (puesto[i] == 0) { h = 0; continue; } // el primero no tiene anterior
        int j = sufijos[puesto[i] - 1]; // el sufijo que va justo antes
        while (i + h < n && j + h < n && t[i + h] == t[j + h]) h++;
        res[puesto[i]] = h;
        h = Math.Max(0, h - 1); // el siguiente comparte, como mínimo, una menos
    }
    return res;
}
// @fin
