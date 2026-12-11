// PilaEstatica.cpp - Rol 2: implementacion de la pila con arreglo
#include "PilaEstatica.h"
#include <iostream>
#include <stdexcept>
using namespace std;

PilaEstatica::PilaEstatica(int capacidad) : datos(nullptr), tope(-1), cap(capacidad) {
    datos = new string[cap];
}

PilaEstatica::~PilaEstatica() {
    delete[] datos;
}

void PilaEstatica::push(const string& x) {
    if (estaLlena()) throw runtime_error("PilaEstatica llena: no se puede hacer push");
    tope++;
    datos[tope] = x;
}

void PilaEstatica::pop() {
    if (estaVacia()) throw runtime_error("PilaEstatica vacia: no se puede hacer pop");
    datos[tope] = "";   // libera el texto guardado en esa posicion
    tope--;
}

string PilaEstatica::peek() const {
    if (estaVacia()) return "";
    return datos[tope];
}

bool PilaEstatica::estaVacia() const {
    return tope == -1;
}

int PilaEstatica::tamano() const {
    return tope + 1;
}

void PilaEstatica::mostrar() const {
    if (estaVacia()) {
        cout << "  (pila estatica vacia)\n";
        return;
    }
    cout << "  --- TOPE ---\n";
    for (int i = tope; i >= 0; i--)
        cout << "  [" << i + 1 << "] " << datos[i] << "\n";
    cout << "  --- BASE ---\n";
}

bool PilaEstatica::estaLlena() const {
    return tope == cap - 1;
}

int PilaEstatica::capacidad() const {
    return cap;
}
