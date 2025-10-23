/*
ESTRUCTURAS DE DATOS ORDENADAS
Se va a controlar un inventario de productos que se almacenaran ordenados por su código, de estos productos se guarda el código, nombre, cantidad y costo, utilizando una estructura tipo lista doblemente enlazada.
Podremos agregar, buscar por código, eliminar por código, recuperar el listado como texto, extraer el primer elemento (devolverlo y eliminarlo), extraer el último elemento, recuperar el listado en orden inverso.
*/

export class Inventario {
    constructor() {
        this.primero = null;
    }

    agregar(producto) { // agrega en orden
        if (this.primero === null) { // si la lista está vacía
            this.primero = producto;
            return producto;
        } else if (this.buscar(producto.codigo)) { // si el código ya existe
            return null;
        } else if (producto.codigo < this.primero.codigo) { // si va al inicio
            this.primero.anterior = producto;
            producto.siguiente = this.primero;
            this.primero = producto;
            return producto;
        } else { // Si no va al inicio
            let actual = this.primero;
            while (actual.siguiente && actual.siguiente.codigo < producto.codigo) {
                actual = actual.siguiente;
            }
            producto.siguiente = actual.siguiente;
            if (actual.siguiente) {
                actual.siguiente.anterior = producto;
            }
            actual.siguiente = producto;
            producto.anterior = actual;
            return producto;
        }
    }

    extraerPrimero() {
        if (!this.primero) {
            return null;
        } else {
            let x = this.primero
            this.primero = this.primero.siguiente;
            return x;
        }
    }

    buscar(codigo) { // busca por código
        let actual = this.primero;
        while (actual) {
            if (actual.codigo === codigo) {
                return actual;
            }
            actual = actual.siguiente;
        }
        return null;
    }


    eliminar(codigo) {
        let actual = this.primero;

        // Si la lista está vacía
        if (!actual) {
            return null;
        }

        // Buscar el nodo a eliminar
        while (actual && actual.codigo !== codigo) {
            actual = actual.siguiente;
        }

        // Si no se encontró el código
        if (!actual) {
            return null;
        }

        // Guardar el nodo a eliminar para retornarlo
        let eliminado = actual;

        // Caso 1: Es el único elemento
        if (!actual.anterior && !actual.siguiente) {
            this.primero = null;
        }
        // Caso 2: Es el primer elemento
        else if (!actual.anterior) {
            this.primero = actual.siguiente;
            this.primero.anterior = null;
        }
        // Caso 3: Es el último elemento
        else if (!actual.siguiente) {
            actual.anterior.siguiente = null;
        }
        // Caso 4: Es un elemento del medio
        else {
            actual.anterior.siguiente = actual.siguiente;
            actual.siguiente.anterior = actual.anterior;
        }

        // Limpiar las referencias del nodo eliminado
        eliminado.anterior = null;
        eliminado.siguiente = null;
        return eliminado;
    }


    listarHtml() {
        let resultado = "<h3>Listado de productos:</h3>";
        let actual = this.primero;
        while (actual) {
            resultado += actual.infoHtml();
            actual = actual.siguiente;
        }
        return resultado;
    }
    listarHtmlInverso() {
        let resultado = "<h3>Listado de productos (inverso):</h3>";
        let actual = this._ultimo();
        while (actual) {
            resultado += actual.infoHtml();
            actual = actual.anterior;
        }
        return resultado;
    }
    _ultimo() {
        let actual = this.primero;
        while (actual && actual.siguiente) {
            actual = actual.siguiente;
        }
        return actual;
    }
}