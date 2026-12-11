
import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';

// Define las columnas esperadas para cada archivo
const formatos = {
  'servicios.txt': [
    'id_servicio',
    'servicio',
    'medico',
    'consultorio',
    'hora_inicio',
    'hora_fin',
    'minutos_promedio',
    'estado',
  ],

  'turnos.txt': [
    'id',
    'paciente',
    'servicio',
    'hora_llegada',
  ],

  'recetas.txt': [
    'id_receta',
    'id_turno',
    'paciente',
    'diagnostico',
    'medicamento',
    'dosis',
    'indicaciones',
    'fecha',
  ],

  'atendidos.txt': [
    'id',
    'paciente',
    'servicio',
    'hora_llegada',
    'hora_atencion',
  ],
};

// Convierte el contenido del TXT en objetos de JavaScript
export function procesarTXT(contenido, nombreEsperado) {
  const lineas = contenido
    .split(/\r?\n/)
    .map(linea => linea.trim())
    .filter(linea => linea !== '');

  // Valida que el archivo no este completamente vacio
  if (lineas.length === 0) {
    throw new Error('El archivo está vacío.');
  }

  // Valida el encabezado
  if (!lineas[0].startsWith('#')) {
    throw new Error(
      'El archivo no contiene un encabezado válido.'
    );
  }

  // Obtiene los nombres de las columnas
  const columnas = lineas[0]
    .substring(1)
    .split('|')
    .map(columna => columna.trim());

  // Obtiene el formato esperado
  const columnasEsperadas = formatos[nombreEsperado];

  if (!columnasEsperadas) {
    throw new Error('Tipo de archivo no reconocido.');
  }

  // Comprueba los nombres y el orden de las columnas
  if (
    columnas.length !== columnasEsperadas.length ||
    columnas.some(
      (columna, index) =>
        columna !== columnasEsperadas[index]
    )
  ) {
    throw new Error(
      `El encabezado de ${nombreEsperado} es incorrecto.`
    );
  }

  const registros = [];
  const identificadores = new Set();

  // Recorre los registros del archivo
  for (let i = 1; i < lineas.length; i++) {
    const valores = lineas[i]
      .split('|')
      .map(valor => valor.trim());

    // Valida la cantidad de columnas
    if (valores.length !== columnas.length) {
      throw new Error(
        `Cantidad de columnas incorrecta en el registro ${i}.`
      );
    }

    // Valida que no existan campos vacios
    if (valores.some(valor => valor === '')) {
      throw new Error(
        `Existen campos vacíos en el registro ${i}.`
      );
    }

    // El identificador principal es la primera columna
    const identificador = valores[0];

    // Valida identificadores duplicados
    if (identificadores.has(identificador)) {
      throw new Error(
        `Identificador duplicado: ${identificador}.`
      );
    }

    identificadores.add(identificador);

    const registro = {};

    // Construye el objeto del registro
    for (let j = 0; j < columnas.length; j++) {
      registro[columnas[j]] = valores[j];
    }

    registros.push(registro);
  }

  return registros;
}

// Selecciona y lee un archivo TXT del dispositivo
export async function importarArchivo(nombreEsperado) {
  const resultado = await DocumentPicker.getDocumentAsync({
    type: 'text/plain',
    copyToCacheDirectory: true,
    multiple: false,
  });

  // Verifica si el usuario cancelo la seleccion
  if (resultado.canceled) {
    return null;
  }

  const archivo = resultado.assets[0];

  // Verifica que se selecciono el archivo correcto
  if (archivo.name !== nombreEsperado) {
    throw new Error(
      `Debes seleccionar el archivo ${nombreEsperado}.`
    );
  }

  // Lee el contenido del archivo
  const archivoTXT = new File(archivo.uri);
  const contenido = await archivoTXT.text();

  // Procesa y valida el contenido
  return procesarTXT(contenido, nombreEsperado);
}
