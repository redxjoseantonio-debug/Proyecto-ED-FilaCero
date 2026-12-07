#include "Cola.h"
#include <iostream>

using namespace std;

int main() {

    Cola cola(10);
    int opcion;
    string nombre;

    do {

        cout << "\n===== FILA CERO =====" << endl;
        cout << "1. Registrar estudiante" << endl;
        cout << "2. Atender estudiante" << endl;
        cout << "3. Ver siguiente estudiante" << endl;
        cout << "4. Salir" << endl;
        cout << "Seleccione una opcion: ";
        cin >> opcion;

        switch(opcion) {

            case 1:
                cout << "Nombre del estudiante: ";
                cin >> nombre;
                cola.encolar(nombre);
                cout << "Estudiante registrado." << endl;
                break;

            case 2:
                cout << "Atendido: "
                     << cola.desencolar()
                     << endl;
                break;

            case 3:
                cout << "Siguiente estudiante: "
                     << cola.verFrente()
                     << endl;
                break;

            case 4:
                cout << "Fin del programa." << endl;
                break;

            default:
                cout << "Opcion invalida." << endl;
        }

    } while(opcion != 4);

    return 0;
}