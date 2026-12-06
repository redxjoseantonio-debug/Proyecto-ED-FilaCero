import ColaEnlazada from '../estructuras/ColaEnlazada';

export default function pruebaCola() {
  const cola = new ColaEnlazada();

  function verificar(nombre, condicion) {
    console.log(`${condicion ? 'OK' : 'ERROR'} - ${nombre}`);
  }

  console.log('PRUEBAS DE COLA ENLAZADA');

  // Caso 1: Cola vacia
  verificar('Cola inicialmente vacia', cola.estaVacia());
  verificar('Tamano inicial igual a 0', cola.tamano() === 0);
  verificar('Front en cola vacia', cola.front() === null);
  verificar('Mostrar cola vacia', cola.mostrar().length === 0);

  // Caso 2: Eliminar de una cola vacia
  try {
    cola.dequeue();
    verificar('Dequeue en cola vacia', false);
  } catch (error) {
    verificar('Dequeue en cola vacia', true);
  }

  // Caso 3: Insertar un elemento
  cola.enqueue('Faltan 3');

  verificar('Insertar un elemento', cola.tamano() === 1);
  verificar('Consultar el frente', cola.front() === 'Faltan 3');
  verificar('Front no elimina elementos', cola.tamano() === 1);

  // Caso 4: Eliminar el unico elemento
  verificar('Eliminar unico elemento', cola.dequeue() === 'Faltan 3');
  verificar('Cola nuevamente vacia', cola.estaVacia());
  verificar('Tamano despues de eliminar', cola.tamano() === 0);

  // Caso 5: Insertar varios elementos
  cola.enqueue('Faltan 3');
  cola.enqueue('Es tu turno');
  cola.enqueue('Tu receta esta lista');

  verificar('Insertar tres elementos', cola.tamano() === 3);
  verificar('Frente correcto', cola.front() === 'Faltan 3');

  verificar(
    'Mostrar elementos en orden',
    JSON.stringify(cola.mostrar()) ===
      JSON.stringify(['Faltan 3', 'Es tu turno', 'Tu receta esta lista'])
  );

  // Caso 6: Comprobar el orden FIFO
  verificar('Primera salida', cola.dequeue() === 'Faltan 3');
  verificar('Segunda salida', cola.dequeue() === 'Es tu turno');
  verificar('Tercera salida', cola.dequeue() === 'Tu receta esta lista');
  verificar('Cola completamente vacia', cola.estaVacia());

  // Caso 7: Reutilizar la cola
  cola.enqueue('Nuevo aviso');

  verificar('Insertar despues de vaciar', cola.front() === 'Nuevo aviso');
  verificar('Tamano correcto al reutilizar', cola.tamano() === 1);

  console.log('FIN DE PRUEBAS DE COLA');
}