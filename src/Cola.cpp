#include "Cola.h"
#include <iostream>

using namespace std;

Cola::Cola(int capacidad) {
    this->capacidad = capacidad;
    elementos = new string[capacidad];

    frente = 0;
    final = -1;
}

Cola::~Cola() {
    delete[] elementos;
}

bool Cola::estaVacia() {
    return final < frente;
}

bool Cola::estaLlena() {
    return final == capacidad - 1;
}

void Cola::encolar(string dato) {

    if (estaLlena()) {
        cout << "Cola llena" << endl;
        return;
    }

    final++;
    elementos[final] = dato;
}

string Cola::desencolar() {

    if (estaVacia()) {
        return "COLA_VACIA";
    }

    string dato = elementos[frente];
    frente++;

    return dato;
}

string Cola::verFrente() {

    if (estaVacia()) {
        return "COLA_VACIA";
    }

    return elementos[frente];
}