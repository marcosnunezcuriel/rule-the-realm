# Rule the Realm · Registro de avance

## Bloque 01 · Fundamentos del TFG

### 01.1 · Documentar la base de partida

**Estado** · Fase validada. Ramas, documentación, enlaces y decisiones pendientes comprobados en local.

| Dato | Referencia |
|---|---|
| Repositorio del TFG | [marcosnunezcuriel/rule-the-realm](https://github.com/marcosnunezcuriel/rule-the-realm) |
| Rama del bloque | `feat/block-01-foundations`, desde `develop` |
| Original | [7cdb0860af833f680264ea4687ab91e93214b550](https://github.com/marcosnunezcuriel/rule-the-realm-old/tree/7cdb0860af833f680264ea4687ab91e93214b550) |
| Criterio de cierre | Identificar la revisión del original, qué se conserva, qué cambia y qué queda por decidir. |

**Punto de partida.** En la consulta inicial del 19 de diciembre de 2026, GitHub mostraba el nuevo repositorio vacío, sin commits ni ramas. Marcos confirmó que el clon local estaba vacío. El commit de inicialización sirve para dar un ancestro común a `main` y `develop` y queda fuera de las fases.

**Flujo acordado.** Cada bloque parte de `develop` y utiliza una sola rama. Cada fase validada aporta un commit. Al cerrar el bloque se integra en `develop` conservando sus commits. La integración de `develop` en `main` se reserva para v1.0.0.

**Documentación.** La [hoja de ruta](roadmap.md) ordena el desarrollo. El [backlog](backlog.md) distingue ideas y dudas de las decisiones confirmadas. El [inventario](inventario-recursos.md) recoge los recursos del original. La [arquitectura](architecture.md) compara tecnologías, describe las responsabilidades propuestas y deja abiertas las versiones y herramientas.

### Evidencia disponible

| Comprobación | Resultado |
|---|---|
| Consulta de la revisión original y de su definición del capítulo I | Localizados el commit de referencia y el capítulo de siete días. |
| Comparación del inventario con el árbol de GitHub en esa revisión | Coinciden las 256 rutas y tamaños de los archivos bajo `public/assets/`, con 43 024 919 bytes en total. No se compararon los contenidos binarios. |
| Lectura de eventos, cálculo de efectos y pruebas originales | Documentados los dos resultados del Mayordomo y la condición de la justa. Resultados deducidos del código, pendientes de ejecución. |
| Ejecución del juego y de pruebas automáticas | No realizada. Esta fase carece de aplicación ejecutable y no modifica el original. |

### Validación local

- Comprobar la rama y su origen en `develop`. Verificar que el cambio preparado se limita a los cinco documentos de esta fase.
- Revisar la referencia del original, las decisiones abiertas y los casos de paridad en [arquitectura](architecture.md). Comprobar que los enlaces relativos abren los documentos previstos.
- Consultar el historial de Git para obtener la revisión de cierre.

### 01.2 · Inicializar el cliente

**Estado** · Fase validada. Cliente Phaser inicializado y comprobado en local.

| Dato | Referencia |
|---|---|
| Rama del bloque | `feat/block-01-foundations` |
| Revisión de partida | [8ef95cb](https://github.com/marcosnunezcuriel/rule-the-realm/commit/8ef95cbabdb96a5688422acf65d3cfc3a269f6cf) · Cierre documentado de 01.1 |
| Objetivo | Abrir una escena mínima de Phaser en local y compilar el cliente. |
| Alcance | Cliente en `frontend/`, control de versiones de dependencias y [decisiones técnicas](architecture.md). |

Se ha acordado usar Vite y npm. La configuración fija Phaser 4.3.0, TypeScript 6.0.3 y Vite 8.4.4. La escena permite distinguir el arranque del motor de la simple carga de la página porque el propio motor dibuja el título y su versión.

#### Evidencia de la prueba aislada

En una carpeta temporal ajena al clon se comprobó el código propuesto con Node.js 24.15.0 y npm 12.2.3. Se usaron paquetes de la caché local porque el registro de npm no estaba accesible en ese entorno. La revisión posterior de GitHub confirmó el archivo de bloqueo y las tres versiones directas.

| Comprobación | Resultado |
|---|---|
| Tipos y compilación | La comprobación de tipos y la compilación de Vite terminaron con código de salida 0. |
| Salida de la compilación | Se verificaron el HTML, sus referencias a JavaScript y CSS y la presencia del título y de la versión en el JavaScript. Vite avisó de un fragmento superior a 500 kB. |
| Servidor de desarrollo | Vite indicó que estaba listo. El navegador de prueba agotó el tiempo de conexión. Marcos confirmó posteriormente el renderizado en su clon. |

#### Validación en el clon

La captura de Marcos muestra el título y la versión de Phaser en el navegador en localhost:5173. El commit [78db326](https://github.com/marcosnunezcuriel/rule-the-realm/commit/78db326970473f4ff665ae697426525cd127d624) recoge la comprobación local.

**Resultado local** · Dependencias instaladas y versiones verificadas.
Comprobación de tipos correcta. Escena inicial visible en el navegador,
centrada tras redimensionar y funcional después de recargar.
Compilación y previsualización completadas correctamente.

### 01.3 · Inicializar el servidor

**Estado** · Fase validada. Servidor Spring Boot inicializado y comprobado en local.

| Dato | Referencia |
|---|---|
| Rama del bloque | `feat/block-01-foundations` |
| Revisión de partida | [78db326](https://github.com/marcosnunezcuriel/rule-the-realm/commit/78db326970473f4ff665ae697426525cd127d624) |
| Objetivo | Arrancar el servidor local y comprobar una respuesta HTTP conocida. |
| Decisiones | Java 21, Maven y Spring Boot 4.2.0 con Spring Web MVC y su módulo de pruebas. |
| Alcance | Módulo `backend/`, consulta de disponibilidad y prueba automatizada. [Contrato y responsabilidades](architecture.md). |

Se ha corregido la ubicación del estado de validación del cliente, que figuraba bajo 01.1 mientras el apartado 01.2 ya recogía su resultado satisfactorio.

#### Evidencia de la comprobación aislada

- Se identificaron el JDK Temurin 21.0.11 y Maven 3.10.0. La distribución local de Maven se encontraba en la caché de Maven Wrapper.
- Se contrastaron los módulos y la configuración de pruebas con las fuentes de Spring Boot 4.2.0. El entorno de comprobación no pudo resolver el nombre de Maven Central y carecía del POM padre 4.2.0. La compilación de la versión elegida sigue pendiente.
- Como comprobación complementaria se compilaron las mismas clases Java con Spring Boot 4.1.2 en una carpeta temporal. Tras un problema de carga dinámica se configuró el agente de pruebas al iniciar la JVM de esa prueba. MockMvc registró una prueba superada, cero fallos y cero errores. Faltaban dependencias del complemento de empaquetado en la caché. El arranque directo de las clases compiladas con Tomcat en un puerto local temporal devolvió HTTP 200 y el valor `UP` en el campo `status`.
- El resultado con 4.1.2 es orientativo. La versión prevista en el proyecto se mantiene en 4.2.0.

#### Validación en el clon

1. Confirmar que Maven utiliza el JDK 21 y que el proyecto resuelve Spring Boot 4.2.0.
2. Verificar que la prueba de disponibilidad pasa y se genera el JAR ejecutable.
3. Arrancar el JAR, consultar `GET http://127.0.0.1:8080/api/health` y comprobar HTTP 200, tipo JSON y campo `status` con valor `UP`.
4. Detener el servidor. Comprobar que `backend/target/` queda fuera de Git.

**Resultado local 01.3** · Compilación y empaquetado correctos con
Spring Boot 4.2.0 y Java 21. Prueba automatizada superada.
Servidor arrancado en el puerto 8080. GET /api/health devuelve
HTTP 200, contenido JSON y el estado UP.

### 01.4 · Conectar el cliente y el servidor

**Estado 01.4** · Fase validada. Cliente Phaser conectado al servidor Spring Boot.

| Dato | Referencia |
|---|---|
| Rama | `feat/block-01-foundations` |
| Revisión de partida | [2eec006](https://github.com/marcosnunezcuriel/rule-the-realm/commit/2eec006a548fb5d3d813c5ec98a87f9fe1158aeb) · Cierre de 01.3 |
| Objetivo | Mostrar en Phaser la disponibilidad de Spring Boot y explicar un fallo sin bloquear la escena. |
| Decisiones de Marcos | Arquitectura hexagonal, Lombok y mantener Spring Boot 4.2.0. Ocultar el aviso de parches nuevos en el espacio de trabajo. |
| Implementación | [Arranque en Windows y responsabilidades](architecture.md). Puerto de entrada, servicio Java y adaptador HTTP. Orígenes locales explícitos. Configuración de Vite por entorno y tiempo máximo de espera de cinco segundos. |

#### Pruebas aisladas del código propuesto

| Comprobación | Resultado |
|---|---|
| Maven y Java | Maven 3.10.0, JDK 21 y Spring Boot 4.2.0. Verificación sin conexión con caché local y agente de Mockito precargado en la JVM de pruebas. Tres pruebas MockMvc superadas. |
| JAR ejecutable | Empaquetado correcto. Se comprobó que Lombok no aparece en el JAR y que Tomcat arranca en un puerto local temporal. |
| Orígenes del navegador | Peticiones HTTP reales con los cuatro orígenes admitidos devolvieron 200 y su cabecera de autorización de origen. El origen externo de prueba recibió 403. |
| Cliente | Cinco pruebas con Node superadas. Tipos y compilación correctos. Vite mantiene el aviso de tamaño del JavaScript. |
| Integración | La función TypeScript ejecutada desde Node obtuvo disponibilidad con el JAR en marcha y fallo de red tras detenerlo. Un servidor de prueba sin respuesta produjo tiempo agotado a los cinco segundos. Se comprobó también la ausencia de configuración. |

#### Cierre del bloque

Comprobar en el navegador el estado positivo al cargar, el aviso al recargar con el servidor detenido y la recuperación al volver a arrancarlo y recargar. Revisar la previsualización y el aviso de parche en VS Code. Registrar los resultados antes de confirmar el commit.

**Resultado local 01.4** · Backend compilado correctamente con Lombok.
Tres pruebas de Spring y cinco pruebas del cliente superadas.
Conexión HTTP comprobada en desarrollo y previsualización.
Gestión del servidor apagado y recuperación verificadas.
Advertencia de actualización de parche desactivada en VS Code.

La integración de la rama del bloque en `develop` queda pendiente de la validación y del commit de 01.4. Comprobar el historial remoto antes de iniciar el bloque 02. La rama `main` se reserva para v1.0.0.
