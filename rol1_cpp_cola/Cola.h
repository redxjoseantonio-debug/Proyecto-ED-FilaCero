#ifndef COLA_H
#define COLA_H

#include <string>

class Cola {
private:
    static const int CAPACIDAD = 100;
    std::string elementos[CAPACIDAD];
    int frente;
    int final;

public:
    Cola();

    // Agrega un elemento al final de la cola
    void enqueue(std::string dato);

    // Elimina el elemento del frente
    void dequeue();

    // Devuelve el elemento del frente
    std::string front();

    // Verifica si la cola está vacía
    bool estaVacia();

    // Devuelve la cantidad de elementos
    int tamano();

    // Muestra los elementos de la cola
    void mostrar();
};

#endif