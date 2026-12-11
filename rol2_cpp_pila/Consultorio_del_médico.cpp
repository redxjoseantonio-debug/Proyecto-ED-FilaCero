// Rol 2 - Consultorio del médico
#include <iostream>
#include <string>
#include <fstream>
#include <cstdio>
#include <ctime>
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

using namespace std;

const int MAX_PACIENTES = 100;
const int CAPACIDAD_BANDEJA = 10;

const string PREF_SINTOMA     = "[Sintoma] ";
const string PREF_DIAGNOSTICO = "[Diagnostico] ";
const string PREF_EXAMEN      = "[Examen] ";
const string PREF_MEDICAMENTO = "[Medicamento] ";

// ---------- Archivos ----------

// Corta una línea en partes usando el separador
int separar(const string& linea, char sep, string partes[], int maxPartes) {
    int n = 0;
    string actual;
    for (size_t i = 0; i <= linea.size(); i++) {
        if (i == linea.size() || linea[i] == sep) {
            if (n < maxPartes) partes[n] = actual;
            n++;
            actual = "";
        } else {
            actual += linea[i];
        }
    }
    return n < maxPartes ? n : maxPartes;
}

// Lee atendidos.txt y devuelve cuántos registros leyó (-1 si no se pudo abrir)
int cargarAtendidos(const string& ruta, string registros[], int maximo) {
    ifstream in(ruta.c_str());
    if (!in) return -1;
    int cantidad = 0;
    string linea;
    while (getline(in, linea) && cantidad < maximo) {
        if (linea.empty() || linea[0] == '#') continue;
        registros[cantidad] = linea;
        cantidad++;
    }
    return cantidad;
}

// Agrega una receta al final de recetas.txt
bool guardarReceta(const string& ruta, const string& linea) {
    ifstream existe(ruta.c_str());
    bool archivoNuevo = !existe.good();
    existe.close();

    ofstream out(ruta.c_str(), ios::app);
    if (!out) return false;
    if (archivoNuevo)
        out << "# id_receta|id_turno|paciente|diagnostico|medicamento|dosis|indicaciones|fecha\n";
    out << linea << "\n";
    return true;
}

// Devuelve la fecha de hoy (dd/mm/aaaa)
string fechaHoy() {
    time_t ahora = time(nullptr);
    char buffer[16];
    strftime(buffer, sizeof(buffer), "%d/%m/%Y", localtime(&ahora));
    return string(buffer);
}

// ---------- Estado del consultorio ----------

string pacientes[MAX_PACIENTES];   // cada paciente es una línea de atendidos.txt
int totalPacientes = 0;

PilaEnlazada acciones;                      // acciones de la consulta actual
PilaEnlazada rehacerPila;                   // acciones deshechas
PilaEstatica bandeja(CAPACIDAD_BANDEJA);    // recetas por firmar
PilaEnlazada bandejaJefe;                   // recetas del jefe de turno

bool consultaAbierta = false;
int pacienteActual = -1;
int contadorRecetas = 0;
string rutaRecetas;

// ---------- Utilidades ----------

// Devuelve la columna número 'indice' de una línea (a|b|c)
string campo(const string& linea, int indice) {
    string partes[12];
    int n = separar(linea, '|', partes, 12);
    return indice < n ? partes[indice] : "";
}

string leerTexto(const string& pregunta) {
    string s;
    cout << pregunta;
    getline(cin, s);
    return s;
}

// Saca todos los elementos de una pila
void vaciar(PilaEnlazada& pila) {
    while (!pila.estaVacia()) pila.pop();
}

int buscarPaciente(const string& id) {
    for (int i = 0; i < totalPacientes; i++)
        if (campo(pacientes[i], 0) == id) return i;
    return -1;
}

// ---------- Consulta ----------

void mostrarPacientes() {
    cout << "\n== PACIENTES ATENDIDOS ==\n";
    if (totalPacientes == 0) { cout << "  (ninguno)\n"; return; }
    for (int i = 0; i < totalPacientes; i++)
        cout << "  " << campo(pacientes[i], 0) << " | " << campo(pacientes[i], 1)
             << " | " << campo(pacientes[i], 2) << "\n";
}

// No deja abrir otra consulta si la bandeja está llena
void abrirConsulta() {
    if (consultaAbierta) {
        cout << "  Ya hay una consulta abierta con " << campo(pacientes[pacienteActual], 1) << ".\n";
        return;
    }
    if (bandeja.estaLlena()) {
        cout << "  [!] Bandeja de recetas llena (" << bandeja.tamano() << "/" << bandeja.capacidad()
             << "). Firme una receta antes de abrir otra consulta.\n";
        return;
    }
    string id = leerTexto("  Id de turno (ej. T-001): ");
    int idx = buscarPaciente(id);
    if (idx == -1) { cout << "  No existe el turno " << id << ".\n"; return; }

    pacienteActual = idx;
    consultaAbierta = true;
    vaciar(acciones);
    vaciar(rehacerPila);
    cout << "  Consulta abierta: " << campo(pacientes[idx], 1) << " (" << campo(pacientes[idx], 0) << ")\n";
}

// Cada acción del médico es un push en la pila de acciones
void registrarAccion(const string& prefijo, const string& pregunta) {
    if (!consultaAbierta) { cout << "  Abra una consulta primero.\n"; return; }
    string detalle = leerTexto(pregunta);
    if (detalle.empty()) { cout << "  No se registro nada (texto vacio).\n"; return; }
    string accion = prefijo + detalle;
    acciones.push(accion);
    vaciar(rehacerPila);
    cout << "  Registrado: " << accion << "\n";
}

// Pasa la última acción de la pila de acciones a la de rehacer
void deshacer() {
    if (acciones.estaVacia()) { cout << "  No hay acciones para deshacer.\n"; return; }
    string accion = acciones.peek();
    acciones.pop();
    rehacerPila.push(accion);
    cout << "  Deshecho: " << accion << "\n";
}

// Devuelve la última acción deshecha a la pila de acciones
void rehacer() {
    if (rehacerPila.estaVacia()) { cout << "  No hay acciones para rehacer.\n"; return; }
    string accion = rehacerPila.peek();
    rehacerPila.pop();
    acciones.push(accion);
    cout << "  Rehecho: " << accion << "\n";
}

void verExpediente() {
    cout << "\n== EXPEDIENTE ==\n";
    if (consultaAbierta)
        cout << "  Paciente: " << campo(pacientes[pacienteActual], 1) << " (" << campo(pacientes[pacienteActual], 0) << ")\n";
    else
        cout << "  (sin consulta abierta)\n";
    cout << "  Acciones: " << acciones.tamano() << " | Para rehacer: " << rehacerPila.tamano() << "\n";
    acciones.mostrar();
}

// Arma la receta con el último diagnóstico y medicamento registrados
void cerrarConsulta() {
    if (!consultaAbierta) { cout << "  No hay consulta abierta.\n"; return; }

    // Se pasan las acciones a una pila auxiliar para buscar y luego se devuelven
    PilaEnlazada aux;
    string diagnostico, medicamento;
    while (!acciones.estaVacia()) {
        string a = acciones.peek();
        acciones.pop();
        aux.push(a);
        if (diagnostico.empty() && a.compare(0, PREF_DIAGNOSTICO.size(), PREF_DIAGNOSTICO) == 0)
            diagnostico = a.substr(PREF_DIAGNOSTICO.size());
        if (medicamento.empty() && a.compare(0, PREF_MEDICAMENTO.size(), PREF_MEDICAMENTO) == 0)
            medicamento = a.substr(PREF_MEDICAMENTO.size());
    }
    while (!aux.estaVacia()) { acciones.push(aux.peek()); aux.pop(); }

    if (diagnostico.empty() || medicamento.empty()) {
        cout << "  [!] Falta registrar un diagnostico y un medicamento para generar la receta.\n";
        return;
    }
    string dosis = leerTexto("  Dosis: ");
    string indicaciones = leerTexto("  Indicaciones: ");

    int numero = contadorRecetas + 1;
    char id[16];
    snprintf(id, sizeof(id), "R-%03d", numero);
    string receta = string(id) + "|" + campo(pacientes[pacienteActual], 0) + "|" +
                    campo(pacientes[pacienteActual], 1) + "|" + diagnostico + "|" + medicamento + "|" +
                    dosis + "|" + indicaciones + "|" + fechaHoy();

    bandeja.push(receta);
    contadorRecetas = numero;
    consultaAbierta = false;
    pacienteActual = -1;
    vaciar(acciones);
    vaciar(rehacerPila);
    cout << "  Receta " << id << " enviada a la bandeja para firma.\n";
}

// ---------- Bandejas de recetas ----------

void verBandeja() {
    cout << "\n== BANDEJA DE RECETAS POR FIRMAR (PilaEstatica) ==\n";
    cout << "  " << bandeja.tamano() << "/" << bandeja.capacidad()
         << " | Llena: " << (bandeja.estaLlena() ? "Si" : "No")
         << " | Vacia: " << (bandeja.estaVacia() ? "Si" : "No") << "\n";
    bandeja.mostrar();
}

// Guarda la receta en recetas.txt y luego hace pop
void firmarReceta() {
    if (bandeja.estaVacia()) { cout << "  No hay recetas por firmar.\n"; return; }
    string receta = bandeja.peek();
    if (!guardarReceta(rutaRecetas, receta)) {
        cout << "  [!] No se pudo escribir " << rutaRecetas << ". La receta sigue en la bandeja.\n";
        return;
    }
    bandeja.pop();
    cout << "  Firmada: " << receta << "\n";
}

// Pasa la receta del tope a la bandeja del jefe de turno
void enviarAlJefe() {
    if (bandeja.estaVacia()) { cout << "  No hay recetas para enviar.\n"; return; }
    string receta = bandeja.peek();
    bandeja.pop();
    bandejaJefe.push(receta);
    cout << "  Enviada al jefe de turno: " << receta << "\n";
}

void verBandejaJefe() {
    cout << "\n== BANDEJA DEL JEFE DE TURNO (PilaEnlazada) ==\n";
    cout << "  Recetas: " << bandejaJefe.tamano() << "\n";
    bandejaJefe.mostrar();
}

void firmarRecetaJefe() {
    if (bandejaJefe.estaVacia()) { cout << "  El jefe no tiene recetas por firmar.\n"; return; }
    string receta = bandejaJefe.peek();
    if (!guardarReceta(rutaRecetas, receta)) {
        cout << "  [!] No se pudo escribir " << rutaRecetas << ". La receta sigue en la bandeja.\n";
        return;
    }
    bandejaJefe.pop();
    cout << "  Firmada por el jefe: " << receta << "\n";
}

// ---------- Menú ----------

int leerOpcion() {
    string s;
    if (!getline(cin, s)) return 0;
    try { return stoi(s); } catch (...) { return -1; }
}

int main(int argc, char* argv[]) {
    string rutaAtendidos = (argc > 1) ? argv[1] : "../datos/ejemplo/atendidos.txt";
    rutaRecetas          = (argc > 2) ? argv[2] : "../datos/recetas.txt";

    totalPacientes = cargarAtendidos(rutaAtendidos, pacientes, MAX_PACIENTES);
    if (totalPacientes < 0) {
        cout << "[!] No se pudo abrir " << rutaAtendidos << "\n"
             << "    Ejecute desde la carpeta rol2_cpp_pila o pase la ruta como argumento.\n";
        totalPacientes = 0;
    }

    int opcion;
    do {
        cout << "\n=========== CONSULTORIO DEL MEDICO ===========\n"
             << "  1. Ver pacientes atendidos\n"
             << "  2. Abrir consulta\n"
             << "  3. Registrar sintoma\n"
             << "  4. Registrar diagnostico\n"
             << "  5. Registrar examen\n"
             << "  6. Registrar medicamento\n"
             << "  7. Deshacer\n"
             << "  8. Rehacer\n"
             << "  9. Ver expediente\n"
             << " 10. Cerrar consulta y generar receta\n"
             << " 11. Ver bandeja de recetas por firmar\n"
             << " 12. Firmar receta\n"
             << " 13. Enviar receta al jefe de turno\n"
             << " 14. Ver bandeja del jefe de turno\n"
             << " 15. Firmar receta del jefe de turno\n"
             << "  0. Salir\n"
             << "Opcion: ";
        opcion = leerOpcion();
        try {
            switch (opcion) {
                case 1:  mostrarPacientes(); break;
                case 2:  abrirConsulta(); break;
                case 3:  registrarAccion(PREF_SINTOMA, "  Sintoma: "); break;
                case 4:  registrarAccion(PREF_DIAGNOSTICO, "  Diagnostico: "); break;
                case 5:  registrarAccion(PREF_EXAMEN, "  Examen: "); break;
                case 6:  registrarAccion(PREF_MEDICAMENTO, "  Medicamento: "); break;
                case 7:  deshacer(); break;
                case 8:  rehacer(); break;
                case 9:  verExpediente(); break;
                case 10: cerrarConsulta(); break;
                case 11: verBandeja(); break;
                case 12: firmarReceta(); break;
                case 13: enviarAlJefe(); break;
                case 14: verBandejaJefe(); break;
                case 15: firmarRecetaJefe(); break;
                case 0:
                    if (bandeja.tamano() + bandejaJefe.tamano() > 0)
                        cout << "Aviso: quedan " << bandeja.tamano() + bandejaJefe.tamano()
                             << " recetas sin firmar (no se guardaron en recetas.txt).\n";
                    cout << "Cerrando consultorio...\n";
                    break;
                default: cout << "Opcion invalida.\n";
            }
        } catch (const exception& e) {
            cout << "  [!] Error: " << e.what() << "\n";
        }
    } while (opcion != 0 && cin.good());
    return 0;
}
