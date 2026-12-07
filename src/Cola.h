#ifndef COLA_H
#define COLA_H

#include <string>

using namespace std;

class Cola {
private:
    string* elementos;
    int frente;
    int final;
    int capacidad;

public:
    Cola(int capacidad);
    ~Cola();

    bool estaVacia();
    bool estaLlena();

    void encolar(string dato);
    string desencolar();
    string verFrente();
};

#endif