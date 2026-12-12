#include "Recepcion.h"
#include "ArchivoPendientes.h"
#include <iostream>
#include <limits>
#include <stdexcept>
#include "ArchivoTurnos.h"
#include <iomanip>
#include <sstream>
#include <unordered_set>
#include "ArchivoServicios.h"
#include <map>
#include "ReporteCierre.h"

using namespace std;

string generarId(const vector<Paciente>& pacientes) {
    int maximo = 0;

    for (const Paciente& p : pacientes) {
        if (p.id.rfind("T-", 0) == 0) {
            try {
                int numero = stoi(p.id.substr(2));

                if (numero > maximo)
                    maximo = numero;

            } catch (const exception&) {
                continue;
            }
        }
    }

    stringstream ss;
    ss << "T-" << setw(3)
       << setfill('0') << maximo + 1;

    return ss.str();
}

int main() {

    Recepcion recepcion;

    const string rutaTurnos = "../../datos/turnos.txt";
    const string rutaAtendidos = "../../datos/atendidos.txt";

    const string rutaServicios = "../../datos/servicios.txt";


map<string, int> tiemposServicio;

try {
    tiemposServicio = ArchivoServicios::leer(rutaServicios);

    cout << "Configuracion de servicios cargada.\n";

} catch (const exception& e) {
    cout << "Aviso: " << e.what() << endl;
    cout << "La consulta de espera no estara disponible.\n";
}

    try {
        vector<Paciente> pacientes =
            ArchivoPendientes::cargar(
                rutaTurnos,
                rutaAtendidos
            );

        for (const Paciente& p : pacientes) {
            recepcion.registrar(p);
        }

        cout << "\nPacientes pendientes cargados: "
             << pacientes.size() << endl;

    } catch (const exception& e) {
        cerr << "Error al cargar pacientes: "
             << e.what() << endl;
        return 1;
    }
       
    vector<Paciente> todosLosTurnos =
    ArchivoTurnos::leer(rutaTurnos);

    int opcion = 0;

    do {
    cout << "\n===== FILACERO - RECEPCION =====\n";
cout << "1. Mostrar las tres colas\n";
cout << "2. Mostrar cantidad de pacientes\n";
cout << "3. Atender paciente\n";
cout << "4. Registrar paciente\n";
cout << "5. Consultar espera estimada\n";
cout << "6. Reporte de cierre\n";
cout << "7. Salir\n";
cout << "Seleccione una opcion: ";

        if (!(cin >> opcion)) {
            cin.clear();
            cin.ignore(
                numeric_limits<streamsize>::max(), '\n'
            );
            cout << "Ingrese un numero valido.\n";
            continue;
        }

        switch (opcion) {

            case 1:
                recepcion.mostrarColas();
                break;

            case 2:
                recepcion.mostrarCantidad();
                break;

            case 3: {
                int servicio;

                cout << "\nSeleccione servicio:\n";
                cout << "1. General\n";
                cout << "2. Laboratorio\n";
                cout << "3. Vacunas\n";
                cout << "Opcion: ";

                if (!(cin >> servicio)) {
                    cin.clear();
                    cin.ignore(
                        numeric_limits<streamsize>::max(), '\n'
                    );
                    cout << "Servicio invalido.\n";
                    break;
                }

                string nombreServicio;

                if (servicio == 1)
                    nombreServicio = "General";
                else if (servicio == 2)
                    nombreServicio = "Laboratorio";
                else if (servicio == 3)
                    nombreServicio = "Vacunas";
                else {
                    cout << "Servicio invalido.\n";
                    break;
                }

                try {
                    Paciente atendido =
                        recepcion.atender(nombreServicio);

                    cout << "\n===== FILACERO - RECEPCION =====\n";
                    cout << "1. Mostrar las tres colas\n";
                    cout << "2. Mostrar cantidad de pacientes\n";
                    cout << "3. Atender paciente\n";
                    cout << "4. Registrar paciente\n";
                    cout << "5. Salir\n";
                    cout << "Seleccione una opcion: ";

                } catch (const exception& e) {
                    cout << "Error: "
                         << e.what() << endl;
                }

                break;
            }
            
            case 4: {
    Paciente nuevo;

    nuevo.id = generarId(todosLosTurnos);

    cout << "Nombre completo: ";
    cin >> ws;
    getline(cin, nuevo.nombre);

    int servicio;

    cout << "\nServicio:\n";
    cout << "1. General\n";
    cout << "2. Laboratorio\n";
    cout << "3. Vacunas\n";
    cout << "Seleccione: ";

    if (!(cin >> servicio)) {
        cin.clear();
        cin.ignore(
            numeric_limits<streamsize>::max(), '\n'
        );
        cout << "Servicio invalido.\n";
        break;
    }

    if (servicio == 1)
        nuevo.servicio = "General";
    else if (servicio == 2)
        nuevo.servicio = "Laboratorio";
    else if (servicio == 3)
        nuevo.servicio = "Vacunas";
    else {
        cout << "Servicio invalido.\n";
        break;
    }

    cout << "Hora de llegada (HH:MM): ";
    cin >> nuevo.hora;

    if (nuevo.nombre.empty() ||
        nuevo.hora.empty()) {
        cout << "Datos incompletos.\n";
        break;
    }

   try {

    // Comprobar capacidad antes de guardar
    if (!recepcion.hayEspacio(nuevo.servicio)) {
        cout << "La cola esta llena.\n";
        break;
    }

    // Guardar turno en archivo
    ArchivoTurnos::guardar(
        nuevo,
        rutaTurnos
    );

    // Agregar paciente a la cola
    recepcion.registrar(nuevo);

    // Actualizar lista de turnos
    todosLosTurnos.push_back(nuevo);

    cout << "\nPaciente registrado correctamente.\n";
    cout << "Turno asignado: "
         << nuevo.id << endl;

} catch (const exception& e) {
    cout << "Error: "
         << e.what() << endl;
}
    break;
}
case 5: {
    int opcionServicio;

    cout << "\nSeleccione servicio:\n";
    cout << "1. General\n";
    cout << "2. Laboratorio\n";
    cout << "3. Vacunas\n";
    cout << "Opcion: ";

    if (!(cin >> opcionServicio)) {
        cin.clear();
        cin.ignore(
            numeric_limits<streamsize>::max(), '\n'
        );
        cout << "Opcion invalida.\n";
        break;
    }

    string servicio;

    if (opcionServicio == 1)
        servicio = "General";
    else if (opcionServicio == 2)
        servicio = "Laboratorio";
    else if (opcionServicio == 3)
        servicio = "Vacunas";
    else {
        cout << "Servicio invalido.\n";
        break;
    }

    if (tiemposServicio.find(servicio) ==
        tiemposServicio.end()) {

        cout << "Tiempo promedio no disponible.\n";
        break;
    }

    try {
        int espera = recepcion.calcularEspera(
            servicio,
            tiemposServicio.at(servicio)
        );

        cout << "Espera estimada para un nuevo paciente: "
             << espera << " minutos.\n";

    } catch (const exception& e) {
        cout << "Error: " << e.what() << endl;
    }
       cout << "\n===== ESPERA PROMEDIO ESTIMADA =====\n";

string servicios[] = {
    "General",
    "Laboratorio",
    "Vacunas"
};

for (const string& servicio : servicios) {

    auto it = tiemposServicio.find(servicio);

    if (it == tiemposServicio.end()) {
        cout << servicio
             << ": No disponible (falta configuracion)\n";
        continue;
    }

    try {
        double promedio =
            recepcion.calcularEsperaPromedio(
                servicio,
                it->second
            );

        cout << servicio << ": "
             << promedio << " minutos\n";

    } catch (const exception& e) {
        cout << servicio << ": Error: "
             << e.what() << endl;
    }
}       

    break;
}
   case 6: {
          ReporteCierre::generar(rutaAtendidos);

    cout << "\n===== TAMANO MAXIMO DE LAS COLAS =====\n";

    cout << "General: "
         << recepcion.obtenerMaximo("General") << endl;

    cout << "Laboratorio: "
         << recepcion.obtenerMaximo("Laboratorio") << endl;

    cout << "Vacunas: "
         << recepcion.obtenerMaximo("Vacunas") << endl;

    break;
        }

            case 7:
                cout << "Fin del programa.\n";
                break;

            default:
                cout << "Opcion invalida.\n";
        }

    } while (opcion != 7);

    return 0;
}