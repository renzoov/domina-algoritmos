<?php

// @mostrar
function esSubsecuencia(string $corta, string $larga): bool
{
    $i = 0; // cuántas letras de la corta ya están
    foreach (str_split($larga) as $c) {
        if ($i < strlen($corta) && $corta[$i] === $c) $i++; // encontrada: a por la siguiente
    }
    return $i === strlen($corta);
}
// @fin

echo esSubsecuencia('mulo', 'murcielago') ? 'si' : 'no', "\n";
echo esSubsecuencia('lomo', 'murcielago') ? 'si' : 'no', "\n";
