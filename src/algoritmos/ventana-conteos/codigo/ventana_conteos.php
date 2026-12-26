<?php

// @mostrar
function trozoCon(string $t, string $letras): string
{
    $debe = array_count_values(str_split($letras)); // cuántas faltan; negativo: sobran
    $faltan = strlen($letras);
    $izq = 0;
    $mejor = '';
    for ($der = 0; $der < strlen($t); $der++) {
        $n = $debe[$t[$der]] ?? 0;
        if ($n > 0) $faltan--; // esta hacía falta
        $debe[$t[$der]] = $n - 1;
        while ($faltan === 0) { // están todas
            $largo = $der - $izq + 1;
            if ($mejor === '' || $largo < strlen($mejor)) $mejor = substr($t, $izq, $largo);
            if (++$debe[$t[$izq]] > 0) $faltan++; // sale una, y vuelve a faltar
            $izq++;
        }
    }
    return $mejor;
}
// @fin

echo trozoCon('xaybzcab', 'abc'), "\n";
