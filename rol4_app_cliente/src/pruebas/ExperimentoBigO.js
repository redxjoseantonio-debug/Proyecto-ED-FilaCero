
import ColaEnlazada from '../estructuras/ColaEnlazada.js';

// Tamaños utilizados en el experimento
const tamanos = [1000, 10000, 100000];

// Cantidad de repeticiones por cada tamaño
const repeticiones = 5;

// Mide el tiempo de eliminación en la cola enlazada
function medirColaEnlazada(n) {
  const cola = new ColaEnlazada();

  // Prepara la estructura antes de medir
  for (let i = 0; i < n; i++) {
    cola.enqueue(i);
  }

  const inicio = performance.now();

  for (let i = 0; i < n; i++) {
    cola.dequeue();
  }

  const fin = performance.now();

  return fin - inicio;
}

// Mide el tiempo de eliminación en un arreglo
function medirColaArreglo(n) {
  const cola = [];

  // Prepara el arreglo antes de medir
  for (let i = 0; i < n; i++) {
    cola.push(i);
  }

  const inicio = performance.now();

  for (let i = 0; i < n; i++) {
    cola.shift();
  }

  const fin = performance.now();

  return fin - inicio;
}

// Calcula el promedio de las mediciones
function calcularPromedio(tiempos) {
  const suma = tiempos.reduce(
    (total, tiempo) => total + tiempo,
    0
  );

  return suma / tiempos.length;
}

// Ejecuta el experimento
function ejecutarExperimento() {
  const resultados = [];

  console.log('====================================');
  console.log('FILACERO - EXPERIMENTO BIG O');
  console.log('Rol 4 - Aplicacion del paciente');
  console.log('====================================');

  // Calentamiento previo del motor JavaScript
  medirColaEnlazada(1000);
  medirColaArreglo(1000);

  for (const n of tamanos) {
    const tiemposEnlazada = [];
    const tiemposArreglo = [];

    console.log(`\nProbando n = ${n}`);

    for (let i = 0; i < repeticiones; i++) {
      const tiempoEnlazada = medirColaEnlazada(n);
      const tiempoArreglo = medirColaArreglo(n);

      tiemposEnlazada.push(tiempoEnlazada);
      tiemposArreglo.push(tiempoArreglo);

      console.log(
        `Repeticion ${i + 1}: ` +
        `Enlazada = ${tiempoEnlazada.toFixed(4)} ms | ` +
        `Arreglo = ${tiempoArreglo.toFixed(4)} ms`
      );
    }

    const promedioEnlazada =
      calcularPromedio(tiemposEnlazada);

    const promedioArreglo =
      calcularPromedio(tiemposArreglo);

    resultados.push({
      n: n,
      'Cola enlazada (ms)': promedioEnlazada.toFixed(4),
      'Arreglo (ms)': promedioArreglo.toFixed(4),
    });
  }

  console.log('\nRESULTADOS PROMEDIO');
  console.table(resultados);

  console.log('\nExperimento finalizado.');
}

ejecutarExperimento();
