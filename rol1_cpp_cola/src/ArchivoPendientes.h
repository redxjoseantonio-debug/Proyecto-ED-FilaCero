#ifndef ARCHIVO_PENDIENTES_H
#define ARCHIVO_PENDIENTES_H

#include "ArchivoTurnos.h"
#include <fstream>
#include <string>
#include <unordered_set>
#include <vector>
#include <stdexcept>

using namespace std;

class ArchivoPendientes {
public:

    static vector<Paciente> cargar(
        const string& rutaTurnos,
        const string& rutaAtendidos
    ) {
        vector<Paciente> turnos =
            ArchivoTurnos::leer(rutaTurnos);

        unordered_set<string> idsAtendidos;

        ifstream archivo(rutaAtendidos);

        if (!archivo.is_open()) {
            throw runtime_error(
                "No se pudo abrir el archivo de atendidos"
            );
        }

        string linea;

        while (getline(archivo, linea)) {

            if (linea.empty()) {
                continue;
            }

            // Obtener el ID antes del primer separador
            size_t separador = linea.find('|');

            if (separador == string::npos) {
                continue;
            }

            string id = linea.substr(0, separador);

            if (id != "id") {
                idsAtendidos.insert(id);
            }
        }

        vector<Paciente> pendientes;

        for (const Paciente& paciente : turnos) {

            if (idsAtendidos.find(paciente.id)
                == idsAtendidos.end()) {

                pendientes.push_back(paciente);
            }
        }

        return pendientes;
    }
};

#endif
