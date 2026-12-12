#include "ColaEnlazada.h"
#include <iostream>
#include <stdexcept>

using namespace std;

int main() {

    ColaEnlazada cola;

    cout << "\n===== PRUEBAS COLA ENLAZADA =====\n";

    // Caso 1: Cola vacia
    cout << "Caso 1: "
         << (cola.estaVacia() ? "Correcto" : "Error")
         << endl;

    // Caso 2: Insertar elementos
    cola.enqueue("Ana");
    cola.enqueue("Luis");
    cola.enqueue("Maria");

    cout << "Caso 2: Elementos insertados\n";

    // Caso 3: Consultar frente
    cout << "Caso 3: Frente - "
         << cola.front() << endl;

    // Caso 4: Verificar tamano
    cout << "Caso 4: Tamano - "
         << cola.tamano() << endl;

    // Caso 5: Atender en orden FIFO
    cout << "Caso 5: "
         << cola.dequeue() << endl;

    // Caso 6: Vaciar cola
    cola.dequeue();
    cola.dequeue();

    cout << "Caso 6: "
         << (cola.estaVacia() ? "Correcto" : "Error")
         << endl;

    // Caso 7: Atender vacia
    cout << "Caso 7: "
         << cola.dequeue() << endl;

    return 0;
}