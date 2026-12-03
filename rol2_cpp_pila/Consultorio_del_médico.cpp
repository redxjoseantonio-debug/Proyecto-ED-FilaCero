// Rol 2 - Consultorio del medico (C++)
// Esqueleto de la PilaEstatica y la PilaEnlazada
#include <iostream>
#include <string>
using namespace std;
 
// ============================================================
//  PILA ESTATICA
// ============================================================
class PilaEstatica {
private:
    string* datos;   // Arreglo de tamano fijo
    int tope;        // Es el ultimo elemento
    int cap;         // Capacidad maxima de la pila
 
public:
    // Constructor, reservara el arreglo con la capacidad indicada.
    PilaEstatica(int capacidad = 10) : datos(nullptr), tope(-1), cap(capacidad) {}
 
    // Destructor, liberara la memoria del arreglo.
    ~PilaEstatica() {}
 
    // push(x), agregara x en el tope si la pila no esta llena.
    void push(const string& x) {}
 
    // pop(), eliminara el elemento del tope si la pila no esta vacia.
    void pop() {}
 
    // peek(), devolvera el elemento del tope sin eliminarlo.
    string peek() const { return ""; }
 
    // estaVacia(), indicara si la pila no tiene elementos.
    bool estaVacia() const { return true; }
 
    // tamano(), devolvera la cantidad de elementos almacenados.
    int tamano() const { return 0; }
 
    // mostrar(), imprimira los elementos del tope a la base.
    void mostrar() const {}
 
    // estaLlena(), indicara si se alcanzo la capacidad maxima.
    bool estaLlena() const { return false; }
 
    // capacidad(), devolvera la capacidad maxima de la pila.
    int capacidad() const { return 0; }
};
 
// ============================================================
//  PILA ENLAZADA
// ============================================================
class PilaEnlazada {
private:
    // Nodo, guarda un dato y el puntero al nodo siguiente.
    struct Nodo {
        string dato;
        Nodo* siguiente;
        Nodo(const string& d, Nodo* s = nullptr) : dato(d), siguiente(s) {}
    };
 
    Nodo* cima;      // Puntero al nodo del tope
    int cantidad;    // Numero de nodos
 
public:
    // Constructor, iniciara la pila vacia.
    PilaEnlazada() : cima(nullptr), cantidad(0) {}
 
    // Destructor, liberara todos los nodos.
    ~PilaEnlazada() {}
 
    // push(x), creara un nodo con x y lo colocara en el tope.
    void push(const string& x) {}
 
    // pop(), eliminara el nodo del tope si la pila no esta vacia.
    void pop() {}
 
    // peek(), devolvera el dato del tope sin eliminarlo.
    string peek() const { return ""; }
 
    // estaVacia(), indicara si no hay nodos.
    bool estaVacia() const { return true; }
 
    // tamano(), devolvera la cantidad de nodos.
    int tamano() const { return 0; }
 
    // mostrar(), imprimira los datos del tope a la base.
    void mostrar() const {}
};
 
int main() {
    PilaEstatica acciones(8);
    PilaEnlazada recetas;
 
    acciones.mostrar();
    recetas.mostrar();
 
    cout << "Esqueleto compilado correctamente.\n"; // Mensaje para verificar que compila
    return 0;
}
 