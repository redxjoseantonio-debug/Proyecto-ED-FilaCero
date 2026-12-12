#include "ArchivoTurnos.h"
#include <iostream>
#include <vector>

using namespace std;

int main() {

    vector<Paciente> pacientes =
        ArchivoTurnos::leer("../../datos/turnos.txt");

    cout << "\n===== PACIENTES FILACERO =====\n";

    if (pacientes.empty()) {
        cout << "No se encontraron pacientes.\n";
        return 1;
    }

    int general = 0;
    int laboratorio = 0;
    int vacunas = 0;

    for (const Paciente& p : pacientes) {

        cout << p.id << " | "
             << p.nombre << " | "
             << p.servicio << " | "
             << p.hora << endl;

        if (p.servicio == "General")
            general++;

        else if (p.servicio == "Laboratorio")
            laboratorio++;

        else if (p.servicio == "Vacunas")
            vacunas++;
    }

    cout << "\n===== RESUMEN =====\n";
    cout << "General: " << general << endl;
    cout << "Laboratorio: " << laboratorio << endl;
    cout << "Vacunas: " << vacunas << endl;
    cout << "Total: " << pacientes.size() << endl;

    return 0;
}
