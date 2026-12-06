import Nodo from './Nodo';

export default class PilaEnlazada {
  #tope;
  #cantidad;

  constructor() {
    this.#tope = null;
    this.#cantidad = 0;
  }

  // Agrega un elemento al tope de la pila
  push(x) {
    const nuevo = new Nodo(x);
    nuevo.setSiguiente(this.#tope);
    this.#tope = nuevo;
    this.#cantidad++;
  }

  // Elimina y devuelve el elemento del tope
  pop() {
    if (this.estaVacia()) {
      throw new Error('La pila esta vacia');
    }

    const dato = this.#tope.getDato();
    this.#tope = this.#tope.getSiguiente();
    this.#cantidad--;

    return dato;
  }

  // Consulta el elemento del tope sin eliminarlo
  peek() {
    if (this.estaVacia()) {
      return null;
    }

    return this.#tope.getDato();
  }

  // Comprueba si la pila esta vacia
  estaVacia() {
    return this.#tope === null;
  }

  // Devuelve la cantidad de elementos
  tamano() {
    return this.#cantidad;
  }

  // Muestra los elementos de la pila
  mostrar() {
    const elementos = [];
    let actual = this.#tope;

    while (actual !== null) {
      elementos.push(actual.getDato());
      actual = actual.getSiguiente();
    }

    return elementos;
  }
}