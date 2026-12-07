#ifndef NODO_H
#define NODO_H

#include <string>

using namespace std;

class Nodo {
public:
    string dato;
    Nodo* siguiente;

    Nodo(string dato) {
        this->dato = dato;
        this->siguiente = nullptr;
    }
};

#endif