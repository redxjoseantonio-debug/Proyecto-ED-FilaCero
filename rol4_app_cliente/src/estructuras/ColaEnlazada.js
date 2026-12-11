import Nodo from './Nodo.js';

export default class ColaEnlazada {
  #frente;
  #final;
  #cantidad;

  constructor() {
    this.#frente = null;
    this.#final = null;
    this.#cantidad = 0;
  }

  // Agrega un elemento al final de la cola
  enqueue(x) {
    const nuevo = new Nodo(x);

    if (this.estaVacia()) {
      this.#frente = nuevo;
      this.#final = nuevo;
    } else {
      this.#final.setSiguiente(nuevo);
      this.#final = nuevo;
    }

    this.#cantidad++;
  }

  // Elimina y devuelve el primer elemento
  dequeue() {
    if (this.estaVacia()) {
      throw new Error('La cola esta vacia');
    }

    const dato = this.#frente.getDato();
    this.#frente = this.#frente.getSiguiente();
    this.#cantidad--;

    if (this.#frente === null) {
      this.#final = null;
    }

    return dato;
  }

  // Consulta el primer elemento sin eliminarlo
  front() {
    if (this.estaVacia()) {
      return null;
    }

    return this.#frente.getDato();
  }

  // Comprueba si la cola esta vacia
  estaVacia() {
    return this.#frente === null;
  }

  // Devuelve la cantidad de elementos
  tamano() {
    return this.#cantidad;
  }

  // Muestra los elementos de la cola
  mostrar() {
    const elementos = [];
    let actual = this.#frente;

    while (actual !== null) {
      elementos.push(actual.getDato());
      actual = actual.getSiguiente();
    }

    return elementos;
  }
}