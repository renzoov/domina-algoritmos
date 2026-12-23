<?php

// @mostrar
function claves(int $n): array
{
    $halladas = [];
    probar($n, '', $halladas);
    return $halladas;
}

function probar(int $n, string $clave, array &$halladas): void
{
    if (strlen($clave) === $n) { // completa: se apunta
        $halladas[] = $clave;
        return;
    }
    foreach (['0', '1'] as $cifra) {
        if ($cifra === '1' && str_ends_with($clave, '1')) continue; // no se permite
        $clave .= $cifra; // elegir
        probar($n, $clave, $halladas); // seguir
        $clave = substr($clave, 0, -1); // deshacer
    }
}
// @fin

echo implode(' ', claves(3)), "\n";
