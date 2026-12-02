#ifndef COLAENLAZADA_H
#define COLAENLAZADA_H

#include <string>
#include "Nodo.h"

class ColaEnlazada {
private:
    Nodo* frente;
    Nodo* final;
    int cantidad;

public:
    ColaEnlazada();

    // Agrega un elemento al final
    void enqueue(std::string dato);

    // Elimina elemento del frente
    void dequeue();

    // Devuelve el elemento del frente
    std::string front();

    // Verifica si está vacía
    bool estaVacia();

    // Devuelve cantidad de elementos
    int tamano();

    // Muestra la cola
    void mostrar();

    // Destructor
    ~ColaEnlazada();
};

#endif