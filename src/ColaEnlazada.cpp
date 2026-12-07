#include "ColaEnlazada.h"

ColaEnlazada::ColaEnlazada() {
    frente = nullptr;
    final = nullptr;
    cantidad = 0;
}

ColaEnlazada::~ColaEnlazada() {

    while (!estaVacia()) {
        dequeue();
    }
}

bool ColaEnlazada::estaVacia() {
    return frente == nullptr;
}

void ColaEnlazada::enqueue(string dato) {

    Nodo* nuevo = new Nodo(dato);

    if (estaVacia()) {
        frente = nuevo;
        final = nuevo;
    } else {
        final->siguiente = nuevo;
        final = nuevo;
    }

    cantidad++;
}

string ColaEnlazada::dequeue() {

    if (estaVacia()) {
        return "COLA_VACIA";
    }

    Nodo* temp = frente;
    string dato = temp->dato;

    frente = frente->siguiente;

    if (frente == nullptr) {
        final = nullptr;
    }

    delete temp;
    cantidad--;

    return dato;
}

string ColaEnlazada::front() {

    if (estaVacia()) {
        return "";
    }

    return frente->dato;
}

int ColaEnlazada::tamano() {
    return cantidad;
}