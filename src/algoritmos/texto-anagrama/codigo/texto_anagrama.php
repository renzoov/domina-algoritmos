<?php

// @mostrar
function sonAnagramas(string $a, string $b): bool
{
    if (strlen($a) !== strlen($b)) return false;
    $veces = array_fill(0, 26, 0); // un contador por letra, de la a a la z
    for ($i = 0; $i < strlen($a); $i++) {
        $veces[ord($a[$i]) - ord('a')]++; // la primera suma
        $veces[ord($b[$i]) - ord('a')]--; // la segunda resta
    }
    return array_all($veces, fn($v) => $v === 0); // todo compensado
}
// @fin

foreach ([['roma', 'amor'], ['masa', 'sama'], ['casa', 'saca'], ['casa', 'cosa']] as [$a, $b]) {
    echo sonAnagramas($a, $b) ? 'si' : 'no', "\n";
}
