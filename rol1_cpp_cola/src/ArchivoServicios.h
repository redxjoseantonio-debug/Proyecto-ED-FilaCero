#ifndef ARCHIVO_SERVICIOS_H
#define ARCHIVO_SERVICIOS_H

#include <fstream>
#include <sstream>
#include <string>
#include <map>
#include <stdexcept>

using namespace std;

class ArchivoServicios {
public:
    static map<string, int> leer(const string& ruta) {

        map<string, int> servicios;
        ifstream archivo(ruta);

        if (!archivo.is_open()) {
            throw runtime_error(
                "No se pudo abrir servicios.txt"
            );
        }

        string linea;

        while (getline(archivo, linea)) {
            if (linea.empty()) continue;

            stringstream ss(linea);
            string nombre, tiempo;

            getline(ss, nombre, '|');
            getline(ss, tiempo, '|');

            // Ignorar encabezado
            if (nombre == "servicio") continue;

            if (!nombre.empty() && !tiempo.empty()) {
                int minutos = stoi(tiempo);

                if (minutos <= 0) {
                    throw invalid_argument(
                        "Tiempo de servicio invalido"
                    );
                }

                servicios[nombre] = minutos;
            }
        }

        return servicios;
    }
};

#endif
