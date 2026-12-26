<?php

// @mostrar
function cumple(array $formula, array $valores): bool // cada grupo necesita al menos un acierto
{
    foreach ($formula as $grupo) {
        $aciertos = array_filter($grupo, fn($x) => $valores[abs($x) - 1] === (int) ($x > 0));
        if (!$aciertos) return false;
    }
    return true;
}

function resuelve(int $n, array $formula): ?array
{
    for ($m = 0; $m < 1 << $n; $m++) { // todas las combinaciones de sí (1) y no (0)
        $valores = array_map(fn($i) => $m >> $i & 1, range(0, $n - 1));
        if (cumple($formula, $valores)) return $valores;
    }
    return null;
}
// @fin

echo implode(' ', resuelve(4, [[1, 2], [-1, 3], [-3, 4], [-2, 4], [-1, -4]])), "\n";
echo resuelve(3, [[1, 2], [-1, 3], [-2, 3], [-3]]) ? 'si' : 'no', "\n";
