Console.WriteLine(VidaMinima([[-1, -4, 2], [-3, -2, 5], [4, -6, -1]]));

// @mostrar
static int VidaMinima(int[][] sala)
{
    int alto = sala.Length, ancho = sala[0].Length;
    var d = new int[alto, ancho]; // d[f, c]: la vida con la que hay que entrar ahí
    for (int f = alto - 1; f >= 0; f--) // desde el final hacia el principio
        for (int c = ancho - 1; c >= 0; c--)
        {
            int abajo = f + 1 < alto ? d[f + 1, c] : int.MaxValue;
            int derecha = c + 1 < ancho ? d[f, c + 1] : int.MaxValue;
            bool ultima = f == alto - 1 && c == ancho - 1;
            int sale = ultima ? 1 : Math.Min(abajo, derecha); // al final basta con salir con 1
            d[f, c] = Math.Max(1, sale - sala[f][c]); // nunca se puede entrar con menos de 1
        }
    return d[0, 0];
}
// @fin
