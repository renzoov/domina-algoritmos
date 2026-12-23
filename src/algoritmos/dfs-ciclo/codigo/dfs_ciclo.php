<?php

// @mostrar
enum Estado
{
    case Nuevo;
    case EnMarcha;
    case Terminado;
}

function hayCiclo(array $red): bool
{
    $estado = array_fill(0, count($red), Estado::Nuevo);
    $baja = function (int $nodo) use (&$baja, &$estado, $red): bool {
        $estado[$nodo] = Estado::EnMarcha;
        foreach ($red[$nodo] as $v) {
            if ($estado[$v] === Estado::EnMarcha) return true; // está en el camino que nos trajo aquí
            if ($estado[$v] === Estado::Nuevo && $baja($v)) return true;
        }
        $estado[$nodo] = Estado::Terminado;
        return false;
    };
    foreach (array_keys($red) as $n) {
        if ($estado[$n] === Estado::Nuevo && $baja($n)) return true;
    }
    return false;
}
// @fin

$g = [[1], [2, 3], [4], [4], [1]];
$h = [[1], [2, 3], [4], [4], []];
echo hayCiclo($g) ? 'si' : 'no', "\n";
echo hayCiclo($h) ? 'si' : 'no', "\n";
