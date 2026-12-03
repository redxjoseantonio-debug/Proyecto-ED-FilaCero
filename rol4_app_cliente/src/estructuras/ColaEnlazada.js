import Nodo from './Nodo';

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
  }

  // Elimina y devuelve el primer elemento
  dequeue() {
  }
   
  // Consulta el primer elemento sin eliminarlo
  front() {
  }

  // Comprueba si la cola esta vacia
  estaVacia() {
  }

  // Devuelve la cantidad de elementos
  tamano() {
  }

  // Muestra los elementos de la cola
  mostrar() {
  }
}