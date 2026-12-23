<?php

// @mostrar
$edades = ['ana' => 31, 'beto' => 25];
$edades['caro'] = 40;                 // agregar o cambiar
$ana = $edades['ana'];                // 31
$falta = $edades['zoe'] ?? 0;         // 0: no está
if (isset($edades['beto'])) {         // preguntar
    unset($edades['beto']);           // quitar
}
$cuantos = count($edades);            // 2
$suma = 0;
foreach ($edades as $nombre => $edad) { // recorrer
    $suma += $edad;                   // 71
}
// @fin
echo $ana, "\n", $falta, "\n", $cuantos, "\n", $suma, "\n";
