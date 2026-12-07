// Pruebas de casos límite: muestra lo esperado al lado de lo obtenido
#include <iostream>
#include <iomanip>
#include <string>
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

using namespace std;

int total = 0, fallas = 0;

void verificar(const string& caso, const string& esperado, const string& obtenido) {
    total++;
    bool ok = (esperado == obtenido);
    if (!ok) fallas++;
    cout << left << setw(46) << caso << " | esperado: " << setw(12) << esperado
         << " | obtenido: " << setw(12) << obtenido << " | " << (ok ? "OK" : "FALLA") << "\n";
}

// Convierte un bool en texto
string sn(bool b) { return b ? "true" : "false"; }

// Muestra un texto vacío como [vacio]
string ver(const string& s) { return s.empty() ? "[vacio]" : s; }

// Hacen la operación y devuelven "ERROR" si lanza una excepción
string popEstatica(PilaEstatica& p) {
    try { p.pop(); return "sin error"; } catch (const exception&) { return "ERROR"; }
}

string pushEstatica(PilaEstatica& p, const string& x) {
    try { p.push(x); return "sin error"; } catch (const exception&) { return "ERROR"; }
}

string popEnlazada(PilaEnlazada& p) {
    try { p.pop(); return "sin error"; } catch (const exception&) { return "ERROR"; }
}

void probarEstatica() {
    cout << "\n===== PILA ESTATICA (capacidad 3) =====\n";
    PilaEstatica p(3);

    cout << "-- Caso: pila vacia --\n";
    verificar("estaVacia()", "true", sn(p.estaVacia()));
    verificar("tamano()", "0", to_string(p.tamano()));
    verificar("estaLlena()", "false", sn(p.estaLlena()));
    verificar("capacidad()", "3", to_string(p.capacidad()));
    verificar("peek() en vacia (valor vacio)", "[vacio]", ver(p.peek()));
    verificar("pop() en vacia", "ERROR", popEstatica(p));

    cout << "-- Caso: un solo elemento --\n";
    p.push("A");
    verificar("tamano() tras push(A)", "1", to_string(p.tamano()));
    verificar("peek()", "A", p.peek());
    verificar("estaVacia()", "false", sn(p.estaVacia()));
    verificar("estaLlena()", "false", sn(p.estaLlena()));
    p.pop();
    verificar("estaVacia() tras pop()", "true", sn(p.estaVacia()));

    cout << "-- Caso: pila llena --\n";
    p.push("A"); p.push("B"); p.push("C");
    verificar("estaLlena() con 3 elementos", "true", sn(p.estaLlena()));
    verificar("tamano()", "3", to_string(p.tamano()));
    verificar("push(D) en llena", "ERROR", pushEstatica(p, "D"));
    verificar("tamano() sigue igual tras el error", "3", to_string(p.tamano()));
    verificar("peek() sigue siendo C", "C", p.peek());

    cout << "-- Caso: orden LIFO y valor que no existe --\n";
    p.pop();
    verificar("tras pop, peek() es B", "B", p.peek());
    verificar("estaLlena() tras pop", "false", sn(p.estaLlena()));
    p.pop(); p.pop();
    verificar("peek() sin elementos (no hay valor)", "[vacio]", ver(p.peek()));
    verificar("pop() de nuevo en vacia", "ERROR", popEstatica(p));

    cout << "-- mostrar() --\n";
    p.push("Receta 1"); p.push("Receta 2");
    p.mostrar();
}

void probarEnlazada() {
    cout << "\n===== PILA ENLAZADA =====\n";
    PilaEnlazada p;

    cout << "-- Caso: pila vacia --\n";
    verificar("estaVacia()", "true", sn(p.estaVacia()));
    verificar("tamano()", "0", to_string(p.tamano()));
    verificar("peek() en vacia (valor vacio)", "[vacio]", ver(p.peek()));
    verificar("pop() en vacia", "ERROR", popEnlazada(p));

    cout << "-- Caso: un solo elemento --\n";
    p.push("A");
    verificar("tamano() tras push(A)", "1", to_string(p.tamano()));
    verificar("peek()", "A", p.peek());
    verificar("estaVacia()", "false", sn(p.estaVacia()));
    p.pop();
    verificar("estaVacia() tras pop()", "true", sn(p.estaVacia()));

    cout << "-- Caso: sin limite (nunca se llena) --\n";
    for (int i = 0; i < 1000; i++) p.push("x" + to_string(i));
    verificar("tamano() tras 1000 push", "1000", to_string(p.tamano()));
    verificar("peek() es el ultimo (x999)", "x999", p.peek());

    cout << "-- Caso: orden LIFO y valor que no existe --\n";
    p.pop();
    verificar("tras pop, peek() es x998", "x998", p.peek());
    while (!p.estaVacia()) p.pop();
    verificar("tamano() al vaciar", "0", to_string(p.tamano()));
    verificar("peek() sin elementos (no hay valor)", "[vacio]", ver(p.peek()));
    verificar("pop() de nuevo en vacia", "ERROR", popEnlazada(p));

    cout << "-- mostrar() --\n";
    p.push("Receta 1"); p.push("Receta 2"); p.push("Receta 3");
    p.mostrar();
}

int main() {
    probarEstatica();
    probarEnlazada();
    cout << "\n=======================================\n";
    cout << "Total: " << total << " pruebas | Correctas: " << (total - fallas)
         << " | Fallas: " << fallas << "\n";
    return fallas == 0 ? 0 : 1;
}
