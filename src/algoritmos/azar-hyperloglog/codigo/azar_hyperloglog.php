<?php

// @mostrar
function mezcla(string $texto): int // un hash de 31 bits, bien revuelto
{
    $h = 2026;
    foreach (str_split($texto) as $letra) $h = ($h * 48271 + ord($letra)) % 2147483647;
    for ($i = 0; $i < 3; $i++) $h = ($h ^ ($h >> 15)) * 48271 % 2147483647;
    return $h;
}

function distintos(iterable $visitas, int $m = 256): int
{
    $racha = array_fill(0, $m, 0);
    foreach ($visitas as $v) {
        $h = mezcla($v);
        [$grupo, $resto, $r] = [$h % $m, intdiv($h, $m), 1];
        while ($resto % 2 === 0 && $r < 24) { // ceros seguidos al final, más uno
            $resto = intdiv($resto, 2);
            $r++;
        }
        $racha[$grupo] = max($racha[$grupo], $r); // solo se guarda la mejor racha
    }
    $total = 0.7183 * $m * $m / array_sum(array_map(fn($r) => 2 ** -$r, $racha));
    $vacios = count(array_keys($racha, 0));
    if ($total <= 2.5 * $m && $vacios) $total = $m * log($m / $vacios); // con pocos, se cuentan los grupos vacíos
    return (int) round($total);
}
// @fin

$haz = fn($n) => array_map(fn($i) => 'visita' . $i % $n, range(0, 2 * $n - 1));
echo distintos($haz(1000)), ' ', distintos($haz(20000)), "\n";
