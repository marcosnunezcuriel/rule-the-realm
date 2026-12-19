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

**Siguiente fase prevista** · 01.2, inicializar el cliente tras confirmar el cierre de 01.1. Las versiones y la herramienta de compilación se decidirán entonces.
