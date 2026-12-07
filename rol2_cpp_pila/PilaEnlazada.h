// PilaEnlazada.h - Rol 2: pila con nodos y punteros, sin limite de tamano
#ifndef PILAENLAZADA_H
#define PILAENLAZADA_H

#include <string>

class PilaEnlazada {
private:
    // Nodo, guarda un dato y el puntero al nodo siguiente (el de abajo).
    struct Nodo {
        std::string dato;
        Nodo* siguiente;
        Nodo(const std::string& d, Nodo* s = nullptr) : dato(d), siguiente(s) {}
    };

    Nodo* cima;      // Puntero al nodo del tope
    int cantidad;    // Numero de nodos

public:
    // Constructor, inicia la pila vacia.
    PilaEnlazada();

    // Destructor, libera todos los nodos.
    ~PilaEnlazada();

    // push(x), crea un nodo con x y lo coloca en el tope.
    void push(const std::string& x);

    // pop(), elimina el nodo del tope; lanza error si la pila esta vacia.
    void pop();

    // peek(), devuelve el dato del tope sin eliminarlo; si esta vacia devuelve "".
    std::string peek() const;

    // estaVacia(), indica si no hay nodos.
    bool estaVacia() const;

    // tamano(), devuelve la cantidad de nodos.
    int tamano() const;

    // mostrar(), imprime los datos del tope a la base.
    void mostrar() const;
};

#endif
