import Nodo from "./Nodo";

export default class ListaEnlazada<T> {
    private cabeza: Nodo<T> | null;
    private cola: Nodo<T> | null;

    constructor() {
        this.cabeza = null;
        this.cola = null;
    }

    agregarInicio(dato: T): void {
        const nuevo = new Nodo<T>(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            nuevo.setSiguiente(this.cabeza);
            this.cabeza = nuevo;
        }
    }

    agregarFinal(dato: T): void {
        const nuevo = new Nodo<T>(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola!.setSiguiente(nuevo);
            this.cola = nuevo;
        }
    }

    insertarDespuesDe(ref: T, dato: T): boolean {
        let actual = this.cabeza;

        while (actual !== null) {
            if (actual.getDato() === ref) {
                const nuevo = new Nodo<T>(dato);

                nuevo.setSiguiente(actual.getSiguiente());
                actual.setSiguiente(nuevo);

                if (actual === this.cola) {
                    this.cola = nuevo;
                }
                return true;
            }
            actual = actual.getSiguiente();
        }
        return false;
    }
    
    buscar(dato: T): Nodo<T> | null {
        let actual = this.cabeza;

        while (actual !== null) {
            if (actual.getDato() === dato) {
                return actual;
            }
            actual = actual.getSiguiente();
        }
        return null;
    }

    eliminar(dato: T): boolean {
        if (this.cabeza === null) {
            return false;
        }
        if (this.cabeza.getDato() === dato) {
            this.cabeza = this.cabeza.getSiguiente();

            if (this.cabeza === null) {
                this.cola = null;
            }
            return true;
        }
        let actual = this.cabeza.getSiguiente();
        let anterior = this.cabeza;

        while (actual !== null) {
            if (actual.getDato() === dato) {
                anterior.setSiguiente(actual.getSiguiente());

                if (actual === this.cola) {
                    this.cola = anterior;
                }
                return true;
            }
            anterior = actual;
            actual = actual.getSiguiente();
        }
        return false;
    }

    tamano(): number {
        let contador = 0;
        let actual = this.cabeza;

        while (actual !== null) {
            contador++;
            actual = actual.getSiguiente();
        }
        return contador;
    }

    estaVacia(): boolean {
        return this.cabeza === null;
    }

    mostrar(): void{
        let actual = this.cabeza;

        while (actual !== null) {
            console.log(actual.getDato());
            actual = actual.getSiguiente();
        }
    }

    contarRecursivo(): number {
        return this.contarDesde(this.cabeza);
    }

    private contarDesde(nodo: Nodo<T> | null): number {
        if (nodo === null) {
            return 0;
        }
        const dato = nodo.getDato() as any;

        if (dato.consultorioAbierto === true) {
            return 1 + this.contarDesde(nodo.getSiguiente());
        }
        return this.contarDesde(nodo.getSiguiente());
    }

    mostrarAlReves(): T[] {
        const datos: T[] = [];
        this.mostrarDesde(this.cabeza, datos);
        return datos;
    }

    private mostrarDesde(nodo: Nodo<T> | null, datos: T[]): void {
        if (nodo === null) {
            return;
        }
        this.mostrarDesde(nodo.getSiguiente(), datos);
        datos.push(nodo.getDato());
    }

    agregarOrdenado(dato: T, obtenerHorario: (dato: T) => string): void {
        const nuevo = new Nodo<T>(dato);

        if (this.cabeza === null ){
            this.cabeza = nuevo;
            this.cola = nuevo;
            return;
        }
        if (obtenerHorario(dato) < obtenerHorario(this.cabeza.getDato())) {
            nuevo.setSiguiente(this.cabeza);
            this.cabeza = nuevo;
            return;
        }
        let actual = this.cabeza;
        while (
            actual.getSiguiente() !== null &&
            obtenerHorario(actual.getSiguiente()!.getDato()) < obtenerHorario(dato)
        ) {
            actual = actual.getSiguiente()!;
        }
        nuevo.setSiguiente(actual.getSiguiente());
        actual.setSiguiente(nuevo);

        if (actual === this.cola) {
            this.cola = nuevo;
        }
    }

    obtenerDatos(): T[] {
        const datos: T[] = [];
        let actual = this.cabeza;

        while (actual !== null) {
            datos.push(actual.getDato());
            actual = actual.getSiguiente();
        }

        return datos;
    }

    buscarPorNombre(nombre: string): Nodo<T> | null {
        let actual = this.cabeza;

        while (actual !== null) {
            const dato = actual.getDato() as any;

            if (dato.nombre === nombre) {
                return actual;
            }
            actual = actual.getSiguiente();
        }
        return null;
    }
}