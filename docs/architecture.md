# Rule the Realm · Arquitectura y alcance

**Bloque 01 · Fase 01.4**

[Hoja de ruta](roadmap.md) · [Registro de avance](progress.md) · [Decisiones pendientes](backlog.md) · [Inventario](inventario-recursos.md)

## Qué se conserva del juego de Astaria

El jugador gobierna Astaria a través de audiencias. Una respuesta puede alterar los recursos del reino y cambiar qué encuentros estarán disponibles al día siguiente. El primer objetivo de comparación es el capítulo I del juego original, «Los primeros días de reinado», que abarca los días 1 a 7. Las ampliaciones de la historia se revisarán por separado.

La referencia reproducible es [rule-the-realm-old en 7cdb086](https://github.com/marcosnunezcuriel/rule-the-realm-old/tree/7cdb0860af833f680264ea4687ab91e93214b550). Se conservan las reglas de referencia y las proporciones, transparencias e identidad de las imágenes y el audio existentes. El inventario identifica los recursos por ruta y tamaño. La revisión de autoría y permisos queda pendiente antes de publicar.

## Qué cambia en el TFG

| Área | Original comprobado | Decisión para el TFG |
|---|---|---|
| Presentación | React y TypeScript, con Vite y Vitest en [package.json](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/package.json). | Phaser y TypeScript para las escenas, la interacción y la presentación. |
| Reglas | El cliente calcula consecuencias y organiza las audiencias en TypeScript. | Spring Boot como servidor. Se propone que valide las decisiones y calcule sus efectos para que exista una única interpretación de las reglas. |
| Persistencia | [gameStorage.ts](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/src/storage/gameStorage.ts) lee y valida la partida en el almacenamiento local del navegador. | PostgreSQL gestionado con Supabase. Se propone acceder a los datos desde Spring Boot. La identificación del propietario queda abierta. |
| Ejecución | La referencia se ha estudiado mediante lectura del código. | Pruebas en local durante el desarrollo. GitHub Pages se reserva para el cliente de v1.0.0. El alojamiento del servidor queda pendiente. |

## Recorrido propuesto de una decisión

1. Phaser muestra la audiencia correspondiente al estado de la partida. El jugador elige una respuesta.
2. El cliente comunica la elección a Spring Boot. El servidor comprueba si corresponde al encuentro activo y calcula las variaciones y los desbloqueos.
3. El servidor guarda el resultado en PostgreSQL y devuelve el estado que debe presentar Phaser. Así, el cliente puede mostrar el saldo sin tener que calcularlo por segunda vez.

Esta distribución permite comprobar una regla sin abrir la escena y cambiar la presentación sin modificar el balance. Sigue siendo una propuesta. Los contratos, el modelo relacional y la recuperación ante fallos se concretarán con las fases correspondientes.

## Casos de referencia para comprobar la paridad

Una partida nueva comienza el día 1 con 250 de oro y 100 en cada una de las otras cuatro variables. Los dos primeros casos parten de ese mismo estado y se comprueban por separado.

| Caso | Oro | Prestigio | Fe | Población | Ejército |
|---|---:|---:|---:|---:|---:|
| Inicio de partida | 250 | 100 | 100 | 100 | 100 |
| Evento 1 · El Mayordomo contrata más servidumbre | 240 | 105 | 100 | 100 | 100 |
| Evento 1 · El Mayordomo mantiene la plantilla | 250 | 95 | 100 | 100 | 100 |

La aceptación suma cinco puntos de prestigio incluso cuando ya se tienen 100. Limitar el resultado a 100 alteraría la regla. La segunda comprobación cubre una consecuencia diferida. Aceptar los festejos de la Consejera Real en el evento `2` desbloquea la justa `2.1` al inicio del día 2. Rechazarlos deja la justa bloqueada si se parte de una partida nueva. El identificador `2.1` es una cadena del catálogo de eventos.

| Evidencia en el original | Qué permite comprobar |
|---|---|
| [Definición del capítulo I](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/src/data/chapters/chapter1/index.ts) y [createGameState.ts](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/src/game/state/createGameState.ts) | Días del capítulo y creación de una partida. |
| [initialState.ts](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/src/game/state/initialState.ts) y [day01.ts](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/src/data/chapters/chapter1/events/day01.ts) | Valores iniciales, opciones y efectos del día 1. |
| [getDecisionConsequences.ts](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/src/game/consequences/getDecisionConsequences.ts) y [applyStatChanges.ts](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/src/game/consequences/applyStatChanges.ts) | Orden de aplicación y suma de las variaciones. |
| [joust.ts](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/src/data/chapters/chapter1/events/joust.ts) y [chapter1Events.test.ts](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/src/test/data/chapter1Events.test.ts) | Momento de la justa y condiciones de acceso. |

Los resultados anteriores se deducen de las fuentes. Queda pendiente reproducirlos en el TFG. La fase 05.1 iniciará los catálogos de eventos y personajes.

## Cliente local · Fase 01.2

El cliente se ubica en `frontend/`. La página dispone de un contenedor para el lienzo. El punto de entrada, `src/main.ts`, crea el juego y registra la escena de prueba, `src/scenes/StartScene.ts`. Esta escena muestra el título y la versión de Phaser que se ha cargado. No necesita servidor de juego, imágenes ni audio.

| Herramienta | Versión de referencia | Función |
|---|---|---|
| Node.js y npm | 24.15.0 y 12.2.3 | Entorno utilizado para la comprobación aislada. npm gestiona las dependencias y los comandos del proyecto. |
| [Phaser](https://phaser.io/download/release/v4.3.0) | 4.3.0 | Motor de escenas y renderizado. Su paquete incorpora los tipos. |
| [TypeScript](https://github.com/microsoft/TypeScript/releases/tag/v6.0.3) | 6.0.3 | Comprobación estricta del código de la aplicación sin generar JavaScript adicional. |
| [Vite](https://github.com/vitejs/vite/releases/tag/v8.4.4) | 8.4.4 | Servidor de desarrollo y compilación para navegador. |

El archivo `package.json` fija las tres dependencias directas. Se versiona también `package-lock.json`, generado por npm al instalar, para reproducir la resolución de dependencias. Se excluyen del control de versiones `node_modules/` y `dist/`.

### Decisiones de implementación

- **Separar la comprobación de tipos de la transformación.** [Vite transforma TypeScript](https://vite.dev/guide/features.html#typescript) sin verificar todos sus tipos. La compilación ejecuta primero el comprobador de TypeScript y se detiene si encuentra errores.
- **Conservar las proporciones.** La escena de prueba utiliza una superficie lógica de 1280 × 720 y [escalado proporcional centrado](https://phaser.io/oss/docs/phaser/concepts/scale-manager). En ventanas con otra proporción pueden quedar bandas. Esta referencia provisional permite verificar el arranque. La composición de Astaria se revisará con sus recursos en el bloque 02.
- **Mantener la escena aislada.** En 01.2 la comprobación de arranque se hizo sin la API. Se podrá distinguir un fallo de renderizado de un fallo de comunicación al conectar ambos procesos.

## Servidor local · Fase 01.3

El módulo `backend/` utiliza Java 21 y [Spring Boot 4.2.0](https://docs.spring.io/spring-boot/4.2/system-requirements.html). La herramienta de construcción es [Apache Maven](https://maven.apache.org/), con 3.10.0 como referencia de desarrollo. Maven debe ejecutarse con el JDK 21. El proyecto declara la versión de Java en el POM y hereda de Spring Boot la gestión de las versiones de sus dependencias. El identificador técnico `0.0.0-SNAPSHOT` distingue el artefacto de desarrollo de la entrega del juego.

### Componentes y responsabilidades

| Componente | Responsabilidad |
|---|---|
| `RuleTheRealmApplication` | Arrancar Spring Boot y detectar los componentes del paquete raíz y sus subpaquetes. |
| `HealthController` | Atender la consulta de disponibilidad mediante Spring Web MVC. |
| `application.properties` | Identificar la aplicación y limitar la escucha local a 127.0.0.1 en el puerto 8080. |
| `HealthControllerTest` | Cargar el contexto de la aplicación y comprobar el contrato mediante MockMvc. |

Spring Web MVC incorpora el servidor Tomcat embebido y la conversión de objetos a JSON. El módulo de pruebas web se limita a las pruebas. Maven genera el JAR ejecutable en `backend/target/`, que se excluye del historial de Git.

### Contrato de disponibilidad

| Elemento | Valor esperado |
|---|---|
| Método y ruta | `GET /api/health` |
| Dirección local | [http://127.0.0.1:8080/api/health](http://127.0.0.1:8080/api/health) |
| Petición | Sin parámetros ni cuerpo |
| Respuesta correcta | HTTP 200 con contenido `application/json` |
| Campo | `status`, cadena con valor `UP` |

La consulta permite comprobar que la aplicación puede recibir una petición, resolver la ruta y devolver JSON. No altera el estado del reino ni verifica la base de datos. En 01.3 el controlador devolvía directamente una respuesta constante. Desde 01.4 consulta el puerto de entrada del servidor.

### Qué comprueba cada prueba

1. **Prueba automatizada.** MockMvc procesa la petición dentro del contexto de Spring sin abrir un puerto de red. Comprueba el estado HTTP, el tipo de contenido y el valor del campo.
2. **Comprobación manual.** Arrancar el JAR y consultar la dirección local desde otro proceso verifica también el empaquetado y la escucha real de Tomcat.

## Conexión del cliente y arquitectura hexagonal · Fase 01.4

**Decisión de arquitectura.** El backend sigue el modelo de puertos y adaptadores. La aplicación define las operaciones que admite. Los adaptadores traducen las solicitudes de tecnologías externas a esas operaciones. Las dependencias del código apuntan hacia el interior. El objetivo es que las futuras reglas de Astaria se puedan probar sin levantar Spring ni conectarse a una base de datos.

| Pieza | Papel actual |
|---|---|
| `adapter.in.web.HealthController` | Adaptador de entrada. Recibe HTTP, aplica la política de orígenes local y convierte el resultado en JSON. |
| `application.port.in.CheckHealthUseCase` | Puerto de entrada. Expresa la consulta de disponibilidad en Java sin tipos de Spring ni HTTP. |
| `application.service.CheckHealthService` | Implementa el puerto. Devuelve el estado de la aplicación sin consultar sistemas externos. |
| `RuleTheRealmApplication` | Arranca el proceso y registra la implementación que Spring inyecta en el controlador. |

El controlador solo conoce la interfaz. El servicio implementa esa interfaz y desconoce qué controlador lo invoca. Para esta respuesta constante, la separación añade dos tipos pequeños. Su utilidad es establecer una frontera que se repetirá cuando se introduzcan operaciones de juego.

**Límites actuales.** La disponibilidad es una consulta técnica. No representa una entidad del reino ni requiere almacenamiento. Cuando un caso de uso necesite guardar o recuperar datos, la aplicación definirá un puerto de salida y un adaptador externo lo implementará. Las reglas de dominio permanecerán independientes de HTTP y PostgreSQL. El modelo relacional continúa pendiente.

### Compilación y herramientas

[Lombok](https://projectlombok.org/setup/maven) genera el constructor que recibe el puerto en el adaptador web. Se usa la versión 1.18.48 gestionada por Spring Boot 4.2.0. Maven procesa sus anotaciones y excluye Lombok del JAR ejecutable. El núcleo de aplicación utiliza Java estándar.

El ajuste de VS Code del espacio de trabajo omite el aviso de parches nuevos de Spring Boot. Afecta a quienes abran el repositorio con esa configuración. Conserva las demás comprobaciones y la versión 4.2.0. Al reconsiderar actualizaciones, quitar el ajuste permite volver a ver los avisos.

### Petición, estados y límites

1. Al crear la escena, Phaser muestra el título y el estado de conexión. Lanza una petición asíncrona de disponibilidad. No espera el resultado para dibujar.
2. El cliente de HTTP toma el origen de la API de `VITE_API_URL`. La configuración local compartida está en `frontend/.env`. Las sustituciones particulares de cada entorno se pueden guardar en `.env.local` o en el archivo local del modo de Vite correspondiente. Reiniciar Vite después de cambiarlo y volver a compilar para previsualizar. Estas variables son visibles en el navegador y no deben contener secretos.
3. Spring admite en esta ruta los orígenes HTTP locales con host `localhost` o `127.0.0.1` y puertos 5173 o 4173. Los orígenes son exactos. El control CORS del navegador no identifica al propietario de una partida.
4. El cliente exige HTTP 200 y un JSON cuyo campo `status` valga `UP`. Distingue configuración ausente, error de red, tiempo agotado, estado HTTP inesperado y datos incorrectos. Un fallo de CORS puede manifestarse en el navegador como error de red.
5. Cada carga de la escena realiza una consulta. Tras cinco segundos se cancela la espera y al destruirse el texto se cancela la petición pendiente. Para comprobar un cambio en el servidor hay que recargar la página.

### Arranque local en Windows

Usar dos terminales de PowerShell desde la raíz del repositorio. Requisitos de referencia, JDK 21, Maven 3.10.0, Node.js 24 y npm.

| Terminal | Carpeta | Procedimiento |
|---|---|---|
| Servidor | `backend/` | Ejecutar las fases Maven `clean verify` con el JDK 21. Si Maven no está en el PATH, utilizar el ejecutable `bin/mvn.cmd` de la distribución instalada. Ejecutar con Java el JAR de `target/` terminado en `SNAPSHOT.jar`. Mantener la terminal abierta. |
| Cliente | `frontend/` | Restaurar dependencias con `npm ci` si falta la instalación. Ejecutar las pruebas con `node --test test/health.test.mjs`, compilar con `npm run build` y arrancar con `npm run dev -- --strictPort`. Abrir [el cliente local](http://localhost:5173). |

Para probar la compilación, detener el servidor de desarrollo de Vite y lanzar `npm run preview -- --strictPort` en la segunda terminal. Abrir [la previsualización](http://localhost:4173). Para probar el fallo de red, detener el servidor Java con Ctrl+C y recargar la página. Reiniciarlo y recargar para comprobar la recuperación. Si un puerto está ocupado, revisar el proceso local antes de cambiar la configuración.

## Decisiones abiertas

| Cuándo | Qué falta decidir |
|---|---|
| Bloque 03 · Datos | Versión efectiva de PostgreSQL, acceso a las partidas y separación entre partida, colecciones y ajustes. Las cuentas de usuario siguen sin decidirse. |
| Antes de publicar v1.0.0 | Alojamiento de Spring Boot y conexión del cliente público con la API. |

El repositorio agrupa el cliente en `frontend/`, el servidor en `backend/` y la documentación en `docs/`. Cada aplicación tiene su propio proceso de construcción.
