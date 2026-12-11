import PilaEnlazada from '../estructuras/PilaEnlazada';

export default function pruebaPila() {
  const pila = new PilaEnlazada();

  function verificar(nombre, condicion) {
    console.log(`${condicion ? 'OK' : 'ERROR'} - ${nombre}`);
  }

  console.log('PRUEBAS DE PILA ENLAZADA');

  // Caso 1: Pila vacia
  verificar('Pila inicialmente vacia', pila.estaVacia());
  verificar('Tamano inicial igual a 0', pila.tamano() === 0);
  verificar('Peek en pila vacia', pila.peek() === null);
  verificar('Mostrar pila vacia', pila.mostrar().length === 0);

  // Caso 2: Eliminar de una pila vacia
  try {
    pila.pop();
    verificar('Pop en pila vacia', false);
  } catch (error) {
    verificar('Pop en pila vacia', true);
  }

  // Caso 3: Insertar un elemento
  pila.push('Inicio');

  verificar('Insertar un elemento', pila.tamano() === 1);
  verificar('Consultar el tope', pila.peek() === 'Inicio');
  verificar('Peek no elimina elementos', pila.tamano() === 1);

  // Caso 4: Eliminar el unico elemento
  verificar('Eliminar unico elemento', pila.pop() === 'Inicio');
  verificar('Pila nuevamente vacia', pila.estaVacia());
  verificar('Tamano despues de eliminar', pila.tamano() === 0);

  // Caso 5: Insertar varios elementos
  pila.push('Inicio');
  pila.push('ElegirServicio');
  pila.push('MiTurno');

  verificar('Insertar tres elementos', pila.tamano() === 3);
  verificar('Tope correcto', pila.peek() === 'MiTurno');

  verificar(
    'Mostrar elementos en orden',
    JSON.stringify(pila.mostrar()) ===
      JSON.stringify(['MiTurno', 'ElegirServicio', 'Inicio'])
  );

  // Caso 6: Comprobar el orden LIFO
  verificar('Primera salida', pila.pop() === 'MiTurno');
  verificar('Segunda salida', pila.pop() === 'ElegirServicio');
  verificar('Tercera salida', pila.pop() === 'Inicio');
  verificar('Pila completamente vacia', pila.estaVacia());

  // Caso 7: Reutilizar la pila
  pila.push('Historial');

  verificar('Insertar despues de vaciar', pila.peek() === 'Historial');
  verificar('Tamano correcto al reutilizar', pila.tamano() === 1);

  console.log('FIN DE PRUEBAS DE PILA');
}