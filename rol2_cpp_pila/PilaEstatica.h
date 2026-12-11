// PilaEstatica.h - Rol 2: pila con arreglo de tamano fijo
#ifndef PILAESTATICA_H
#define PILAESTATICA_H

#include <string>

class PilaEstatica {
private:
    std::string* datos;   // Arreglo de tamano fijo
    int tope;             // Indice del ultimo elemento (-1 si esta vacia)
    int cap;              // Capacidad maxima de la pila

public:
    // Constructor, reserva el arreglo con la capacidad indicada.
    PilaEstatica(int capacidad = 10);

    // Destructor, libera la memoria del arreglo.
    ~PilaEstatica();

    // push(x), agrega x en el tope; lanza error si la pila esta llena.
    void push(const std::string& x);

    // pop(), elimina el elemento del tope; lanza error si la pila esta vacia.
    void pop();

    // peek(), devuelve el elemento del tope sin eliminarlo; si esta vacia devuelve "".
    std::string peek() const;

    // estaVacia(), indica si la pila no tiene elementos.
    bool estaVacia() const;

    // tamano(), devuelve la cantidad de elementos almacenados.
    int tamano() const;

    // mostrar(), imprime los elementos del tope a la base.
    void mostrar() const;

    // estaLlena(), indica si se alcanzo la capacidad maxima.
    bool estaLlena() const;

    // capacidad(), devuelve la capacidad maxima de la pila.
    int capacidad() const;
};

#endif
