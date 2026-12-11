// PilaEnlazada.cpp - Rol 2: implementacion de la pila con nodos
#include "PilaEnlazada.h"
#include <iostream>
#include <stdexcept>
using namespace std;

PilaEnlazada::PilaEnlazada() : cima(nullptr), cantidad(0) {}

PilaEnlazada::~PilaEnlazada() {
    while (cima != nullptr) {
        Nodo* temp = cima;
        cima = cima->siguiente;
        delete temp;
    }
}

void PilaEnlazada::push(const string& x) {
    cima = new Nodo(x, cima);   // el nuevo nodo apunta al que era la cima
    cantidad++;
}

void PilaEnlazada::pop() {
    if (estaVacia()) throw runtime_error("PilaEnlazada vacia: no se puede hacer pop");
    Nodo* temp = cima;
    cima = cima->siguiente;
    delete temp;
    cantidad--;
}

string PilaEnlazada::peek() const {
    if (estaVacia()) return "";
    return cima->dato;
}

bool PilaEnlazada::estaVacia() const {
    return cima == nullptr;
}

int PilaEnlazada::tamano() const {
    return cantidad;
}

void PilaEnlazada::mostrar() const {
    if (estaVacia()) {
        cout << "  (pila enlazada vacia)\n";
        return;
    }
    cout << "  --- TOPE ---\n";
    Nodo* actual = cima;
    int i = cantidad;
    while (actual != nullptr) {
        cout << "  [" << i << "] " << actual->dato << "\n";
        actual = actual->siguiente;
        i--;
    }
    cout << "  --- BASE ---\n";
}
