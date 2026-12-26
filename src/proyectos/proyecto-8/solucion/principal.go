// Base de datos clave-valor: solución.
package main

import (
	"bufio"
	"container/list"
	"encoding/binary"
	"fmt"
	"os"
	"slices"
	"strconv"
	"strings"
	"time"
)

var semilla = 2026

func azar(tope int) int {
	semilla = semilla * 48271 % 2147483647
	return semilla % tope
}

type Pareja struct{ clave, valor string }

// Lo que saben hacer los tres
type Almacen interface {
	pon(clave, valor string)
	dame(clave string) (string, bool)
	borra(clave string) bool
	rango(desde, hasta string) []Pareja
	cuantas() int
	datos() string
	cierra()
	trabajo() int
}

// Si algo falla con el archivo, no tiene sentido seguir
func comprueba(err error) {
	if err != nil {
		panic(err)
	}
}

// @parte hash
// Cubetas con listas. Cuando hay más de 3 claves por cada 4 cubetas, el doble de cubetas
type Hash struct {
	cubetas    [][]Pareja
	n, miradas int
}

func nuevoHash() *Hash { return &Hash{cubetas: make([][]Pareja, 8)} }

func (h *Hash) cubeta(clave string) *[]Pareja {
	n := 0
	for _, b := range []byte(clave) {
		n = (n*31 + int(b)) % 1000003
	}
	return &h.cubetas[n%len(h.cubetas)]
}

// Su cubeta y su lugar en ella: -1 si no está
func (h *Hash) busca(clave string) (*[]Pareja, int) {
	cubeta := h.cubeta(clave)
	for i, p := range *cubeta {
		h.miradas++
		if p.clave == clave {
			return cubeta, i
		}
	}
	return cubeta, -1
}

func (h *Hash) pon(clave, valor string) {
	cubeta, i := h.busca(clave)
	if i >= 0 {
		(*cubeta)[i].valor = valor
		return
	}
	*cubeta = append(*cubeta, Pareja{clave, valor})
	h.n++
	if h.n*4 <= len(h.cubetas)*3 {
		return
	}
	todas := slices.Concat(h.cubetas...)
	h.cubetas = make([][]Pareja, 2*len(h.cubetas))
	for _, p := range todas {
		suya := h.cubeta(p.clave) // cada una puede cambiar de cubeta
		*suya = append(*suya, p)
	}
}

func (h *Hash) dame(clave string) (string, bool) {
	cubeta, i := h.busca(clave)
	if i < 0 {
		return "", false
	}
	return (*cubeta)[i].valor, true
}

func (h *Hash) borra(clave string) bool {
	cubeta, i := h.busca(clave)
	if i < 0 {
		return false
	}
	*cubeta = slices.Delete(*cubeta, i, i+1)
	h.n--
	return true
}

// Aquí no hay orden: hay que mirarlas todas
func (h *Hash) rango(desde, hasta string) []Pareja {
	h.miradas += h.n
	sale := slices.DeleteFunc(slices.Concat(h.cubetas...), func(p Pareja) bool { return p.clave < desde || p.clave > hasta })
	slices.SortFunc(sale, func(a, b Pareja) int { return strings.Compare(a.clave, b.clave) })
	return sale
}

func (h *Hash) datos() string {
	llena := 0
	for _, c := range h.cubetas {
		llena = max(llena, len(c))
	}
	return fmt.Sprintf("%d claves, %d cubetas, la mas llena %d", h.n, len(h.cubetas), llena)
}
func (h *Hash) cuantas() int { return h.n }
func (h *Hash) cierra()      {}
func (h *Hash) trabajo() int { return h.miradas }

// @fin

// @parte skip
type Nodo struct {
	Pareja
	sigue []*Nodo // un siguiente por nivel
}

// Lista ordenada con atajos
type Skip struct {
	cabeza     *Nodo
	n, miradas int
}

func nuevaSkip() *Skip { return &Skip{cabeza: &Nodo{sigue: []*Nodo{nil}}} }

// En cada nivel, el último nodo con clave menor
func (s *Skip) antes(clave string) []*Nodo {
	sale, nodo := make([]*Nodo, len(s.cabeza.sigue)), s.cabeza
	for nivel := len(sale) - 1; nivel >= 0; nivel-- {
		for otro := nodo.sigue[nivel]; otro != nil; otro = nodo.sigue[nivel] {
			s.miradas++
			if otro.clave >= clave {
				break
			}
			nodo = otro
		}
		sale[nivel] = nodo
	}
	return sale
}

func (s *Skip) busca(clave string) *Nodo {
	if nodo := s.antes(clave)[0].sigue[0]; nodo != nil && nodo.clave == clave {
		return nodo
	}
	return nil
}

func (s *Skip) pon(clave, valor string) {
	previos := s.antes(clave)
	if nodo := previos[0].sigue[0]; nodo != nil && nodo.clave == clave {
		nodo.valor = valor
		return
	}
	alto := 1
	for alto < 16 && azar(2) > 0 {
		alto++ // cara o cruz para subir un nivel
	}
	nuevo := &Nodo{Pareja{clave, valor}, make([]*Nodo, alto)}
	for nivel := range alto {
		if nivel == len(previos) { // un nivel más
			s.cabeza.sigue = append(s.cabeza.sigue, nil)
			previos = append(previos, s.cabeza)
		}
		nuevo.sigue[nivel] = previos[nivel].sigue[nivel]
		previos[nivel].sigue[nivel] = nuevo
	}
	s.n++
}

func (s *Skip) dame(clave string) (string, bool) {
	if nodo := s.busca(clave); nodo != nil {
		return nodo.valor, true
	}
	return "", false
}

func (s *Skip) borra(clave string) bool {
	nodo := s.busca(clave)
	if nodo == nil {
		return false
	}
	previos := s.antes(clave)
	for nivel, otro := range nodo.sigue {
		previos[nivel].sigue[nivel] = otro
	}
	s.n--
	return true
}

// @fin

// @parte rango
// Se busca la primera y se sigue por el nivel de abajo
func (s *Skip) rango(desde, hasta string) []Pareja {
	sale := []Pareja{}
	for nodo := s.antes(desde)[0].sigue[0]; nodo != nil && nodo.clave <= hasta; nodo = nodo.sigue[0] {
		s.miradas++
		sale = append(sale, nodo.Pareja)
	}
	return sale
}

// @fin

func (s *Skip) datos() string { return fmt.Sprintf("%d claves, %d niveles", s.n, len(s.cabeza.sigue)) }
func (s *Skip) cuantas() int  { return s.n }
func (s *Skip) cierra()       {}
func (s *Skip) trabajo() int  { return s.miradas }

// @parte pagina
const largoClave, largoValor = 15, 31 // y un byte más, que dice cuánto se usa

// Una página. En una hoja, valores y la hoja siguiente. En un nodo interno, hijos
type Pagina struct {
	numero          int
	hoja, sucio     bool
	claves, valores []string
	hijos           []int
	sigue           int
}

func (n *Pagina) ancho() int { // bytes por clave
	if n.hoja {
		return 48
	}
	return 20
}

func ponTexto(b []byte, texto string) { b[0] = byte(copy(b[1:], texto)) }
func leeTexto(b []byte) string        { return string(b[1 : 1+b[0]]) }
func ponNumero(b []byte, n int)       { binary.BigEndian.PutUint32(b, uint32(n)) }
func leeNumero(b []byte) int          { return int(binary.BigEndian.Uint32(b)) }

func aBytes(n *Pagina, tamano int) []byte {
	b := make([]byte, tamano)
	binary.BigEndian.PutUint16(b[1:], uint16(len(n.claves)))
	if n.hoja {
		b[0] = 1
		ponNumero(b[3:], n.sigue)
	} else {
		ponNumero(b[3:], n.hijos[0])
	}
	for i, clave := range n.claves {
		sitio := b[8+i*n.ancho():]
		ponTexto(sitio, clave)
		if n.hoja {
			ponTexto(sitio[16:], n.valores[i])
		} else {
			ponNumero(sitio[16:], n.hijos[i+1])
		}
	}
	return b
}

func deBytes(numero int, b []byte) *Pagina {
	n := &Pagina{numero: numero, hoja: b[0] == 1}
	if n.hoja {
		n.sigue = leeNumero(b[3:])
	} else {
		n.hijos = []int{leeNumero(b[3:])}
	}
	for i := range int(binary.BigEndian.Uint16(b[1:])) {
		sitio := b[8+i*n.ancho():]
		n.claves = append(n.claves, leeTexto(sitio))
		if n.hoja {
			n.valores = append(n.valores, leeTexto(sitio[16:]))
		} else {
			n.hijos = append(n.hijos, leeNumero(sitio[16:]))
		}
	}
	return n
}

// @fin

// @parte cache
// El archivo, partido en páginas iguales, con las últimas usadas en memoria
type Paginas struct {
	archivo               *os.File
	tamano, caben, leidas int
	memoria               *list.List            // de la más olvidada a la más reciente
	donde                 map[int]*list.Element // número -> su sitio en la lista
}

func nuevasPaginas(archivo *os.File, tamano, caben int) *Paginas {
	return &Paginas{archivo: archivo, tamano: tamano, caben: caben, memoria: list.New(), donde: map[int]*list.Element{}}
}

func (p *Paginas) lee(numero int) *Pagina {
	if sitio, esta := p.donde[numero]; esta {
		p.memoria.MoveToBack(sitio)
		return sitio.Value.(*Pagina)
	}
	b := make([]byte, p.tamano)
	_, err := p.archivo.ReadAt(b, int64(numero*p.tamano))
	comprueba(err)
	p.leidas++
	n := deBytes(numero, b)
	p.recuerda(n)
	return n
}

// No escribe todavía: la marca como cambiada
func (p *Paginas) guarda(n *Pagina) {
	n.sucio = true
	p.recuerda(n)
}

func (p *Paginas) recuerda(n *Pagina) {
	if sitio, esta := p.donde[n.numero]; esta {
		p.memoria.Remove(sitio) // quitar y poner la deja la última
	}
	p.donde[n.numero] = p.memoria.PushBack(n)
	if p.memoria.Len() > p.caben {
		olvidada := p.memoria.Remove(p.memoria.Front()).(*Pagina)
		delete(p.donde, olvidada.numero)
		p.escribe(olvidada)
	}
}

func (p *Paginas) escribe(n *Pagina) {
	if n.sucio {
		_, err := p.archivo.WriteAt(aBytes(n, p.tamano), int64(n.numero*p.tamano))
		comprueba(err)
	}
	n.sucio = false
}

func (p *Paginas) vacia() {
	for sitio := p.memoria.Front(); sitio != nil; sitio = sitio.Next() {
		p.escribe(sitio.Value.(*Pagina))
	}
	p.memoria.Init()
	clear(p.donde)
}

// @fin

// @parte arbol
// La primera posición con clave mayor o igual; con pasa, la primera mayor
func posicion(claves []string, clave string, pasa bool) int {
	a, b := 0, len(claves)
	for a < b {
		m := (a + b) / 2
		if claves[m] < clave || pasa && claves[m] == clave {
			a = m + 1
		} else {
			b = m
		}
	}
	return a
}

// Árbol B+: los valores, solo en las hojas, y las hojas enlazadas
type Disco struct {
	archivo         *os.File
	raiz, n, usadas int // la página 0 es la portada
	paginas         *Paginas
}

func creaDisco(nombre string, tamano, caben int) *Disco {
	archivo, err := os.Create(nombre)
	comprueba(err)
	d := &Disco{archivo: archivo, raiz: 1, usadas: 2, paginas: nuevasPaginas(archivo, tamano, caben)}
	d.paginas.guarda(&Pagina{numero: 1, hoja: true})
	return d
}

func abreDisco(nombre string, caben int) *Disco {
	archivo, err := os.OpenFile(nombre, os.O_RDWR, 0)
	comprueba(err)
	b := make([]byte, 20)
	_, err = archivo.ReadAt(b, 0)
	comprueba(err)
	paginas := nuevasPaginas(archivo, leeNumero(b[4:]), caben)
	return &Disco{archivo, leeNumero(b[8:]), leeNumero(b[12:]), leeNumero(b[16:]), paginas}
}

func (d *Disco) hoja(clave string) *Pagina {
	n := d.paginas.lee(d.raiz)
	for !n.hoja {
		n = d.paginas.lee(n.hijos[posicion(n.claves, clave, true)])
	}
	return n
}

// La hoja, el lugar que le toca y si está
func (d *Disco) busca(clave string) (*Pagina, int, bool) {
	n := d.hoja(clave)
	i := posicion(n.claves, clave, false)
	return n, i, i < len(n.claves) && n.claves[i] == clave
}

func (d *Disco) dame(clave string) (string, bool) {
	n, i, esta := d.busca(clave)
	if !esta {
		return "", false
	}
	return n.valores[i], true
}

// El número de una página nueva
func (d *Disco) estrena() int {
	d.usadas++
	return d.usadas - 1
}

func (d *Disco) pon(clave, valor string) {
	sube, nueva := d.mete(d.raiz, clave, valor)
	if nueva == 0 {
		return
	}
	arriba := d.estrena() // se partió la raíz: el árbol crece por arriba
	d.paginas.guarda(&Pagina{numero: arriba, claves: []string{sube}, hijos: []int{d.raiz, nueva}})
	d.raiz = arriba
}

// Si la página se parte, devuelve la clave que sube y la página nueva; si no, 0
func (d *Disco) mete(numero int, clave, valor string) (string, int) {
	n := d.paginas.lee(numero)
	i := posicion(n.claves, clave, !n.hoja)
	switch {
	case !n.hoja:
		sube, nueva := d.mete(n.hijos[i], clave, valor)
		if nueva == 0 {
			return "", 0
		}
		n.claves = slices.Insert(n.claves, i, sube)
		n.hijos = slices.Insert(n.hijos, i+1, nueva)
	case i < len(n.claves) && n.claves[i] == clave:
		n.valores[i] = valor
	default:
		n.claves = slices.Insert(n.claves, i, clave)
		n.valores = slices.Insert(n.valores, i, valor)
		d.n++
	}
	sube, nueva := "", 0
	if len(n.claves) > (d.paginas.tamano-8)/n.ancho() {
		sube, nueva = d.parte(n)
	}
	d.paginas.guarda(n)
	return sube, nueva
}

func (d *Disco) parte(n *Pagina) (string, int) {
	m := len(n.claves) / 2
	sube, otra := n.claves[m], &Pagina{numero: d.estrena(), hoja: n.hoja}
	if n.hoja { // en las hojas, la que sube también se queda
		otra.claves, otra.valores, otra.sigue = slices.Clone(n.claves[m:]), slices.Clone(n.valores[m:]), n.sigue
		n.valores, n.sigue = n.valores[:m], otra.numero
	} else {
		otra.claves, otra.hijos = slices.Clone(n.claves[m+1:]), slices.Clone(n.hijos[m+1:])
		n.hijos = n.hijos[:m+1]
	}
	n.claves = n.claves[:m]
	d.paginas.guarda(otra)
	return sube, otra.numero
}

// Se quita de su hoja. Las páginas no se juntan, aunque queden vacías
func (d *Disco) borra(clave string) bool {
	n, i, esta := d.busca(clave)
	if !esta {
		return false
	}
	n.claves = slices.Delete(n.claves, i, i+1)
	n.valores = slices.Delete(n.valores, i, i+1)
	d.n--
	d.paginas.guarda(n)
	return true
}

func (d *Disco) altura() int {
	alto := 1
	for n := d.paginas.lee(d.raiz); !n.hoja; n = d.paginas.lee(n.hijos[0]) {
		alto++
	}
	return alto
}

func (d *Disco) cierra() {
	d.paginas.vacia()
	b := make([]byte, d.paginas.tamano)
	copy(b, "DA8")
	for i, x := range []int{d.paginas.tamano, d.raiz, d.n, d.usadas} {
		ponNumero(b[4+4*i:], x)
	}
	_, err := d.archivo.WriteAt(b, 0)
	comprueba(err)
	comprueba(d.archivo.Close())
}

// @fin

// @parte rango_disco
// Se baja una vez y se sigue de hoja en hoja
func (d *Disco) rango(desde, hasta string) []Pareja {
	sale := []Pareja{}
	for n := d.hoja(desde); ; n = d.paginas.lee(n.sigue) {
		for i, clave := range n.claves {
			if clave > hasta {
				return sale
			}
			if clave >= desde {
				sale = append(sale, Pareja{clave, n.valores[i]})
			}
		}
		if n.sigue == 0 {
			return sale
		}
	}
}

// @fin

func (d *Disco) datos() string {
	return fmt.Sprintf("%d claves, altura %d, %d paginas de %d", d.n, d.altura(), d.usadas, d.paginas.tamano)
}
func (d *Disco) cuantas() int { return d.n }
func (d *Disco) trabajo() int { return d.paginas.leidas }

func claveAlAzar(tope int) string { return fmt.Sprintf("k%06d", azar(tope)) }
func clavesAlAzar(n int) []string {
	sale := make([]string, n)
	for i := range sale {
		sale[i] = claveAlAzar(1000000)
	}
	return sale
}

const temporal = "temporal.db"

// @parte prueba_cache
// De cada 5 búsquedas, 4 son de unas pocas claves muy pedidas
func pruebaCache(n int) string {
	disco, claves := creaDisco(temporal, 512, 64), clavesAlAzar(n)
	for _, clave := range claves {
		disco.pon(clave, "v")
	}
	pide, sale := make([]string, 2000), []string{}
	for i := range pide {
		tope := n
		if azar(5) > 0 {
			tope = n / 50
		}
		pide[i] = claves[azar(tope)]
	}
	for _, caben := range []int{2, 8, 32, 128} {
		disco.paginas.vacia()
		disco.paginas.caben, disco.paginas.leidas = caben, 0
		for _, clave := range pide {
			disco.dame(clave)
		}
		sale = append(sale, fmt.Sprintf("cache %d: %d leidas", caben, disco.paginas.leidas))
	}
	disco.cierra()
	comprueba(os.Remove(temporal))
	return strings.Join(sale, "\n")
}

// @fin

// @parte compara
func compara(n int) string {
	claves, pide, sale := clavesAlAzar(n), make([]string, 1000), []string{}
	for i := range pide {
		pide[i] = claves[azar(n)]
	}
	orden := slices.Compact(slices.Sorted(slices.Values(claves))) // en orden y sin repetir
	medio := len(orden) / 2
	uno := func(nombre, que string, almacen Almacen) {
		for _, clave := range claves {
			almacen.pon(clave, "v")
		}
		antes := almacen.trabajo()
		for _, clave := range pide {
			almacen.dame(clave)
		}
		despues := almacen.trabajo()
		almacen.rango(orden[medio], orden[medio+99])
		sale = append(sale, fmt.Sprintf("%s: 1000 busquedas %d %s, rango %d %s", nombre, despues-antes, que, almacen.trabajo()-despues, que))
		almacen.cierra()
	}
	uno("hash", "claves", nuevoHash())
	uno("skip", "claves", nuevaSkip())
	uno("disco", "paginas", creaDisco(temporal, 4096, 8))
	comprueba(os.Remove(temporal))
	return strings.Join(sale, "\n")
}

// @fin

// @parte azar
func pruebaAzar(n int) string {
	for _, nombre := range []string{"hash", "skip", "disco"} {
		almacen, espejo := crea(nombre, temporal, 256, 3), map[string]string{}
		for vez := range n {
			clave, que, bien := claveAlAzar(150), azar(20), true
			valor, estaba := espejo[clave]
			switch {
			case que < 11:
				almacen.pon(clave, fmt.Sprintf("v%d", vez))
				espejo[clave] = fmt.Sprintf("v%d", vez)
			case que < 15:
				bien = almacen.borra(clave) == estaba
				delete(espejo, clave)
			case que < 18:
				v, hay := almacen.dame(clave)
				bien = v == valor && hay == estaba
			case que == 18:
				hasta, quiero := claveAlAzar(150), []Pareja{}
				for k, v := range espejo {
					if clave <= k && k <= hasta {
						quiero = append(quiero, Pareja{k, v})
					}
				}
				slices.SortFunc(quiero, func(a, b Pareja) int { return strings.Compare(a.clave, b.clave) })
				bien = slices.Equal(almacen.rango(clave, hasta), quiero)
			case nombre == "disco": // cerrar y volver a abrir no debe cambiar nada
				almacen.cierra()
				almacen = abreDisco(temporal, 3)
			}
			if !bien || almacen.cuantas() != len(espejo) {
				return fmt.Sprintf("falla %s en la %d: %s", nombre, vez, clave)
			}
		}
		almacen.cierra()
	}
	comprueba(os.Remove(temporal))
	return "bien"
}

// @fin

// @parte mide
func mide(n int) string {
	claves, sale := clavesAlAzar(n), []string{}
	for _, nombre := range []string{"hash", "skip", "disco"} {
		almacen, t := crea(nombre, temporal, 4096, 64), time.Now()
		for _, clave := range claves {
			almacen.pon(clave, "v")
		}
		guardar := time.Since(t)
		t = time.Now()
		for _, clave := range claves {
			almacen.dame(clave)
		}
		sale = append(sale, fmt.Sprintf("%s: guardar %d ms, buscar %d ms", nombre, guardar.Milliseconds(), time.Since(t).Milliseconds()))
		almacen.cierra()
	}
	comprueba(os.Remove(temporal))
	return strings.Join(sale, "\n")
}

// @fin

func crea(que, archivo string, tamano, caben int) Almacen {
	switch que {
	case "hash":
		return nuevoHash()
	case "skip":
		return nuevaSkip()
	}
	return creaDisco(archivo, tamano, caben)
}

var almacen Almacen

func ordenCrea(a []string) string {
	semilla = 2026 // los niveles de la skip list, siempre iguales
	a = append(a, "", "0")
	almacen = crea(a[0], a[1], num(a[2]), 64)
	return ""
}

func ordenPon(clave, valor string) string {
	if _, esDisco := almacen.(*Disco); esDisco && (len(clave) > largoClave || len(valor) > largoValor) {
		return "no cabe"
	}
	almacen.pon(clave, valor)
	return ""
}

func ordenRango(desde, hasta string) string {
	sale := []string{}
	for _, p := range almacen.rango(desde, hasta) {
		sale = append(sale, p.clave+" "+p.valor)
	}
	if len(sale) == 0 {
		return "ninguna"
	}
	return strings.Join(sale, "\n")
}

func haz(orden string, a []string) string {
	switch orden {
	case "crea":
		return ordenCrea(a)
	case "abre":
		almacen = abreDisco(a[0], 64)
		return ""
	case "cierra":
		almacen.cierra()
		return ""
	case "pon":
		return ordenPon(a[0], strings.Join(a[1:], " "))
	case "dame":
		if valor, esta := almacen.dame(a[0]); esta {
			return valor
		}
		return "no esta"
	case "borra":
		if almacen.borra(a[0]) {
			return "si"
		}
		return "no"
	case "rango":
		return ordenRango(a[0], a[1])
	case "datos":
		return almacen.datos()
	}
	semilla = num(a[0])
	switch orden {
	case "cache":
		return pruebaCache(num(a[1]))
	case "compara":
		return compara(num(a[1]))
	case "azar":
		return pruebaAzar(num(a[1]))
	case "mide":
		return mide(num(a[1]))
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
