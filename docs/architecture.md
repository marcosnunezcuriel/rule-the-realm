# Rule the Realm · Arquitectura y alcance

**Bloque 01 · Fase 01.1**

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

## Decisiones abiertas

| Cuándo | Qué falta decidir |
|---|---|
| 01.2 · Cliente | Versiones compatibles de Phaser, TypeScript y entorno de desarrollo, gestor de paquetes y herramienta de compilación. |
| 01.3 · Servidor | Versión de Spring Boot, lenguaje JVM, JDK y herramienta de construcción. Java figura como propuesta. |
| 01.4 · Comunicación | Contrato inicial, dirección local de la API y tratamiento de errores. Se propone HTTP con JSON. |
| Bloque 03 · Datos | Versión efectiva de PostgreSQL, acceso a las partidas y separación entre partida, colecciones y ajustes. Las cuentas de usuario siguen sin decidirse. |
| Antes de publicar v1.0.0 | Alojamiento de Spring Boot y conexión del cliente público con la API. |

La organización prevista es un único repositorio con `frontend/`, `backend/` y `docs/`. En 01.1 solo se incorpora documentación.
