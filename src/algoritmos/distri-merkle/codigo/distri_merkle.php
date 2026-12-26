<?php

// @mostrar
function mezcla(string $texto): int // de juguete: en serio se usa SHA-256
{
    return array_reduce(str_split($texto), fn($h, $letra) => ($h * 48271 + ord($letra)) % 2147483647, 2026);
}

function arbol(array $bloques): array
{
    $niveles = [array_map(mezcla(...), $bloques)]; // abajo, un hash por bloque
    while (count(end($niveles)) > 1)
        $niveles[] = array_map(fn($p) => mezcla($p[0] . ',' . end($p)), array_chunk(end($niveles), 2));
    return $niveles; // arriba, uno solo: la raíz
}

function distintos(array $a, array $b, int $nivel, int $i = 0): array
{
    if (($a[$nivel][$i] ?? null) === ($b[$nivel][$i] ?? null)) return []; // iguales: no hace falta mirar debajo
    if ($nivel === 0) return [$i];
    return [...distintos($a, $b, $nivel - 1, 2 * $i), ...distintos($a, $b, $nivel - 1, 2 * $i + 1)];
}
// @fin

$a = arbol(explode(' ', 'pan sal sol mar luz pez rio uva'));
$b = arbol(explode(' ', 'pan sal sol mar luz pes rio uva'));
echo end($a) === end($b) ? 'si' : 'no', "\n";
echo implode(' ', distintos($a, $b, count($a) - 1)), "\n";
