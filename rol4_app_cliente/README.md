# FilaCero - Aplicacion del paciente

## Rol 4 - Aplicacion del cliente

### Descripción

FilaCero es una aplicación movil que permite al paciente consultar su turno, conocer el tiempo estimado de espera, recibir avisos, consultar sus recetas medicas y visualizar su historial de visitas

 ### Tecnologías utilizadas

- React Native
- JavaScript
- Expo SDK 54

### Pantallas de la aplicación

| Pantalla | Funcion |
|---|---|
| Inicio | Presentar las opciones principales de la aplicacion |
| Elegir servicio | Permitir la selección del servicio medico |
| Mi turno | Mostrar la posicion del paciente y el tiempo estimado de espera |
| Mi receta | Consultar la receta medica del paciente |
| Historial | Mostrar el registro de visitas anteriores |

### Avisos de la aplicación

| Aviso | Descripcion |
|---|---|
| Faltan 3 | Notifica al paciente que faltan tres personas para su turno |
| Es tu turno | Informa al paciente que debe presentarse para recibir atencipn |
| Tu receta esto lista | Notifica que la receta medica esta disponible |

### Estructuras de datos

**Nodo:** almacena un dato y una referencia al siguiente nodo

**PilaEnlazada (LIFO):** administra la navegacion entre pantallas mediante las operaciones `push`, `pop`, `peek`, `estaVacia`, `tamano` y `mostrar`

**ColaEnlazada (FIFO):** administra los avisos del paciente en orden de llegada mediante las operaciones `enqueue`, `dequeue`, `front`, `estaVacia`, `tamano` y `mostrar`

### Archivos de intercambio

- `turnos.txt`: información de los turnos de los pacientes
- `recetas.txt`: información de las recetas medicas

### Estado del Avance 1

- Proyecto Expo inicializado
- Cinco pantallas básicas creadas
- Clase Nodo creada
- Esqueleto de PilaEnlazada
- Esqueleto de ColaEnlazada
- Listado de pantallas y avisos

### Ejecucion del proyecto

1. Instalar las dependencias con `npm install`
2. Iniciar la aplicación con `npx expo start`
3. Abrir la aplicación en un dispositivo o emulador compatible con Expo SDK 54