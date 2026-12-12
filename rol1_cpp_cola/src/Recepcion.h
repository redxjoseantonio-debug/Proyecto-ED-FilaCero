#ifndef RECEPCION_H
#define RECEPCION_H

#include "Cola.h"
#include "Paciente.h"
#include <iostream>
#include <string>
#include "ArchivoAtendidos.h"
#include <fstream>
#include <unordered_set>


using namespace std;

class Recepcion {
private:
    Cola general;
    Cola laboratorio;
    Cola vacunas;
   
    int maxGeneral = 0;
int maxLaboratorio = 0;
int maxVacunas = 0;

public:
    Recepcion() : general(100), laboratorio(100), vacunas(100) {}


    bool hayEspacio(string servicio) {

    if (servicio == "General") {
        return !general.estaLlena();
    }
    else if (servicio == "Laboratorio") {
        return !laboratorio.estaLlena();
    }
    else if (servicio == "Vacunas") {
        return !vacunas.estaLlena();
    }

    throw invalid_argument("Servicio no reconocido");
}
    void registrar(Paciente paciente) {

       if (paciente.servicio == "General") {

        general.enqueue(paciente);

        if (general.tamano() > maxGeneral) {
            maxGeneral = general.tamano();
        }

    }
    else if (paciente.servicio == "Laboratorio") {

        laboratorio.enqueue(paciente);

        if (laboratorio.tamano() > maxLaboratorio) {
            maxLaboratorio = laboratorio.tamano();
        }

    }
    else if (paciente.servicio == "Vacunas") {

        vacunas.enqueue(paciente);

        if (vacunas.tamano() > maxVacunas) {
            maxVacunas = vacunas.tamano();
        }

    }
    else {
        throw invalid_argument("Servicio no reconocido");
    }
}

    void mostrarColas() {

        cout << "\n===== COLA GENERAL =====\n";
        general.mostrar();

        cout << "\n===== COLA LABORATORIO =====\n";
        laboratorio.mostrar();

        cout << "\n===== COLA VACUNAS =====\n";
        vacunas.mostrar();
    }

    void mostrarCantidad() {


        cout << "\n===== PACIENTES EN ESPERA =====\n";

        cout << "General: "
             << general.tamano() << endl;

        cout << "Laboratorio: "
             << laboratorio.tamano() << endl;

        cout << "Vacunas: "
             << vacunas.tamano() << endl;
    }
    Paciente atender(string servicio) {
    Cola* cola = nullptr;

    if (servicio == "General") {
        cola = &general;
    }
    else if (servicio == "Laboratorio") {
        cola = &laboratorio;
    }
    else if (servicio == "Vacunas") {
        cola = &vacunas;
    }
    else {
        throw invalid_argument("Servicio no reconocido");
    }

    if (cola->estaVacia()) {
        throw underflow_error("No hay pacientes en espera");
    }

    Paciente paciente = cola->front();

    // Guardar antes de retirarlo para evitar perderlo
    ArchivoAtendidos::guardar(
        paciente,
        "../../datos/atendidos.txt"
    );

        return cola->dequeue();
}

// Calcular espera estimada para un nuevo paciente
int calcularEspera(string servicio, int minutosPromedio) {

     if (minutosPromedio <= 0) {
        throw invalid_argument("Tiempo promedio invalido");
    }

    if (servicio == "General") {
        return general.tamano() * minutosPromedio;
    }
    else if (servicio == "Laboratorio") {
        return laboratorio.tamano() * minutosPromedio;
    }
    else if (servicio == "Vacunas") {
        return vacunas.tamano() * minutosPromedio;
    }

    throw invalid_argument("Servicio no reconocido");
}

// Consultar tamanos maximos de las colas
int obtenerMaximo(string servicio) {

    if (servicio == "General")
        return maxGeneral;

    if (servicio == "Laboratorio")
        return maxLaboratorio;

    if (servicio == "Vacunas")
        return maxVacunas;

    throw invalid_argument("Servicio no reconocido");
}
  double calcularEsperaPromedio(
    string servicio,
    int minutosPromedio
) {
    if (minutosPromedio <= 0) {
        throw invalid_argument("Tiempo promedio invalido");
    }

    int cantidad = 0;

    if (servicio == "General")
        cantidad = general.tamano();
    else if (servicio == "Laboratorio")
        cantidad = laboratorio.tamano();
    else if (servicio == "Vacunas")
        cantidad = vacunas.tamano();
    else
        throw invalid_argument("Servicio no reconocido");

    if (cantidad == 0)
        return 0;

    // Promedio de espera estimada para pacientes pendientes
    return ((cantidad - 1) * minutosPromedio) / 2.0;
  }
};

#endif