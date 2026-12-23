// @mostrar
#[derive(Default)]
struct Nodo {
    claves: Vec<i32>,
    hijos: Vec<Nodo>, // vacía si es una hoja
}

struct ArbolB {
    maximo: usize,
    raiz: Nodo,
}

impl ArbolB {
    fn nuevo(maximo: usize) -> Self {
        Self { maximo, raiz: Nodo::default() }
    }

    fn insertar_todos(&mut self, xs: &[i32]) {
        for &x in xs {
            if let Some((clave, der)) = Self::mete(&mut self.raiz, x, self.maximo) {
                let izq = std::mem::take(&mut self.raiz); // un nivel más
                self.raiz = Nodo { claves: vec![clave], hijos: vec![izq, der] };
            }
        }
    }

    fn mete(n: &mut Nodo, x: i32, maximo: usize) -> Option<(i32, Nodo)> {
        let Err(i) = n.claves.binary_search(&x) else { return None }; // ya estaba
        if n.hijos.is_empty() {
            n.claves.insert(i, x);
        } else if let Some((clave, der)) = Self::mete(&mut n.hijos[i], x, maximo) {
            n.claves.insert(i, clave); // un hijo se ha dividido
            n.hijos.insert(i + 1, der);
        }
        if n.claves.len() <= maximo {
            return None;
        }
        let m = n.claves.len() / 2; // dividir: sube la del medio
        let claves = n.claves.split_off(m + 1);
        let hijos = if n.hijos.is_empty() { vec![] } else { n.hijos.split_off(m + 1) };
        Some((n.claves.pop()?, Nodo { claves, hijos }))
    }

    fn esta(&self, x: i32) -> bool {
        let mut n = &self.raiz;
        loop {
            match n.claves.binary_search(&x) {
                Ok(_) => return true,
                Err(_) if n.hijos.is_empty() => return false,
                Err(i) => n = &n.hijos[i],
            }
        }
    }

    fn niveles(&self) -> i32 {
        let (mut n, mut c) = (&self.raiz, 1);
        while let Some(h) = n.hijos.first() {
            n = h;
            c += 1;
        }
        c
    }
}
// @fin

fn main() {
    let mut a = ArbolB::nuevo(3);
    a.insertar_todos(&[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    println!("{}", a.niveles());
    println!("{}", if a.esta(7) { "si" } else { "no" });
    println!("{}", if a.esta(11) { "si" } else { "no" });
}
