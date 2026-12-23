<?php

// @mostrar
function unBit(int $x, int $p): array
{
    return [
        ($x >> $p) & 1,  // consultar: 0 o 1
        $x | (1 << $p),  // encender
        $x & ~(1 << $p), // apagar
        $x ^ (1 << $p),  // cambiar
    ];
}
// @fin

echo implode(' ', unBit(42, 3)), "\n";
echo implode(' ', unBit(42, 2)), "\n";
