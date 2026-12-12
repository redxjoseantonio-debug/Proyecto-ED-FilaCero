#include "Recepcion.h"
#include "ArchivoTurnos.h"
#include <iostream>
#include <vector>

using namespace std;

int main() {

    Recepcion recepcion;

    vector<Paciente> pacientes =
        ArchivoTurnos::leer("../../datos/turnos.txt");

    if (pacientes.empty()) {
        cout << "No se encontraron pacientes.\n";
        return 1;
    }

    cout << "\n===== CARGANDO PACIENTES =====\n";

    for (const Paciente& p : pacientes) {
        recepcion.registrar(p);

        cout << "Registrado: "
             << p.nombre << " - "
             << p.servicio << endl;
    }

    recepcion.mostrarColas();

    recepcion.mostrarCantidad();

    return 0;
}
