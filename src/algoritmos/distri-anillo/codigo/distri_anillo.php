<?php

// @mostrar
function mezcla(string $texto): int // un hash de 31 bits, bien revuelto
{
    $h = 2026;
    foreach (str_split($texto) as $letra) $h = ($h * 48271 + ord($letra)) % 2147483647;
    for ($i = 0; $i < 3; $i++) $h = ($h ^ ($h >> 15)) * 48271 % 2147483647;
    return $h;
}

class Anillo
{
    private array $puntos = []; // parejas [sitio, servidor], en orden

    public function llega(string $servidor, int $copias = 100): void
    {
        for ($i = 0; $i < $copias; $i++) $this->puntos[] = [mezcla("$servidor#$i"), $servidor]; // en muchos sitios
        sort($this->puntos);
    }

    public function deQuien(string $clave): string // el primer punto siguiendo el círculo
    {
        $h = mezcla($clave);
        [$a, $b] = [0, count($this->puntos)];
        while ($a < $b) {
            $m = intdiv($a + $b, 2);
            if ($this->puntos[$m][0] < $h) $a = $m + 1;
            else $b = $m;
        }
        return $this->puntos[$a % count($this->puntos)][1];
    }
}
// @fin

$claves = array_map(fn($i) => "clave$i", range(0, 999));
$anillo = new Anillo();
foreach (['A', 'B', 'C', 'D'] as $s) $anillo->llega($s);
$antes = array_map($anillo->deQuien(...), $claves);
$anillo->llega('E');
$conResto = count(array_filter($claves, fn($c) => mezcla($c) % 4 !== mezcla($c) % 5));
$conAnillo = count(array_filter($claves, fn($c, $i) => $anillo->deQuien($c) !== $antes[$i], ARRAY_FILTER_USE_BOTH));
echo "$conResto $conAnillo\n";
