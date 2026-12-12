#ifndef ARCHIVO_ATENDIDOS_H
#define ARCHIVO_ATENDIDOS_H

#include "Paciente.h"
#include <fstream>
#include <stdexcept>
#include <string>

using namespace std;

class ArchivoAtendidos {
public:
    static void guardar(const Paciente& paciente,
                        const string& ruta) {

        // Abrir sin borrar los registros anteriores
        ofstream archivo(ruta, ios::app);

        if (!archivo.is_open()) {
            throw runtime_error(
                "No se pudo abrir el archivo de atendidos"
            );
        }

        archivo << paciente.id << "|"
                << paciente.nombre << "|"
                << paciente.servicio << "|"
                << paciente.hora << "\n";

        if (!archivo) {
            throw runtime_error(
                "Error al guardar el paciente atendido"
            );
        }
    }
};

#endif
