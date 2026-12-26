// Compresor de archivos: solución.
package main

import (
	"bufio"
	"bytes"
	"cmp"
	"compress/gzip"
	"encoding/binary"
	"encoding/hex"
	"errors"
	"fmt"
	"maps"
	"os"
	"slices"
	"strconv"
	"strings"
	"time"
)

// @parte bytes
func dos(b byte) string { return fmt.Sprintf("%02x", b) }

// Un byte, para leerlo: la letra si se puede ver, y si no, en hexadecimal
func nombre(b byte) string {
	if b >= 33 && b <= 126 {
		return string(rune(b))
	}
	return dos(b)
}

// Ida y vuelta a hexadecimal: las trae el lenguaje, hex.EncodeToString y hex.DecodeString
// @fin

// @parte huffman
type Rama struct {
	veces, turno int
	hojas        []byte
}

// De cada byte que aparece, cuántos bits mide su código
func largos(datos []byte) map[byte]int {
	veces, largo, monton := map[byte]int{}, map[byte]int{}, []Rama{}
	for _, b := range datos {
		veces[b]++
	}
	for b, v := range veces {
		largo[b] = 0
		monton = append(monton, Rama{v, int(b), []byte{b}})
	}
	if len(monton) == 1 {
		largo[datos[0]] = 1
	}
	sacaMenor := func() Rama { // son 256 como mucho: buscar a mano basta
		menor := slices.MinFunc(monton, func(a, b Rama) int { return cmp.Or(a.veces-b.veces, a.turno-b.turno) })
		monton = slices.DeleteFunc(monton, func(r Rama) bool { return r.turno == menor.turno })
		return menor
	}
	for turno := 256; len(monton) > 1; turno++ {
		a, b := sacaMenor(), sacaMenor()
		hojas := slices.Concat(a.hojas, b.hojas)
		for _, h := range hojas {
			largo[h]++ // todos bajan un piso
		}
		monton = append(monton, Rama{a.veces + b.veces, turno, hojas})
	}
	return largo
}

type Codigo struct {
	b    byte
	bits string
}

// Los códigos, solo a partir de los largos: por orden, sumando uno
func codigos(largo map[byte]int) []Codigo {
	orden := slices.SortedFunc(maps.Keys(largo), func(a, b byte) int { return cmp.Or(largo[a]-largo[b], cmp.Compare(a, b)) })
	sale, codigo, antes := []Codigo{}, 0, 0
	for _, b := range orden {
		codigo <<= largo[b] - antes
		sale = append(sale, Codigo{b, fmt.Sprintf("%0*b", largo[b], codigo)})
		codigo++
		antes = largo[b]
	}
	return sale
}

// @fin

// @parte lz77
const ventana, minimo, maximo, intentos = 4096, 3, 18, 64

// Una copia de largo bytes o, con distancia 0, un byte suelto
type Ficha struct {
	distancia, largo int
	suelto           byte
}

func fichas(datos []byte) []Ficha {
	vistos, sale := map[[3]byte][]int{}, []Ficha{} // vistos: trío de bytes -> posiciones
	for i := 0; i < len(datos); {
		mejor, distancia := 0, 0
		var donde []int
		if i+2 < len(datos) {
			donde = vistos[[3]byte(datos[i:])]
		}
		for k := len(donde) - 1; k >= max(0, len(donde)-intentos) && i-donde[k] <= ventana; k-- {
			n := 0
			for n < maximo && i+n < len(datos) && datos[donde[k]+n] == datos[i+n] {
				n++
			}
			if n > mejor {
				mejor, distancia = n, i-donde[k]
			}
		}
		if mejor < minimo {
			mejor, distancia = 1, 0
		}
		sale = append(sale, Ficha{distancia, mejor, datos[i]})
		for fin := i + mejor; i < fin; i++ {
			if i+2 < len(datos) {
				trio := [3]byte(datos[i:])
				vistos[trio] = append(vistos[trio], i)
			}
		}
	}
	return sale
}

func deshace(fs []Ficha) []byte {
	sale := []byte{}
	for _, f := range fs {
		if f.distancia == 0 {
			sale = append(sale, f.suelto)
			continue
		}
		for range f.largo {
			sale = append(sale, sale[len(sale)-f.distancia]) // byte a byte: la copia puede pisarse a sí misma
		}
	}
	return sale
}

// @fin

// @parte junta
// Grupos de 8 fichas. Delante, un byte que dice cuáles son copias
func lzABytes(datos []byte) []byte {
	sale := []byte{}
	for ocho := range slices.Chunk(fichas(datos), 8) {
		marca := len(sale)
		sale = append(sale, 0)
		for k, f := range ocho {
			if f.distancia == 0 {
				sale = append(sale, f.suelto)
				continue
			}
			sale[marca] |= 1 << k
			sale = binary.BigEndian.AppendUint16(sale, uint16((f.distancia-1)<<4|(f.largo-minimo))) // 12 bits de distancia y 4 de largo
		}
	}
	return sale
}

func bytesALz(datos []byte) []byte {
	fs := []Ficha{}
	for i := 0; i < len(datos); {
		marca := datos[i]
		i++
		for k := 0; k < 8 && i < len(datos); k++ {
			if marca>>k&1 == 0 {
				fs = append(fs, Ficha{suelto: datos[i]})
				i++
				continue
			}
			junto := int(binary.BigEndian.Uint16(datos[i:]))
			fs = append(fs, Ficha{distancia: junto>>4 + 1, largo: junto&15 + minimo})
			i += 2
		}
	}
	return deshace(fs)
}

// Cuántos bytes son, la tabla de largos y los bits, de ocho en ocho
func huffABytes(datos []byte) []byte {
	sale := binary.BigEndian.AppendUint32(nil, uint32(len(datos)))
	if len(datos) == 0 {
		return sale
	}
	largo, codigo := largos(datos), map[byte]string{}
	for _, c := range codigos(largo) {
		codigo[c.b] = c.bits
	}
	sale = append(sale, byte(len(largo)-1))
	for _, b := range slices.Sorted(maps.Keys(largo)) {
		sale = append(sale, b, byte(largo[b]))
	}
	var ocho byte
	n := 0
	for _, b := range datos {
		for _, bit := range codigo[b] {
			ocho = ocho<<1 | byte(bit-'0')
			if n++; n == 8 {
				sale = append(sale, ocho)
				ocho, n = 0, 0
			}
		}
	}
	if n > 0 {
		sale = append(sale, ocho<<(8-n)) // se rellena hasta completar el último byte
	}
	return sale
}

func bytesAHuff(datos []byte) []byte {
	total := int(binary.BigEndian.Uint32(datos))
	if total == 0 {
		return nil
	}
	fin, largo, deCodigo := 5+2*(int(datos[4])+1), map[byte]int{}, map[string]byte{}
	for i := 5; i < fin; i += 2 {
		largo[datos[i]] = int(datos[i+1])
	}
	for _, c := range codigos(largo) {
		deCodigo[c.bits] = c.b
	}
	sale, llevo := []byte{}, ""
	for _, x := range datos[fin:] {
		for _, bit := range fmt.Sprintf("%08b", x) {
			llevo += string(bit)
			if b, hay := deCodigo[llevo]; hay && len(sale) < total {
				sale = append(sale, b)
				llevo = ""
			}
		}
	}
	return sale
}

var firma = []byte("DA1")
var errFirma = errors.New("no es un archivo de este programa")

func comprime(datos []byte) []byte {
	return append(slices.Clone(firma), huffABytes(lzABytes(datos))...)
}
func descomprime(datos []byte) ([]byte, error) {
	resto, bien := bytes.CutPrefix(datos, firma)
	if !bien {
		return nil, errFirma
	}
	return bytesALz(bytesAHuff(resto)), nil
}

// @fin

// @parte etapas
func etapas(datos []byte) string {
	pon := func(que string, x []byte) string {
		return fmt.Sprintf("%s %d bytes, %d%%", que, len(x), 100*len(x)/max(1, len(datos)))
	}
	return strings.Join([]string{pon("original", datos), pon("solo lz77", lzABytes(datos)), pon("solo huffman", huffABytes(datos)), pon("los dos", comprime(datos))}, "\n")
}

// @fin

// @parte azar
func azar(s, n int) string {
	dado := func(tope int) int {
		s = s * 48271 % 2147483647
		return s % tope
	}
	for vez := range n {
		letras := []int{1, 2, 4, 256}[vez%4] // todo igual, casi igual, pocas letras, ruido
		datos := make([]byte, dado(300))
		for i := range datos {
			datos[i] = byte(dado(letras))
		}
		vuelta, err := descomprime(comprime(datos))
		if err != nil || !bytes.Equal(vuelta, datos) {
			return fmt.Sprintf("falla en el %d: %x", vez, datos)
		}
	}
	return "bien"
}

// @fin

// @parte gzip
func conGzip(datos []byte) []byte {
	var sale bytes.Buffer
	z, _ := gzip.NewWriterLevel(&sale, gzip.BestCompression)
	z.Write(datos)
	z.Close() // al cerrarse escribe lo que falta
	return sale.Bytes()
}

func comparaGzip(datos []byte) string {
	mide := func(hace func([]byte) []byte) string {
		t := time.Now()
		n := len(hace(datos))
		return fmt.Sprintf("%d bytes en %d ms", n, time.Since(t).Milliseconds())
	}
	return fmt.Sprintf("mio %s\ngzip %s", mide(comprime), mide(conGzip))
}

// @fin

func lee(archivo string) []byte {
	datos, err := os.ReadFile(archivo)
	if err != nil {
		panic(err)
	}
	return datos
}
func escribe(archivo string, datos []byte) {
	if err := os.WriteFile(archivo, datos, 0o644); err != nil {
		panic(err)
	}
}

func ordenHuffman(datos []byte) string {
	sale, bits := []string{}, 0
	for _, c := range codigos(largos(datos)) {
		veces := bytes.Count(datos, []byte{c.b})
		sale = append(sale, fmt.Sprintf("%s %d %s", nombre(c.b), veces, c.bits))
		bits += veces * len(c.bits)
	}
	return strings.Join(append(sale, fmt.Sprintf("%d bits -> %d", 8*len(datos), bits)), "\n")
}

func ordenLz77(datos []byte) string {
	sale := []string{}
	for _, f := range fichas(datos) {
		if f.distancia == 0 {
			sale = append(sale, nombre(f.suelto))
		} else {
			sale = append(sale, fmt.Sprintf("(%d,%d)", f.distancia, f.largo))
		}
	}
	return strings.Join(sale, " ")
}

func haz(orden string, a []string) string {
	texto := []byte(strings.Join(a, " "))
	switch orden {
	case "bytes":
		return fmt.Sprintf("% x", texto)
	case "huffman":
		return ordenHuffman(texto)
	case "lz77":
		return ordenLz77(texto)
	case "comprime":
		return hex.EncodeToString(comprime(texto))
	case "descomprime":
		datos, _ := hex.DecodeString(a[0])
		sale, err := descomprime(datos)
		if err != nil {
			return err.Error()
		}
		return string(sale)
	case "guarda":
		datos := lee(a[0])
		sale := comprime(datos)
		escribe(a[1], sale)
		return fmt.Sprintf("%d -> %d bytes", len(datos), len(sale))
	case "abre":
		datos, err := descomprime(lee(a[0]))
		if err != nil {
			return err.Error()
		}
		escribe(a[1], datos)
		return fmt.Sprintf("%d bytes", len(datos))
	case "iguales":
		if bytes.Equal(lee(a[0]), lee(a[1])) {
			return "si"
		}
		return "no"
	case "etapas":
		return etapas(lee(a[0]))
	case "azar":
		return azar(num(a[0]), num(a[1]))
	case "gzip":
		return comparaGzip(lee(a[0]))
	}
	return "no conozco esa orden"
}

func num(x string) int {
	n, _ := strconv.Atoi(x)
	return n
}

func main() {
	entra := bufio.NewScanner(os.Stdin)
	entra.Buffer(nil, 1<<24)
	for entra.Scan() {
		partes := strings.Fields(entra.Text())
		if len(partes) == 0 {
			continue
		}
		if sale := haz(partes[0], partes[1:]); sale != "" {
			fmt.Println(sale)
		}
	}
}
