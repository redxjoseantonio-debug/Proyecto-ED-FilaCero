**CONTRATO DEL EQUIPO - FILACERO**

**Asignatura:** Estructuras de Datos  
**Proyecto:** FilaCero - Turnos virtuales para clínicas y laboratorios

**1. Tipos de datos abstractos (TDA)**

**1.1. Rol 1 - Recepción (C++)**

**Estructuras:** Cola y ColaEnlazada.

**Valores almacenados:** Turnos de pacientes, identificadores, nombres, servicios y horas de llegada.

**Operaciones:**

- enqueue(x)
- dequeue()
- front()
- estaVacia()
- tamano()
- mostrar()

**1.2. Rol 2 - Consultorio del médico (C++)**

**Estructuras:** PilaEstatica y PilaEnlazada.

**Valores almacenados:** Acciones médicas, síntomas, diagnósticos, exámenes, medicamentos y recetas pendientes de firma.

**Operaciones de PilaEstatica:**

- push(x)
- pop()
- peek()
- estaVacia()
- tamano()
- mostrar()
- estaLlena()
- capacidad()

**Operaciones de PilaEnlazada:**

- push(x)
- pop()
- peek()
- estaVacia()
- tamano()
- mostrar()

**1.3. Rol 3 - Administración de la clínica (React Native)**

**Estructura:** ListaEnlazada.

**Valores almacenados:** Médicos, servicios, consultorios y horarios de atención.

**Operaciones:**

- agregarAlInicio(x)
- agregarAlFinal(x)
- insertarDespuesDe(ref, x)
- buscar(x)
- eliminar(x)
- tamano()
- estaVacia()
- mostrar()
- contarRecursivo()
- mostrarAlReves()

**1.4. Rol 4 - Aplicación del paciente (React Native)**

**Estructura:** PilaEnlazada.

**Valores almacenados:** Identificadores de las pantallas de navegación de la aplicación.

**Operaciones:**

- push(x)
- pop()
- peek()
- estaVacia()
- tamano()
- mostrar()

**Estructura:** ColaEnlazada.

**Valores almacenados:** Avisos y notificaciones del paciente.

**Operaciones:**

- enqueue(x)
- dequeue()
- front()
- estaVacia()
- tamano()
- mostrar()

**2. Contrato de intercambio de archivos**

Los módulos intercambiarán información mediante archivos de texto almacenados en la carpeta `datos/`.

**2.1. Formato general**

- Archivos con extensión `.txt`.
- Un registro por línea.
- Columnas separadas mediante el carácter `|`.
- Primera línea iniciada con `#`, seguida de los nombres de las columnas.
- Los archivos de ejemplo se almacenarán en `datos/ejemplo/`.
- Cada archivo de ejemplo contendrá un mínimo de ocho registros.

**2.2. Definición de archivos**

| Archivo | Responsable de escritura | Responsable de lectura |
|---|---|---|
| turnos.txt | Rol 1 | Rol 4 |
| atendidos.txt | Rol 1 | Rol 2 |
| recetas.txt | Rol 2 | Rol 4 |
| servicios.txt | Rol 3 | Rol 1 |

**turnos.txt**

Contiene la información de los turnos registrados en recepción.

Columnas:

`id|paciente|servicio|hora`

**atendidos.txt**

Contiene la información de los pacientes llamados para recibir atención médica.

Columnas propuestas, pendientes de aprobación:

`id|paciente|servicio|hora_llegada|hora_atencion`

**recetas.txt**

Contiene la información de las recetas médicas emitidas durante las consultas.

Columnas propuestas, pendientes de aprobación:

`id_receta|id_turno|paciente|diagnostico|medicamento|dosis|indicaciones|fecha`

**servicios.txt**

Contiene la información de los servicios médicos disponibles.

Columnas propuestas, pendientes de aprobación:

`id_servicio|servicio|medico|consultorio|hora_inicio|hora_fin|minutos_promedio`

**3. Distribución de roles**

| Rol | Integrante | Responsabilidad | Tecnología |
|---|---|---|---|
| Rol 1 | Heydi Molina | Recepción y gestión de turnos | C++ |
| Rol 2 | Jose Martinez | Consultorio del médico y gestión de recetas | C++ |
| Rol 3 | Sergio Bustillo | Administración de médicos y servicios | React Native / JavaScript |
| Rol 4 | Jhonny Urbina | Aplicación móvil del paciente | React Native / JavaScript |

**4. Organización del repositorio**

| Carpeta | Responsable |
|---|---|
| rol1_cpp_cola/ | Rol 1 |
| rol2_cpp_pila/ | Rol 2 |
| rol3_app_negocio/ | Rol 3 |
| rol4_app_cliente/ | Rol 4 |
| datos/ | Equipo |
| docs/ | Equipo |

Cada integrante realizará modificaciones únicamente en la carpeta correspondiente a su rol.

Las modificaciones en las carpetas compartidas `datos/` y `docs/` deberán contar con el acuerdo del equipo.

Después del Avance 1, cualquier modificación de los nombres establecidos en este contrato deberá comunicarse a todos los integrantes y registrar la fecha del cambio.

**5. Registro de modificaciones**

| Fecha | Descripción |
|---|---|
| 02/12/2026 | Elaboración del borrador inicial del contrato. |

**6. Aprobación del equipo**

El contrato quedará establecido una vez que los cuatro integrantes hayan revisado y aprobado las estructuras, operaciones y formatos de intercambio de información.
