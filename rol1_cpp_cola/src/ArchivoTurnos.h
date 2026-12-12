#ifndef ARCHIVO_TURNOS_H
#define ARCHIVO_TURNOS_H

#include "Paciente.h"
#include <fstream>
#include <sstream>
#include <string>
#include <vector>
#include <iostream>

using namespace std;

class ArchivoTurnos {
public:
static void guardar(const Paciente& paciente,
                    const string& ruta) {

    ofstream archivo(ruta, ios::app);

    if (!archivo.is_open()) {
        throw runtime_error(
            "No se pudo abrir el archivo de turnos"
        );
    }

    archivo << paciente.id << "|"
            << paciente.nombre << "|"
            << paciente.servicio << "|"
            << paciente.hora << "\n";

    if (!archivo) {
        throw runtime_error(
            "Error al guardar el turno"
        );
    }
}

    static vector<Paciente> leer(const string& ruta) {

        vector<Paciente> pacientes;
        ifstream archivo(ruta);

        if (!archivo.is_open()) {
            cerr << "Error: no se pudo abrir " << ruta << endl;
            return pacientes;
        }

        string linea;

        // Saltar encabezado
        getline(archivo, linea);

        while (getline(archivo, linea)) {

            if (linea.empty()) {
                continue;
            }

            stringstream ss(linea);
            Paciente p;

            getline(ss, p.id, '|');
            getline(ss, p.nombre, '|');
            getline(ss, p.servicio, '|');
            getline(ss, p.hora, '|');

            if (!p.id.empty() &&
                !p.nombre.empty() &&
                !p.servicio.empty() &&
                !p.hora.empty()) {

                pacientes.push_back(p);
            }
        }

        archivo.close();
        return pacientes;
    }
};

#endif
