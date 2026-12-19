# Rule the Realm · Hoja de ruta del TFG

**13 bloques · 59 fases · v1.0.0**

Cada bloque tiene una rama. Cada fila de fase representa un commit de trabajo y una comprobación. El orden, los nombres y los criterios son una propuesta de planificación para Marcos. No indican avances realizados.

## Alcance y fuentes

- **Confirmado por Marcos.** Phaser y TypeScript para el juego, Spring Boot para el servidor y PostgreSQL gestionado con Supabase. Se utilizan las imágenes actuales. Desarrollo y pruebas de la aplicación en local. Publicación del frontend en GitHub Pages al terminar v1.0.0.
- **Objetivo de historia.** El capítulo I procede del juego original. Los capítulos II–V se planifican a partir de las seis notas. Revisar sus guiones antes de convertirlos en datos. No hay un número cerrado de días para III–V ni una fecha de defensa asignada.
- **Punto de control.** El bloque 06 permite demostrar en local un capítulo, la persistencia, la API y las colecciones. Antes de ampliar la historia, contrastar esfuerzo pendiente con el calendario académico. Este control no genera publicación ni etiqueta.
- **Propuestas técnicas.** Organizar un solo repositorio en frontend/, backend/ y docs/. Usar Java para Spring Boot, un contrato HTTP con JSON y reglas persistentes en el servidor. Confirmar versiones y herramientas de compilación con Marcos en 01.2–01.3. Resolver el acceso a partidas en 03.1. Usar Supabase para PostgreSQL no implica elegir autenticación de Supabase o exigir cuentas.
- **Referencia del original.** [Repositorio y revisión consultada](https://github.com/marcosnunezcuriel/rule-the-realm-old/tree/7cdb0860af833f680264ea4687ab91e93214b550). Se revisaron fuentes, reglas, estructura y catálogos estáticamente. No se ejecutó el juego. El inventario adjunto localiza los recursos. La matriz de ideas y dudas está en backlog.md.

## Cómo usar el plan

1. Marcos crea el nuevo repositorio y comparte la URL. Si está vacío, el primer commit que permite crear main y develop es de inicialización y queda fuera de las fases. Si existen, comprobarlas y conservar su historial.
2. Antes de cada desarrollo, el asistente consulta GitHub en modo lectura. Verifica la rama, el último commit, el estado documentado y las fuentes relevantes. Si falta información local, solicita el cambio concreto. Nunca escribe en GitHub ni en la copia de trabajo de Marcos.
3. Marcos parte de develop actualizado y crea o retoma la rama de bloque. Recibe el código y los comandos en el chat, y los archivos no ejecutables en un ZIP de rutas relativas. Si hay muchos pasos, todos pertenecen a la misma fase.
4. Cada fase incluye pruebas y la documentación que cambie. Marcos valida y hace el commit descrito. El asistente diferencia pruebas ejecutadas, verificaciones estáticas y pruebas pendientes. Si hay fallos, resolverlos antes de avanzar. Las correcciones posteriores no justifican reescribir commits publicados.
5. Al cerrar un bloque, Marcos fusiona su rama con develop preservando los commits individuales. El siguiente bloque parte del develop integrado. Los commits de fusión son operaciones de integración y no cuentan como fases. Reservar main para la entrega final.

## Mapa de trabajo

| Bloque | Objetivo | Fases | Rama |
|---|---|---:|---|
| 01 | Fundamentos del TFG | 4 | `feat/block-01-foundations` |
| 02 | Escenas y recursos existentes | 4 | `feat/block-02-phaser-scenes` |
| 03 | PostgreSQL y partidas | 5 | `feat/block-03-supabase-saves` |
| 04 | Reglas del reino | 5 | `feat/block-04-kingdom-engine` |
| 05 | Capítulo I · Primeros pasos del reinado | 5 | `feat/block-05-chapter-one` |
| 06 | Objetos, logros y álbum | 6 | `feat/block-06-collections-album` |
| 07 | Cambios de las notas y continuidad | 5 | `feat/block-07-world-progression` |
| 08 | Capítulo II · Fe y peste | 4 | `feat/block-08-chapter-two` |
| 09 | Capítulo III · Rebelión del Duque de Bosqueencantado | 4 | `feat/block-09-chapter-three` |
| 10 | Capítulo IV · El reino del mar | 4 | `feat/block-10-chapter-four` |
| 11 | Capítulo V · Se acerca el invierno | 5 | `feat/block-11-chapter-five` |
| 12 | Pruebas, revisión y memoria | 5 | `feat/block-12-quality-tfg` |
| 13 | Preparación de v1.0.0 y publicación final | 3 | `release/block-13-v1` |

## Bloque 01 · Fundamentos del TFG

**Rama** `feat/block-01-foundations`

**Resultado** Dejar ambas aplicaciones listas para trabajar en local.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 01.1 | **Documentar la base de partida.** Registrar alcance, ramas, versiones por decidir y comparación con el clásico. Crear docs/progress.md. | La revisión del original y las decisiones abiertas quedan identificadas. | `docs: define tfg scope and legacy baseline` |
| 01.2 | **Inicializar el cliente.** Crear frontend/ con Phaser y TypeScript. Fijar la herramienta de compilación y las versiones compatibles. | Una escena mínima abre en local y el cliente compila. | `chore: initialize phaser typescript frontend` |
| 01.3 | **Inicializar el servidor.** Crear backend/ con Spring Boot. Acordar lenguaje JVM, JDK y herramienta de construcción. Añadir una comprobación de disponibilidad. | Arranca en local y la comprobación devuelve una respuesta conocida. | `chore: initialize spring boot backend` |
| 01.4 | **Conectar ambos procesos.** Configurar la URL de API por entorno. Documentar el arranque en Windows y la separación de responsabilidades. | El navegador recibe la respuesta del servidor y explica un fallo de conexión sin bloquearse. | `feat: connect phaser to local spring boot api` |

## Bloque 02 · Escenas y recursos existentes

**Rama** `feat/block-02-phaser-scenes`

**Resultado** Completar una audiencia de prueba en Phaser con el aspecto actual de Astaria.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 02.1 | **Recuperar recursos.** Contrastar el inventario con el original. Seleccionar solo los fondos, monarcas, visitante, fuentes y sonidos de la primera escena. | Rutas, nombres y proporciones coinciden. El ZIP de recursos mantiene las carpetas. | `chore: organize existing game assets` |
| 02.2 | **Arranque y menú.** Implementar carga, menú y transición a nueva partida. Manejar recursos ausentes. | Una recarga vuelve a un menú utilizable. No hay peticiones a rutas rotas. | `feat: build loading scenes and main menu` |
| 02.3 | **Monarca y sala.** Componer la sala con los fondos actuales. Recuperar selección rey/reina, introducción y cinco indicadores. | Ambas selecciones muestran la variante adecuada sin distorsión en escritorio y móvil. | `feat: compose throne scene with existing images` |
| 02.4 | **Audiencia de prueba.** Incorporar visitante, texto progresivo, Sí, No y Continuar con datos provisionales. Usar transiciones de escena y sonido existente. | Un doble clic no salta dos pasos. Reabrir la escena no duplica audio ni controles. | `feat: prototype audience controls and dialogue` |

## Bloque 03 · PostgreSQL y partidas

**Rama** `feat/block-03-supabase-saves`

**Resultado** Demostrar en local que una partida se guarda desde Spring Boot y se recupera después de reiniciar.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 03.1 | **Definir datos y acceso.** Separar partida, progreso permanente y ajustes. Decidir cómo identificar al propietario antes de exponer datos. Dibujar relaciones y contrato de guardado. | El diseño distingue nueva partida de borrar colecciones. La modalidad de acceso queda explícita. | `docs: define save model and ownership` |
| 03.2 | **Conectar con Supabase.** Configurar la conexión PostgreSQL del servidor para desarrollo. Preparar el esquema inicial y su evolución reproducible. | Spring Boot puede leer y escribir datos de prueba. El navegador y Git no contienen credenciales de BD. | `feat: connect spring boot to supabase postgres` |
| 03.3 | **Crear y recuperar partidas.** Implementar desde Spring Boot crear, consultar y continuar. Validar entradas y acceso según la modalidad elegida. | Una partida inexistente o ajena no se entrega. Las pruebas usan datos de desarrollo. | `feat: implement game save endpoints` |
| 03.4 | **Guardar una decisión.** Aceptar el identificador de acción y la revisión esperada. Persistir la decisión y el nuevo estado de forma conjunta. | Repetir la misma petición no altera dos veces el resultado. Una versión antigua no pisa una nueva. | `feat: persist decisions atomically` |
| 03.5 | **Conectar con el menú.** Sustituir la audiencia provisional por el flujo de crear, decidir y continuar. Tratar caída de red y confirmación de sustitución. | Tras reiniciar cliente y servidor se recupera el último estado confirmado. | `feat: restore saved sessions in phaser` |

## Bloque 04 · Reglas del reino

**Rama** `feat/block-04-kingdom-engine`

**Resultado** Recuperar el comportamiento de las reglas del original y comprobarlo sin depender de la velocidad de las animaciones.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 04.1 | **Estadísticas y derrota.** Reproducir estado inicial, variaciones y prioridad de las cinco derrotas. Verificar los umbrales del original. | Casos de control para oro −49 y −50, y para el resto de indicadores a 1 y 0. | `feat: implement kingdom stats and defeat rules` |
| 04.2 | **Audiencias.** Distinguir decisiones, mensajes informativos, réplicas, efectos de respuesta y efectos al finalizar. | Cada efecto se aplica una sola vez, incluso al cerrar o reanudar la pantalla. | `feat: resolve audience decisions and effects` |
| 04.3 | **Calendario y condiciones.** Programar orden diario, condiciones de historia, desbloqueos y escenas especiales. | Las ramas excluyentes y las citas diferidas se activan en el momento correcto. | `feat: schedule conditional story events` |
| 04.4 | **Modificadores y deuda.** Recuperar los siete modificadores, intereses, avisos y recuperación económica. | Probar cierre con deuda, oro cero y recuperación positiva por otros modificadores. | `feat: apply daily modifiers and debt rules` |
| 04.5 | **Cierre del día.** Integrar descanso, balance, cambio de día, epílogo, derrota y reanudación entre pasos. | Recargar tras un cierre no repite intereses ni permite completar un capítulo perdido. | `feat: advance days and chapter endings` |

## Bloque 05 · Capítulo I · Primeros pasos del reinado

**Rama** `feat/block-05-chapter-one`

**Resultado** Completar una partida del capítulo original y usar sus resultados como referencia para las ampliaciones.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 05.1 | **Días 1 y 2.** Registrar personajes y acontecimientos iniciales, variantes y justa del día 2. Iniciar docs/events.md y docs/characters.md. | Las dos variantes de monarca completan la justa antes de las audiencias ordinarias. | `feat: restore chapter one opening and joust` |
| 05.2 | **Días 3 y 4.** Trasladar condiciones y consecuencias. Revisar encargos 23 y 24 y sus entregas. | Tomar o rechazar cada encargo altera únicamente la cadena correspondiente. | `feat: restore chapter one days three and four` |
| 05.3 | **Días 5 y 6.** Recuperar eventos y entregas condicionadas. Documentar los identificadores originales. | Se verifican 23.1 y 24.1 sin crear un evento 24.2 ficticio. | `feat: restore chapter one days five and six` |
| 05.4 | **Día 7 y epílogo.** Completar el banquero del evento 41, la fiebre negra, el cierre y el epílogo. | El registro conserva las 70 definiciones ordinarias o condicionales y la justa. Una partida no tiene que verlas todas. | `feat: finish chapter one and its epilogue` |
| 05.5 | **Presentación del capítulo.** Integrar variantes de fondo por hora y modificadores, audio, notificaciones, resumen y derrota con recursos actuales. | Verificar un recorrido de supervivencia y uno de derrota, con recargas intermedias. | `test: verify chapter one gameplay and presentation` |

## Bloque 06 · Objetos, logros y álbum

**Rama** `feat/block-06-collections-album`

**Resultado** Validar localmente el núcleo del TFG con un capítulo, backend y base de datos. No publicar una versión intermedia.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 06.1 | **Objetos y logros.** Recuperar el comportamiento de las seis fichas de objetos, himno y logros de referencia. Registrar los veinte originales para decidir después la reducción. | Iniciar otra partida conserva las colecciones según el diseño acordado. | `feat: persist items and achievements` |
| 06.2 | **Catálogo de cromos.** Recuperar 136 IDs, 10 categorías, rarezas, marcos, fondos y retratos originales. | Cada ID resuelve una imagen. Los recuentos por rareza cuadran con 68, 41, 20 y 7. | `feat: restore collectible card catalog` |
| 06.3 | **Sobres y canje.** Implementar reparto por día y capítulo, rareza mínima, duplicados y canje. Guardar la apertura antes de animarla. | Reintentar no crea sobres ni duplica puntos. Una partida de siete resúmenes y un capítulo superado concede diez sobres. | `feat: implement pack rewards and redemption` |
| 06.4 | **Libro adaptable.** Ampliar la lectura de la colección, detalle, navegación y categorías. Probar una página en vertical y doble página cuando haya espacio. | Se puede leer y navegar a 360 px de ancho sin desplazamiento horizontal obligatorio. | `feat: build responsive album views` |
| 06.5 | **Apertura e inserción.** Recuperar la presentación de los sobres y el guardado. Suprimir el contador de nuevos durante la inserción. | Tras recargar a mitad de animación se mantienen los mismos cinco cromos y el saldo. | `feat: resume card openings and album insertion` |
| 06.6 | **Prueba integral local.** Unir partida, colecciones, álbum, sonido y retorno al menú. Anotar diferencias conocidas frente al original. | Una segunda ejecución recupera el estado persistido. Guardar evidencia para el TFG. | `test: verify local end to end gameplay` |

## Bloque 07 · Cambios de las notas y continuidad

**Rama** `feat/block-07-world-progression`

**Resultado** Aplicar las mejoras compartidas sin perder el origen de cada decisión. Las solicitudes de imágenes nuevas quedan aplazadas.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 07.1 | **Reglas entre capítulos.** Conservar decisiones y obligaciones entre capítulos. Distinguir las consecuencias inmediatas de las programadas para otro día. | El préstamo 41 se puede consultar desde III. Una cita futura sobrevive a una recarga. | `feat: carry story choices across chapters` |
| 07.2 | **Logros reorganizados.** Separar globales, álbum y capítulos. Elegir con Marcos los diez de I. Precisar Reino dorado y logros de colección. | Las categorías no duplican premios. Probar 1000 y 1001 monedas para el umbral estricto. | `feat: reorganize achievement groups` |
| 07.3 | **Objetos en la sala.** Colocar sobre el fondo actual los objetos que dispongan de imagen y posición aprobada. Resolver qué se muestra al reiniciar. | Los objetos visibles no ocultan al visitante ni los controles y persisten al continuar. | `feat: display earned items in the throne room` |
| 07.4 | **Mapa y recompensas.** Condicionar el mapa del menú a su obtención. Preparar traslado al III de himno y retratos y sustituciones de I según notas. | Antes de obtener el mapa no se abre. No se rompe una partida anterior al cambiar la ubicación de premios. | `feat: gate map access and chapter rewards` |
| 07.5 | **Fichas y nombres.** Actualizar Alta Abadesa y Matador de Molinos. Revisar plantas y guardián. Mantener referencias gráficas estables. | Cambiar el nombre visible no invalida cromos antiguos. Las variantes gráficas ausentes se anotan. | `fix: align names and collectible references` |

## Bloque 08 · Capítulo II · Fe y peste

**Rama** `feat/block-08-chapter-two`

**Resultado** Enlazar el epílogo de I con la peste y cerrar el día 14 con la catedral.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 08.1 | **Guion y condiciones.** Definir días 8–14 y consecuencias. Aclarar cómo influye el jugador en una construcción obligatoria y qué ofrece el sultán. | Cada decisión tiene una consecuencia definida. La catedral puede concluir en toda ruta válida. | `docs: design faith and plague chapter` |
| 08.2 | **Apertura.** Implementar día 8, oferta de la Alta Abadesa y primeros sucesos de peste y catedral. | Comparar ambas respuestas con las cantidades exactas del documento de ideas. | `feat: open chapter two with the plague crisis` |
| 08.3 | **Cartógrafo y sultán.** Integrar encargo, entrega posterior del mapa y oferta aprobada del sultán. Completar las audiencias intermedias. | Aceptar y rechazar el mapa conducen a estados correctos del menú tras reiniciar. | `feat: add cartographer and sultan events` |
| 08.4 | **Fin del día 14.** Completar la obra como último evento, recompensas, balance y epílogo. Usar material gráfico disponible. | No se intercala otra audiencia ordinaria tras el cierre de la catedral. Se puede avanzar a III. | `feat: conclude chapter two at the cathedral` |

## Bloque 09 · Capítulo III · Rebelión del Duque de Bosqueencantado

**Rama** `feat/block-09-chapter-three`

**Resultado** Resolver el conflicto y conservar las obligaciones que deba atender el jugador en IV.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 09.1 | **Diseñar la rebelión.** Definir condiciones del destronamiento, banquete, logro Juego de tronos y reclamación del banquero. | El banquero distingue aceptar el préstamo de rechazarlo. Se define prioridad de derrotas coincidentes. | `docs: design duke rebellion outcomes` |
| 09.2 | **Día 15 y premios.** Aplicar los traslados confirmados. Revisar 23.1 y 24.1 con sus encargos y ambas variantes de monarca. | El rey recibe el retrato que le corresponde y la reina el suyo. El himno no se concede dos veces. | `feat: deliver royal rewards in chapter three` |
| 09.3 | **Rebelión y alianza.** Implementar la reclamación condicional, alianza militar y derrota especial por el duque. | Solo la alianza aceptada genera el pago de 100 monedas en IV. El destronamiento termina la partida. | `feat: resolve rebellion and record alliance` |
| 09.4 | **Banquete.** Cerrar la ruta de supervivencia con el banquete y el enlace a IV. Reutilizar fondos y personajes disponibles. | Una derrota no muestra la celebración. La obligación de alianza se conserva al volver. | `feat: close chapter three with the banquet` |

## Bloque 10 · Capítulo IV · El reino del mar

**Rama** `feat/block-10-chapter-four`

**Resultado** Resolver la crisis marítima y las cadenas secundarias que Marcos confirme para este capítulo.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 10.1 | **Guion marítimo.** Ordenar tsunami, puerto, bosque, árbol mágico y seres del mar. Concretar el papel de las mascotas. | La secuencia identifica prerrequisitos, personajes disponibles y recursos pendientes. | `docs: design sea kingdom story` |
| 10.2 | **Inicio de IV.** Cobrar 100 monedas el primer día solo si hubo alianza. Integrar el tsunami mágico y sus efectos. | Probar con alianza, sin ella y con oro insuficiente. La recarga no duplica el cobro. | `feat: process alliance payment and magical tsunami` |
| 10.3 | **Bosque y mascotas.** Integrar ayuda de las plantas. Si se confirma la cadena de mascotas, incorporar domador, princesa, dragón, príncipe, fénix y cetrero. | Una mascota rechazada no protagoniza después un evento como mascota adquirida. | `feat: implement forest allies and pet events` |
| 10.4 | **Cierre marítimo.** Resolver el conflicto, logros confirmados y epílogo con los recursos existentes. | Las rutas alternativas alcanzan su desenlace y permiten entrar en V si hay supervivencia. | `feat: resolve the sea kingdom conflict` |

## Bloque 11 · Capítulo V · Se acerca el invierno

**Rama** `feat/block-11-chapter-five`

**Resultado** Terminar la campaña y sus rutas de derrota o supervivencia.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 11.1 | **Guion del invierno.** Concretar nevada, yeti, visitante de regiones polares y resolución mágica. Registrar recursos disponibles y faltantes. | Cada secuencia tiene un final y se conoce qué ideas quedan pendientes. | `docs: design winter chapter and campaign ending` |
| 11.2 | **Primeras audiencias.** Implementar crisis de invierno, visitantes y consecuencias con imágenes existentes. | Los indicadores heredados de IV y las variantes de monarca se mantienen. | `feat: implement winter audiences` |
| 11.3 | **Resolución mágica.** Completar el arco de invierno y su último cierre. Usar mapa nevado solo si existe uno aprobado. | La derrota y el cierre satisfactorio abren pantallas distintas. | `feat: resolve winter and close campaign` |
| 11.4 | **Final de historia.** Integrar epílogo, final de partida y retorno al menú. Mantener los títulos por estadística como idea futura salvo aprobación. | El final queda registrado una vez y una nueva partida no arrastra decisiones de la anterior. | `feat: add campaign ending and replay flow` |
| 11.5 | **Validación narrativa.** Recorrer I–V y comprobar consecuencias entre capítulos, logros, objetos, álbum y ramas negativas. | Comprobar al menos una ruta completa y derrotas durante la campaña, con evidencia reproducible. | `test: verify five chapter campaign continuity` |

## Bloque 12 · Pruebas, revisión y memoria

**Rama** `feat/block-12-quality-tfg`

**Resultado** Consolidar las evidencias del TFG y resolver errores antes de la versión final.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 12.1 | **Recursos y textos.** Revisar referencias, capitalización, tamaño y origen de imágenes, audio, fuentes y créditos. | Sin archivos ausentes en las rutas jugables. Los permisos de publicación están revisados. | `test: verify game assets and credits` |
| 12.2 | **Pantallas y controles.** Revisar móvil, escritorio, álbum, textos largos, navegación, sonido, interrupciones y rendimiento. | Entrar y salir varias veces no acumula controles o sonidos. El texto sigue legible. | `fix: polish responsive scenes and input` |
| 12.3 | **Persistencia y acceso.** Probar datos inválidos, aislamiento, reintentos, concurrencia, migraciones y recuperación tras fallo. | No hay secretos en la compilación cliente. Un fallo de escritura no deja premios parciales. | `test: verify spring boot persistence and access` |
| 12.4 | **Regresión integral.** Ejecutar pruebas disponibles de cliente, servidor y PostgreSQL. Repetir los casos críticos desde una instalación limpia. | Registrar pasos y resultados reales, clasificar fallos y resolver los que bloqueen la entrega. | `test: complete local release regression suite` |
| 12.5 | **Memoria y defensa.** Consolidar objetivos, decisiones técnicas, modelo relacional, funcionamiento, pruebas, limitaciones y fuentes según la rúbrica. | Las capturas y resultados se corresponden con la versión real. Marcos puede reproducir la demostración. | `docs: complete tfg evidence and demonstration guide` |

## Bloque 13 · Preparación de v1.0.0 y publicación final

**Rama** `release/block-13-v1`

**Resultado** Preparar la entrega sin publicarla mientras el desarrollo siga en curso.

| Fase | Trabajo | Comprobación para cerrar | Mensaje del commit |
|---|---|---|---|
| 13.1 | **Preparar la compilación.** Configurar la ruta base real de Pages, URL pública de API parametrizada y rutas relativas. Preparar la ejecución de Spring Boot en el destino que elija Marcos. | Servir localmente la compilación bajo la subruta prevista. Cargan imágenes y audio. Sin despliegue. | `build: prepare github pages frontend and api configuration` |
| 13.2 | **Ensayo local final.** Probar compilación final, reinicio de API, conexión PostgreSQL, recuperación y errores. Documentar publicación manual y recuperación. | La guía identifica la API HTTPS requerida, origen de Pages y pasos de verificación. Ningún push de desarrollo publica el juego. | `test: rehearse release locally` |
| 13.3 | **Cerrar la versión.** Actualizar versión, README, notas, progreso y guía de entrega. Dejar preparada la publicación de la versión por Marcos. | Las verificaciones finales pasan. Marcos revisa los cambios y decide la integración final. | `chore: prepare version 1.0.0 release` |

## Publicación de v1.0.0 por Marcos

Al terminar el bloque 13, integrar su rama en develop y verificar el conjunto. Una vez terminada v1.0.0, fusionar develop en main conservando el historial. Identificar con la etiqueta v1.0.0 el commit de main de la entrega. Estos pasos de integración y publicación corresponden a Marcos y no crean nuevas fases.

1. Ejecutar Spring Boot en un alojamiento compatible con Java y HTTPS elegido por Marcos. Verificar la conexión privada del servidor con PostgreSQL en Supabase y configurar el origen permitido del cliente. El origen web incluye esquema y dominio, sin la subruta del repositorio.
2. Publicar en GitHub Pages solo la compilación estática del frontend de esa versión. Verificar la ruta base real, la URL de API y la ausencia de secretos. No publicar el servidor, credenciales ni documentos internos.
3. Abrir la URL pública en otro navegador. Probar carga de imágenes y sonido, una decisión, recarga, continuación, álbum y error de conexión. Registrar la URL y el resultado. Si solo existe la API en el ordenador del desarrollador, el cliente publicado no ofrece una partida conectada al público.

## Documentación durante el desarrollo

- **docs/events.md** · Por día y orden, narrar el evento, ID, personaje, requisitos, diálogo inicial, réplicas Sí/No, cambios en las cinco variables, efectos comunes, condiciones, evento que provoca y día, logro y objeto. Incluir variantes de monarca y acontecimientos sin decisión. Registrar el origen y separar ideas pendientes.
- **docs/characters.md** · Personajes con ID estable, nombre, categoría, intervención, variantes, ruta de imagen existente y cromo relacionado. Un cambio de nombre no exige cambiar su ID.
- **docs/architecture.md** · Responsabilidades de las tres capas, recorrido de una decisión, modelo relacional, contratos y decisiones justificadas. Mantener los tres documentos independientes del README.
- **docs/progress.md** · Propuesta de continuidad. Bloque, fase, rama, objetivo, cambios, pruebas realmente ejecutadas, resultado, pendientes y siguiente paso. No inventar el hash del propio commit. Usar el historial como evidencia.

## Referencias técnicas

[GitHub Pages y contenido estático](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [HTTPS en Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) · [Spring Boot y bases SQL](https://docs.spring.io/spring-boot/reference/data/sql.html) · [Conexión a PostgreSQL en Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres) · [Escenas en Phaser](https://docs.phaser.io/phaser/concepts/scenes).
