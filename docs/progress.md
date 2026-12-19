# Rule the Realm · Registro de avance

## Bloque 01 · Fundamentos del TFG

### 01.1 · Documentar la base de partida

**Estado** · Fase validada. Cliente Phaser inicializado y comprobado en local.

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

**Estado** · Pendiente de validación en el clon de Marcos.

| Dato | Referencia |
|---|---|
| Rama del bloque | `feat/block-01-foundations` |
| Revisión de partida | [8ef95cb](https://github.com/marcosnunezcuriel/rule-the-realm/commit/8ef95cbabdb96a5688422acf65d3cfc3a269f6cf) · Cierre documentado de 01.1 |
| Objetivo | Abrir una escena mínima de Phaser en local y compilar el cliente. |
| Alcance | Cliente en `frontend/`, control de versiones de dependencias y [decisiones técnicas](architecture.md). |

Se ha acordado usar Vite y npm. La configuración fija Phaser 4.3.0, TypeScript 6.0.3 y Vite 8.4.4. La escena permite distinguir el arranque del motor de la simple carga de la página porque el propio motor dibuja el título y su versión.

#### Evidencia de la prueba aislada

En una carpeta temporal ajena al clon se comprobó el código propuesto con Node.js 24.15.0 y npm 12.2.3. Se usaron paquetes de la caché local porque el registro de npm no estaba accesible en ese entorno. La instalación desde el registro y la generación del archivo de bloqueo quedan por comprobar en el clon.

| Comprobación | Resultado |
|---|---|
| Tipos y compilación | La comprobación de tipos y la compilación de Vite terminaron con código de salida 0. |
| Salida de la compilación | Se verificaron el HTML, sus referencias a JavaScript y CSS y la presencia del título y de la versión en el JavaScript. Vite avisó de un fragmento superior a 500 kB. |
| Servidor de desarrollo | Vite indicó que estaba listo. El navegador de prueba agotó el tiempo de conexión. El renderizado sigue pendiente de comprobación visual. |

#### Validación en el clon

Comprobar la instalación, las tres versiones directas, el título y la versión de Phaser en pantalla, el centrado al redimensionar, la recarga y la compilación. Registrar el resultado antes del commit.

**Resultado local** · Dependencias instaladas y versiones verificadas.
Comprobación de tipos correcta. Escena inicial visible en el navegador,
centrada tras redimensionar y funcional después de recargar.
Compilación y previsualización completadas correctamente.

**Siguiente fase prevista** · 01.3, inicializar el servidor tras validar la fase 01.2.
