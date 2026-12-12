#ifndef COLA_H
#define COLA_H

#include "Paciente.h"
#include <stdexcept>
#include <iostream>

using namespace std;

class Cola {
private:
    Paciente* elementos;
    int frente;
    int final;
    int cantidad;
    int capacidad;

public:
    Cola(int capacidad);
    ~Cola();

    bool estaVacia();
    bool estaLlena();

    void enqueue(Paciente paciente);
    Paciente dequeue();
    Paciente front();

    int tamano();
    void mostrar();
};

#endif