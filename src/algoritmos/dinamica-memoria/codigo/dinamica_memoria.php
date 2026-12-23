<?php

// @mostrar
function fib(int $n): int
{
    $apuntado = [];
    return calcula($n, $apuntado);
}

function calcula(int $k, array &$apuntado): int
{
    if ($k < 2) return $k;
    // ??= solo calcula la primera vez; las demás, se lee
    return $apuntado[$k] ??= calcula($k - 1, $apuntado) + calcula($k - 2, $apuntado);
}
// @fin

echo fib(6), "\n";
echo fib(50), "\n";
