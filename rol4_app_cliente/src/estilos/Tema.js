
import { StyleSheet } from 'react-native';

// Paleta de colores de FilaCero
export const colores = {
  primario: '#102C40',
  azul: '#2459DF',
  turquesa: '#008477',
  fondo: '#F5F7FA',
  blanco: '#FFFFFF',
  texto: '#172B3A',
  textoSecundario: '#64748B',
  borde: '#E2E8F0',
  exito: '#008477',
  error: '#C43D45',
  deshabilitado: '#CBD5E1',
  turquesaClaro: '#E8F4F3',
};

// Estilos compartidos entre las pantallas
export const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: 16,
    gap: 14,
  },

  encabezado: {
    backgroundColor: colores.primario,
    padding: 22,
    borderRadius: 18,
    gap: 8,
  },

  marca: {
    color: colores.blanco,
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  titulo: {
    color: colores.blanco,
    fontSize: 24,
    fontWeight: 'bold',
  },

  subtitulo: {
    color: '#CBD5E1',
    fontSize: 14,
  },

  seccion: {
    color: colores.texto,
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 8,
  },

  tarjeta: {
    backgroundColor: colores.blanco,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },

  texto: {
    color: colores.texto,
    fontSize: 14,
  },

  textoSecundario: {
    color: colores.textoSecundario,
    fontSize: 13,
  },

  boton: {
    backgroundColor: colores.azul,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  botonSecundario: {
    backgroundColor: colores.turquesa,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  botonDeshabilitado: {
    backgroundColor: colores.deshabilitado,
  },

  textoBoton: {
    color: colores.blanco,
    fontSize: 14,
    fontWeight: 'bold',
  },

  entrada: {
    backgroundColor: colores.blanco,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 8,
    padding: 12,
    color: colores.texto,
    fontSize: 16,
  },
});
