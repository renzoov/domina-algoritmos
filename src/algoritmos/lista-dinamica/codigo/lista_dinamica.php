<?php

// @mostrar
class ListaDinamica
{
    public SplFixedArray $datos;
    public int $cantidad = 0;

    public function __construct()
    {
        $this->datos = new SplFixedArray(1);
    }

    public function agregar(int $valor): void
    {
        $capacidad = $this->datos->getSize();
        if ($this->cantidad === $capacidad) {
            $this->mudar($capacidad * 2);
        }
        $this->datos[$this->cantidad] = $valor;
        $this->cantidad++;
    }

    public function quitar(): int
    {
        if ($this->cantidad === 0) {
            throw new UnderflowException('la lista está vacía');
        }
        $this->cantidad--;
        $valor = $this->datos[$this->cantidad];
        $capacidad = $this->datos->getSize();
        if ($this->cantidad > 0 && $this->cantidad === intdiv($capacidad, 4)) {
            $this->mudar(intdiv($capacidad, 2));
        }
        return $valor;
    }

    private function mudar(int $capacidad): void
    {
        $nuevos = new SplFixedArray($capacidad);
        for ($i = 0; $i < $this->cantidad; $i++) {
            $nuevos[$i] = $this->datos[$i];
        }
        $this->datos = $nuevos;
    }
}
// @fin

// Cada línea trae números para agregar y guiones para quitar el último. Muestra cantidad/capacidad y la lista
while (($linea = fgets(STDIN)) !== false) {
    $lista = new ListaDinamica();
    foreach (preg_split('/\s+/', trim($linea)) as $campo) {
        if ($campo === '-') $lista->quitar();
        else $lista->agregar((int) $campo);
    }
    $vistos = array_slice($lista->datos->toArray(), 0, $lista->cantidad);
    echo rtrim("{$lista->cantidad}/{$lista->datos->getSize()}: " . implode(' ', $vistos)), "\n";
}
