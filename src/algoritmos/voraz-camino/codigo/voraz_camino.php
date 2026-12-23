<?php

// @mostrar
function voraz(array $monte): int // los hijos de $i son 2i + 1 y 2i + 2
{
    [$i, $total] = [0, $monte[0]];
    while (2 * $i + 2 < count($monte)) {
        [$izq, $der] = [2 * $i + 1, 2 * $i + 2];
        $i = $monte[$izq] >= $monte[$der] ? $izq : $der; // el mayor de los dos que ve
        $total += $monte[$i];
    }
    return $total;
}

function mejor(array $monte, int $i): int // prueba los dos lados hasta el final
{
    if ($i >= count($monte)) return 0;
    return $monte[$i] + max(mejor($monte, 2 * $i + 1), mejor($monte, 2 * $i + 2));
}
// @fin

$xs = [5, 9, 4, 1, 2, 3, 20];
echo voraz($xs), "\n";
echo mejor($xs, 0), "\n";
