<?php

// @mostrar
function sinRepetir(string $t): string
{
    $ultima = []; // dónde salió cada letra por última vez
    $izq = $desde = $largo = 0;
    for ($der = 0; $der < strlen($t); $der++) {
        $antes = $ultima[$t[$der]] ?? -1;
        if ($antes >= $izq) $izq = $antes + 1; // ya está dentro: de un salto, justo detrás
        $ultima[$t[$der]] = $der;
        if ($der - $izq + 1 > $largo) [$desde, $largo] = [$izq, $der - $izq + 1];
    }
    return substr($t, $desde, $largo);
}
// @fin

echo sinRepetir('casablanca'), "\n";
