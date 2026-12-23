<?php

// @mostrar
function cuentaUnos(int $x): int // PHP no lo trae hecho para enteros normales
{
    $unos = 0;
    while ($x !== 0) {
        $x &= $x - 1; // apaga el último 1
        $unos++;
    }
    return $unos;
}
// @fin

echo cuentaUnos(44), "\n";
echo cuentaUnos(255), "\n";
