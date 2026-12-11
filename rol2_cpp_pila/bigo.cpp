// bigo.cpp - Rol 2: Experimento de complejidad Big O para PilaEstatica y PilaEnlazada
// Mide el tiempo de n operaciones push() y n operaciones pop() usando std::chrono::steady_clock.
// Exporta los promedios en milisegundos (ms) y nanosegundos (ns) a bigo_resultados.csv.

#include <iostream>
#include <fstream>
#include <iomanip>
#include <chrono>
#include <string>
#include <vector>
#include <stdexcept>
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

using namespace std;
using namespace std::chrono;

// Estructura para almacenar el resultado promedio de cada prueba
struct ResultadoBigO {
    string estructura;
    int n;
    double pushTotalMs;   // Tiempo total de n operaciones push() en milisegundos
    double pushUnitNs;    // Tiempo promedio de 1 operacion push() en nanosegundos
    double popTotalMs;    // Tiempo total de n operaciones pop() en milisegundos
    double popUnitNs;     // Tiempo promedio de 1 operacion pop() en nanosegundos
};

// Ejecuta el experimento para PilaEstatica con tamano n y 'repeticiones' iteraciones
ResultadoBigO medirPilaEstatica(int n, int repeticiones) {
    double sumaPushNs = 0.0;
    double sumaPopNs = 0.0;
    const string datoPrueba = "R-001|T-001|Paciente|Diagnostico|Medicamento|Dosis|Indicaciones|11/12/2026";

    for (int r = 0; r < repeticiones; r++) {
        // La creacion de la pila queda fuera de la medicion de tiempo
        PilaEstatica pila(n);

        // 1. Medir n operaciones push()
        auto inicioPush = steady_clock::now();
        for (int i = 0; i < n; i++) {
            pila.push(datoPrueba);
        }
        auto finPush = steady_clock::now();

        // 2. Medir n operaciones pop()
        auto inicioPop = steady_clock::now();
        for (int i = 0; i < n; i++) {
            pila.pop();
        }
        auto finPop = steady_clock::now();

        sumaPushNs += duration<double, nano>(finPush - inicioPush).count();
        sumaPopNs  += duration<double, nano>(finPop - inicioPop).count();
    }

    double promPushNs = sumaPushNs / repeticiones;
    double promPopNs  = sumaPopNs / repeticiones;

    ResultadoBigO res;
    res.estructura  = "Pila estatica";
    res.n           = n;
    res.pushTotalMs = promPushNs / 1e6;          // nanosegundos a milisegundos
    res.pushUnitNs  = promPushNs / n;            // costo promedio por cada push()
    res.popTotalMs  = promPopNs / 1e6;           // nanosegundos a milisegundos
    res.popUnitNs   = promPopNs / n;             // costo promedio por cada pop()
    return res;
}

// Ejecuta el experimento para PilaEnlazada con tamano n y 'repeticiones' iteraciones
ResultadoBigO medirPilaEnlazada(int n, int repeticiones) {
    double sumaPushNs = 0.0;
    double sumaPopNs = 0.0;
    const string datoPrueba = "R-001|T-001|Paciente|Diagnostico|Medicamento|Dosis|Indicaciones|11/12/2026";

    for (int r = 0; r < repeticiones; r++) {
        // La creacion de la pila queda fuera de la medicion de tiempo
        PilaEnlazada pila;

        // 1. Medir n operaciones push()
        auto inicioPush = steady_clock::now();
        for (int i = 0; i < n; i++) {
            pila.push(datoPrueba);
        }
        auto finPush = steady_clock::now();

        // 2. Medir n operaciones pop()
        auto inicioPop = steady_clock::now();
        for (int i = 0; i < n; i++) {
            pila.pop();
        }
        auto finPop = steady_clock::now();

        sumaPushNs += duration<double, nano>(finPush - inicioPush).count();
        sumaPopNs  += duration<double, nano>(finPop - inicioPop).count();
    }

    double promPushNs = sumaPushNs / repeticiones;
    double promPopNs  = sumaPopNs / repeticiones;

    ResultadoBigO res;
    res.estructura  = "Pila enlazada";
    res.n           = n;
    res.pushTotalMs = promPushNs / 1e6;          // nanosegundos a milisegundos
    res.pushUnitNs  = promPushNs / n;            // costo promedio por cada push()
    res.popTotalMs  = promPopNs / 1e6;           // nanosegundos a milisegundos
    res.popUnitNs   = promPopNs / n;             // costo promedio por cada pop()
    return res;
}

// Guarda la tabla de resultados en formato CSV para graficar en Excel
bool exportarCSV(const string& rutaCSV, const vector<ResultadoBigO>& resultados) {
    ofstream archivo(rutaCSV.c_str());
    if (!archivo) {
        return false;
    }

    archivo << "Estructura,n,push_n_operaciones_ms,push_una_operacion_ns,pop_n_operaciones_ms,pop_una_operacion_ns\n";
    archivo << fixed << setprecision(4);

    for (size_t i = 0; i < resultados.size(); i++) {
        archivo << resultados[i].estructura << ","
                << resultados[i].n << ","
                << resultados[i].pushTotalMs << ","
                << resultados[i].pushUnitNs << ","
                << resultados[i].popTotalMs << ","
                << resultados[i].popUnitNs << "\n";
    }
    return true;
}

int main() {
    try {
        const vector<int> tamanos = {10000, 100000, 1000000};
        const int repeticiones = 3;
        vector<ResultadoBigO> resultados;

        cout << "====================================================================================\n";
        cout << " FILACERO - EXPERIMENTO BIG O (Rol 2: PilaEstatica vs PilaEnlazada)\n";
        cout << " Repeticiones por caso: " << repeticiones << " | Reloj: std::chrono::steady_clock\n";
        cout << "====================================================================================\n\n";

        for (size_t i = 0; i < tamanos.size(); i++) {
            int n = tamanos[i];
            cout << "Ejecutando pruebas para n = " << n << "...\n";
            resultados.push_back(medirPilaEstatica(n, repeticiones));
            resultados.push_back(medirPilaEnlazada(n, repeticiones));
        }

        // Imprimir tabla formateada en consola
        cout << "\n------------------------------------------------------------------------------------\n";
        cout << left << setw(16) << "Estructura"
             << right << setw(10) << "n"
             << setw(16) << "push n (ms)"
             << setw(14) << "push 1 (ns)"
             << setw(16) << "pop n (ms)"
             << setw(12) << "pop 1 (ns)" << "\n";
        cout << "------------------------------------------------------------------------------------\n";

        cout << fixed << setprecision(4);
        for (size_t i = 0; i < resultados.size(); i++) {
            cout << left << setw(16) << resultados[i].estructura
                 << right << setw(10) << resultados[i].n
                 << setw(16) << resultados[i].pushTotalMs
                 << setw(14) << resultados[i].pushUnitNs
                 << setw(16) << resultados[i].popTotalMs
                 << setw(12) << resultados[i].popUnitNs << "\n";
        }
        cout << "------------------------------------------------------------------------------------\n";

        const string archivoCSV = "bigo_resultados.csv";
        if (exportarCSV(archivoCSV, resultados)) {
            cout << "\nResultados exportados correctamente a '" << archivoCSV << "'.\n";
        } else {
            cerr << "\n[!] Error: No se pudo crear el archivo '" << archivoCSV << "'.\n";
            return 1;
        }
    } catch (const exception& e) {
        cerr << "\n[!] Error durante el experimento: " << e.what() << "\n";
        return 1;
    }

    return 0;
}