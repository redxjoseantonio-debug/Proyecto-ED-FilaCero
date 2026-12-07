#include "ColaEnlazada.h"
#include <iostream>

using namespace std;

int main() {

    ColaEnlazada cola;

    cout << "Frente vacio: " << cola.front() << endl;

    cola.enqueue("Ana");
    cola.enqueue("Luis");

    cout << "Frente: " << cola.front() << endl;

    cout << cola.dequeue() << endl;
    cout << cola.dequeue() << endl;
    cout << cola.dequeue() << endl;

    return 0;
}