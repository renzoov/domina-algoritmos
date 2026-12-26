int[] tonos = [98, 101, 97, 103, 180, 184, 181, 186];
var nuevos = Redondea(tonos, 32);
Console.WriteLine(string.Join(" ", nuevos));
Console.WriteLine(MayorError(tonos, nuevos));

// @mostrar
static int[] Redondea(int[] tonos, int paso) =>
    tonos.Select(x => (x + paso / 2) / paso * paso).ToArray(); // al múltiplo más cercano

static int MayorError(int[] a, int[] b) => a.Zip(b, (x, y) => Math.Abs(x - y)).Max();
// @fin
