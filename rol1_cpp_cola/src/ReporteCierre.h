#ifndef REPORTE_CIERRE_H
#define REPORTE_CIERRE_H

#include <iostream>
#include <fstream>
#include <sstream>
#include <string>

using namespace std;

class ReporteCierre {
public:

    static void generar(const string& ruta) {

        ifstream archivo(ruta);

        if (!archivo.is_open()) {
            cout << "Error al abrir atendidos.txt\n";
            return;
        }

        string linea;
        int general = 0;
        int laboratorio = 0;
        int vacunas = 0;

        while (getline(archivo, linea)) {

            if (linea.empty())
                continue;

            stringstream ss(linea);

            string id, nombre, servicio, hora;

            getline(ss, id, '|');
            getline(ss, nombre, '|');
            getline(ss, servicio, '|');
            getline(ss, hora, '|');

            if (servicio == "General")
                general++;

            else if (servicio == "Laboratorio")
                laboratorio++;

            else if (servicio == "Vacunas")
                vacunas++;
        }

        cout << "\n===== REPORTE DE CIERRE =====\n";

        cout << "General atendidos: "
             << general << endl;

        cout << "Laboratorio atendidos: "
             << laboratorio << endl;

        cout << "Vacunas atendidos: "
             << vacunas << endl;

        cout << "Total atendidos: "
             << general + laboratorio + vacunas
             << endl;
    }
};

#endif