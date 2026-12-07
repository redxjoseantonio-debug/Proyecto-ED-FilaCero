#ifndef COLA_ENLAZADA_H
#define COLA_ENLAZADA_H

#include "Nodo.h"

class ColaEnlazada {
private:
    Nodo* frente;
    Nodo* final;
    int cantidad;

public:
    ColaEnlazada();
    ~ColaEnlazada();

    bool estaVacia();
    void enqueue(string dato);
    string dequeue();
    string front();
    int tamano();
};

#endif