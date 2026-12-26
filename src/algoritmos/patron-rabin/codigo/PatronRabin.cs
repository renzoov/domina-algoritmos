Console.WriteLine(Buscar("3141592653", "265"));

// @mostrar
static int Buscar(string texto, string patron)
{
    const long Base = 256, M = 1_000_003; // M: un primo
    int n = texto.Length, m = patron.Length;
    if (m > n) return -1;
    long huella = 0, ventana = 0, alta = 1; // alta: lo que vale la primera letra
    for (int i = 1; i < m; i++) alta = alta * Base % M;
    for (int i = 0; i < m; i++)
    {
        huella = (huella * Base + patron[i]) % M;
        ventana = (ventana * Base + texto[i]) % M;
    }
    for (int i = 0; i + m <= n; i++)
    {
        if (ventana == huella && texto.Substring(i, m) == patron) return i; // misma huella: se comprueba
        if (i + m == n) break;
        long queda = (ventana + M - texto[i] * alta % M) % M; // sale una letra…
        ventana = (queda * Base + texto[i + m]) % M; // …y entra otra
    }
    return -1;
}
// @fin
