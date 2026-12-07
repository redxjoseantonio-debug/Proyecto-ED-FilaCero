#include "Cola.h"
#include <iostream>

using namespace std;

int main() {

    Cola cola(3);

    cout << "=== PRUEBAS DE COLA ===" << endl;

    // Caso 1
    cout << "\nCaso 1: Desencolar cola vacia" << endl;
    cout << cola.desencolar() << endl;

    // Caso 2
    cout << "\nCaso 2: Ver frente de cola vacia" << endl;
    cout << cola.verFrente() << endl;

    // Caso 3
    cout << "\nCaso 3: Llenar cola" << endl;
    cola.encolar("Ana");
    cola.encolar("Luis");
    cola.encolar("Pedro");

    // Caso 4
    cout << "\nCaso 4: Intentar agregar otro elemento" << endl;
    cola.encolar("Maria");

    // Caso 5
    cout << "\nCaso 5: Vaciar cola" << endl;
    cout << cola.desencolar() << endl;
    cout << cola.desencolar() << endl;
    cout << cola.desencolar() << endl;

    // Caso 6
    cout << "\nCaso 6: Desencolar cuando ya esta vacia" << endl;
    cout << cola.desencolar() << endl;

    return 0;
}