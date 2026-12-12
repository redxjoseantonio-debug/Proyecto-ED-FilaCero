#include "Cola.h"
#include "ColaEnlazada.h"
#include <iostream>
#include <chrono>
#include <string>

using namespace std;
using namespace chrono;

int main() {

    int tamanos[] = {100, 1000, 10000};

    cout << "===== EXPERIMENTO BIG O =====\n";

    for (int n : tamanos) {

        // Cola con arreglo
        Cola cola(n);

        Paciente paciente = {
            "T-001",
            "Paciente Prueba",
            "General",
            "08:00"
        };

        auto inicio = high_resolution_clock::now();

        for (int i = 0; i < n; i++) {
            cola.enqueue(paciente);
        }

        auto fin = high_resolution_clock::now();

        auto tiempo = duration_cast<microseconds>(
            fin - inicio
        ).count();

        cout << "\nElementos: " << n << endl;
        cout << "Cola arreglo: "
             << tiempo << " microsegundos\n";

        // Cola enlazada
        ColaEnlazada enlazada;

        inicio = high_resolution_clock::now();

        for (int i = 0; i < n; i++) {
            enlazada.enqueue("Paciente");
        }

        fin = high_resolution_clock::now();

        tiempo = duration_cast<microseconds>(
            fin - inicio
        ).count();

        cout << "Cola enlazada: "
             << tiempo << " microsegundos\n";
    }

    return 0;
}