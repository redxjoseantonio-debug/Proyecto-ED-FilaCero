#include "Cola.h"

using namespace std;

// Constructor
Cola::Cola(int capacidad) {
    if (capacidad <= 0) {
        throw invalid_argument("La capacidad debe ser mayor que cero");
    }

    this->capacidad = capacidad;
    elementos = new Paciente[capacidad];

    frente = 0;
    final = 0;
    cantidad = 0;
}

// Destructor
Cola::~Cola() {
    delete[] elementos;
}

// Verificar si esta vacia
bool Cola::estaVacia() {
    return cantidad == 0;
}

// Verificar si esta llena
bool Cola::estaLlena() {
    return cantidad == capacidad;
}

// Registrar paciente
void Cola::enqueue(Paciente paciente) {
    if (estaLlena()) {
        throw overflow_error("La cola esta llena");
    }

    elementos[final] = paciente;
    final = (final + 1) % capacidad;
    cantidad++;
}

// Atender paciente
Paciente Cola::dequeue() {
    if (estaVacia()) {
        throw underflow_error("La cola esta vacia");
    }

    Paciente paciente = elementos[frente];
    frente = (frente + 1) % capacidad;
    cantidad--;

    return paciente;
}

// Consultar siguiente paciente
Paciente Cola::front() {
    if (estaVacia()) {
        throw underflow_error("La cola esta vacia");
    }

    return elementos[frente];
}

// Cantidad de pacientes
int Cola::tamano() {
    return cantidad;
}

// Mostrar pacientes
void Cola::mostrar() {
    if (estaVacia()) {
        cout << "No hay pacientes en espera.\n";
        return;
    }

    for (int i = 0; i < cantidad; i++) {
        int posicion = (frente + i) % capacidad;

        cout << elementos[posicion].id << " | "
             << elementos[posicion].nombre << " | "
             << elementos[posicion].servicio << " | "
             << elementos[posicion].hora << endl;
    }
}