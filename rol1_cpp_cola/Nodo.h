#ifndef NODO_H
#define NODO_H

#include <string>

class Nodo {
public:
    std::string dato;
    Nodo* siguiente;

    Nodo(std::string dato) {
        this->dato = dato;
        this->siguiente = nullptr;
    }
};

#endif