# Astaria · Ideas de Marcos y decisiones pendientes

Las seis notas sirven de fuente de diseño. Las fases de la hoja de ruta indican dónde estudiar o aplicar cada cambio. Las ideas futuras y las que aún no tienen desenlace se conservan aquí para evitar tratarlas como requisitos cerrados.

## Cómo interpretar las fuentes

| Clave | Archivo original |
|---|---|
| C | CAMBIOS QUE REALIZAR.txt |
| E | IDEAS PARA EVENTOS.txt |
| L | IDEAS PARA LOGROS.txt |
| O | IDEAS PARA OBJETOS.txt |
| P | IDEAS PARA PERSONAJES.txt |
| F | MUY A FUTURO.txt |

## Cambios de presentación y colecciones

| Fuente | Propuesta | Tratamiento |
|---|---|---|
| C | Cambiar la sala del trono | 02.3 usa las imágenes actuales. Cambio de fondo aplazado. En 07.3 se pueden colocar objetos sin redibujar el salón. |
| C | Documentos independientes de eventos, personajes y arquitectura | 01.1, 05.1 y cada fase que cambie reglas o historia. El formato se especifica al final de roadmap.md. |
| C | Hacer más grande el álbum y adaptarlo a móvil | 06.4. Evaluar legibilidad con una página en vertical y dos cuando quepan. |
| C | Minero sin oro para el cromo y otra variante con esmeralda | Conservar miner.webp de momento. Las nuevas variantes quedan pendientes hasta disponer de las imágenes. |
| C, E | Alta Abadesa y Matador de Molinos | 07.5. Cambiar etiquetas, revisar diálogos y conservar rutas antiguas si son las disponibles. |
| C | Quitar el indicador «x/x nuevos» durante el guardado de cromos | 06.5. Comprobar que la animación no oculta ni cambia el resultado persistido. |
| C | Nombrar plantas vivientes y agrupar al guardián del bosque con ellas | 07.5. Nombres por decidir. Evitar romper referencias del álbum al cambiar categorías o rutas. |
| C | Mostrar objetos ganados en el salón | 07.3. Decidir qué ocurre con objetos de otras partidas antes de fijar la visibilidad. |
| L, C | Separar logros globales, de álbum y por capítulo | 07.2. Global por capítulo completado, álbum completo y por secciones, colección general de objetos y por capítulo. Reducir los 20 del capítulo I a 10 elegidos con Marcos. No imponer diez en capítulos nuevos. |
| L | Reino dorado | Más de 1000 monedas. Precisar si se comprueba saldo o acumulado histórico y si el objetivo es alcanzable. |
| L | «Yo a Londres y tú a Nueva York» | Falta condición. Conservar como propuesta sin otorgarlo por un evento arbitrario. |
| L, C, F | Cinco logros por títulos de final | Dependen de una idea marcada «muy a futuro». Pendientes junto al sistema de títulos. |

## Historia por capítulos

### I · Primeros pasos del reinado

El registro anterior usa «Los primeros días de reinado». El título de las notas es una propuesta de denominación. En el bloque 05 conservar el comportamiento original y en 07 aplicar las modificaciones acordadas.

- **E · Tres objetos.** Al mover himno y retratos al III, plantear un regalo del guardián del bosque, otro por resolver la situación del gólem sin violencia y un tercer objeto por definir. Falta concretar los regalos y comprobar que disponen de imagen.
- **E · Encargos del día 4 y entregas del día 6.** El evento 23 conduce a 23.1, que entrega el retrato según el monarca. El 24 conduce a 24.1, que entrega el himno. La nota pide mover 24.1 y 24.2 al día 15. No aparece 24.2 en el registro consultado. Es posible que se refiera a 23.1, pero debe aclararse antes de cambiar IDs. Comprobar [día 4](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/src/data/chapters/chapter1/events/day04.ts) y [día 6](https://github.com/marcosnunezcuriel/rule-the-realm-old/blob/7cdb0860af833f680264ea4687ab91e93214b550/src/data/chapters/chapter1/events/day06.ts).
- **E · Banquero.** El 41 del día 7 ofrece cien monedas. Conservar la decisión para el reclamo del capítulo III. Falta precisar la cantidad que se devuelve. No confundirla con las cien monedas de la alianza militar.

### II · Fe y peste

- **E · Día 8, El precio de la ayuda.** La Alta Abadesa ofrece fondos contra la enfermedad a cambio de dirigir el reparto. Sí implica +35 oro, +10 fe y −25 prestigio. No implica +5 prestigio y −15 fe. Sin otros cambios definidos.
- **E · Catedral.** Construcción obligatoria y anuncio de finalización como último evento del día 14. Definir qué decide realmente el jugador sin crear una ruta en la que no pueda continuar.
- **E · Sultán.** Ofrece comprar algo por un precio justo. Objeto, cantidad y condiciones por decidir.
- **O · Cartógrafo.** Primer evento de encargo y segundo de entrega. Ocultar el acceso al mapa del menú en la primera partida hasta obtener el objeto. Decidir qué sucede en futuras partidas y si se puede recuperar una oferta rechazada.

### III · Rebelión del Duque de Bosqueencantado

- **E · Día 15.** Revisar la entrega del himno y los retratos citada arriba. Conservar el vínculo con los encargos originales.
- **E, C · Rebelión.** Reclamación del banquero según evento 41, logro «Juego de tronos», derrota especial «El duque te ha destronado» y escena de banquete en el desenlace correspondiente. Precisar los requisitos de victoria, derrota y logro.
- **E · Alianza.** Si se acepta ayuda del reino vecino, registrar una obligación de 100 monedas para el primer día del capítulo IV. Probar ambos caminos y el saldo insuficiente, sin inventar una penalización adicional.

### IV · El reino del mar

- **E · Crisis.** Tsunami de origen mágico en la ciudad portuaria. En el claro del bosque encantado, junto al árbol mágico, las plantas vivientes ayudan contra los seres del mar.
- **E · Mascotas, capítulo tentativo.** La reina propone regalar mascotas a los niños, el domador ofrece sus animales, la princesa pierde el dragón, el príncipe enseña trucos al fénix y el cetrero se queja de los daños por fuego. Concretar los artículos ofrecidos, la variante si gobierna la reina y la condición del logro «Criaturitas fantásticas».

### V · Se acerca el invierno

- **E · Nevada.** Encuentros con el yeti y un visitante de regiones polares. La magia acaba con el invierno. Quedan por escribir decisiones, consecuencias y causa del desenlace.
- **E · Mapa nevado.** Pendiente de una imagen existente adecuada o de que Marcos autorice otro recurso. No bloquear la historia por la variante visual.

## Ideas sin ubicación definitiva

- **E · Camaleón erudito.** El alquimista investigaba cómo volverse invisible y terminó convertido en camaleón. Pide ayuda para recuperar su forma humana. Falta decidir la solución y comprobar si hay una imagen humana adecuada.
- **E · Dragón.** Valorar con Marcos si el evento de dragón es independiente de la mascota de la princesa.
- **E · Matador de Molinos.** Pregunta si está loco por haber visto gigantes. La respuesta afirmativa provoca inmediatamente la aparición de un gigante que agradece haberlo encubierto. Falta definir la negativa. Probar que la reanudación no pierde el evento inmediato.
- **P · Atletas olímpicos de la antigua Grecia.** Idea de personajes pendiente de encaje narrativo.

## Trabajo futuro según las notas

**F** · Traducción al inglés, envejecimiento del rey cada dos capítulos, uso de main-background si encaja, título basado en la variable más alta y misiones de supervivencia de un solo día con valores iniciales críticos. Si se retoman los títulos, acordar cómo comparar el oro inicial de 250 con las otras variables que parten de 100, y cómo resolver empates. No se asignan a v1.0.0 sin una decisión de Marcos.
