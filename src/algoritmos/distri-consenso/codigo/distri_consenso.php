<?php

// @mostrar
function gana(array $apuntes, int $candidato): bool // cada uno vota solo a quien sabe tanto como él
{
    $votos = count(array_filter($apuntes, fn($suyos) => $apuntes[$candidato] >= $suyos));
    return $votos > intdiv(count($apuntes), 2); // más de la mitad
}

function definitivos(array $apuntes): int // los que ya tiene la mayoría
{
    rsort($apuntes);
    return $apuntes[intdiv(count($apuntes), 2)];
}
// @fin

$apuntes = [5, 5, 4, 3, 3];
echo gana($apuntes, 0) ? 'si' : 'no', ' ', gana($apuntes, 4) ? 'si' : 'no', "\n";
echo definitivos($apuntes), "\n";
