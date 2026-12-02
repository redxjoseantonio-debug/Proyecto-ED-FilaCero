export default class Nodo<T> {
    private dato: T;
    private siguiente: Nodo<T> | null;

    constructor(dato: T) {
        this.dato = dato;
        this.siguiente = null;
    }

    getDato(): T {
        return this.dato;
    }

    getSiguiente(): Nodo<T> | null {
        return this.siguiente;
    }

    setSiguiente(siguiente: Nodo<T> | null): void {
        this.siguiente = siguiente;
    }
}

