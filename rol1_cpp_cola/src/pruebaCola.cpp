#include "Cola.h"
#include <iostream>
#include <stdexcept>

using namespace std;

int main() {

    Cola cola(2);

    Paciente ana = {"T-001", "Ana Lopez", "General", "08:00"};
    Paciente luis = {"T-002", "Luis Perez", "General", "08:05"};
    Paciente maria = {"T-003", "Maria Diaz", "General", "08:10"};

    cout << "\n===== PRUEBAS DE COLA =====\n";

    // Caso 1: Cola vacia
    try {
        cola.dequeue();
    }
    catch (const underflow_error&) {
        cout << "Caso 1: Cola vacia detectada correctamente\n";
    }

    // Caso 2: Un solo elemento
    cola.enqueue(ana);

    cout << "Caso 2: Un elemento - "
         << cola.front().nombre << endl;

    // Caso 3: Cola llena
    cola.enqueue(luis);

    cout << "Caso 3: Cola llena - "
         << (cola.estaLlena() ? "Correcto" : "Error")
         << endl;

    // Caso 4: Exceder capacidad
    try {
        cola.enqueue(maria);
    }
    catch (const overflow_error&) {
        cout << "Caso 4: Capacidad excedida detectada\n";
    }

    // Caso 5: Atender en orden
    cout << "Caso 5: Atendido - "
         << cola.dequeue().nombre << endl;

    // Caso 6: Reutilizar espacio circular
    cola.enqueue(maria);

    cout << "Caso 6: Espacio reutilizado correctamente\n";

    // Caso 7: Vaciar cola
    cout << "Atendido: "
         << cola.dequeue().nombre << endl;

    cout << "Atendido: "
         << cola.dequeue().nombre << endl;

    cout << "Caso 7: Cola vacia - "
         << (cola.estaVacia() ? "Correcto" : "Error")
         << endl;

    return 0;
}