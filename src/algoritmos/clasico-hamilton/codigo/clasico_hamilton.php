<?php

// @mostrar
function vuelta(array $red): array
{
    $ruta = [0];
    $sigue = function () use (&$sigue, &$ruta, $red): bool {
        $x = array_last($ruta);
        if (count($ruta) === count($red)) return in_array(0, $red[$x], true); // ¿se puede volver?
        foreach ($red[$x] as $v) {
            if (in_array($v, $ruta, true)) continue;
            $ruta[] = $v; // se prueba
            if ($sigue()) return true;
            array_pop($ruta); // no era por ahí: se deshace
        }
        return false;
    };
    return $sigue() ? $ruta : [];
}
// @fin

$g = [[1, 2], [0, 2, 3], [0, 1, 3, 4], [1, 2, 4, 5], [2, 3, 5], [3, 4]];
echo implode(' ', vuelta($g)), "\n";
