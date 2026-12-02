export default class Nodo {
  #dato;
  #siguiente;

  constructor(dato) {
    this.#dato = dato;
    this.#siguiente = null;
  }

  // Obtiene el dato almacenado
  getDato() {
    return this.#dato;
  }

  // Obtiene el siguiente nodo
  getSiguiente() {
    return this.#siguiente;
  }

  // Establece el enlace al siguiente nod
  setSiguiente(nodo) {
    this.#siguiente = nodo;
  }
}