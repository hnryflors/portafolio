# Portafolio de Henry Flores

Mi portafolio personal: una página web sencilla y rápida, hecha solo con HTML, CSS y JavaScript, sin librerías ni dependencias.

**Web:** https://hnryflors.github.io/portafolio/

## Qué incluye
- Proyectos con filtro por categoría (Web, Bots, Código abierto), entre ellos **Tickr**, mi bot de Discord para seguir la bolsa de valores, y **Oryn**, mi bot de moderación
- Disponible en 6 idiomas: español, inglés, alemán, italiano, francés y portugués
- Modo claro y oscuro, automático según el dispositivo o con un botón
- Una sección de **Comandos** con la lista de comandos de Tickr y de Oryn, en los 6 idiomas
- **Oryn**, la mascota de mi bot de moderación, que saluda desde la esquina (se puede ocultar) y celebra cuando haces un récord
- Un minijuego para atrapar bugs, con récord guardado en el navegador
- Un contador dentro de Tickr y otro dentro de Oryn que muestran hace cuánto se crearon
- Animaciones suaves que se desactivan para quien prefiere menos movimiento

## Archivos
| Archivo | Qué hace |
|---|---|
| `index.html` | Estructura de la página |
| `style.css` | Estilos, colores y modo oscuro |
| `content.js` | Todos los textos, proyectos, comandos y habilidades, en cada idioma |
| `i18n.js` | Cambio de idioma, filtro, lista de proyectos y lista de comandos |
| `script.js` | Tema, barra de progreso y animaciones |
| `game.js` | El minijuego (y Oryn celebrando el récord) |
| `mascota.js` | Oryn saludando en la esquina |
| `counters.js` | Los contadores de Tickr y Oryn (las fechas están en `content.js`, en el campo `since` de cada proyecto) |
| `status.js` | La sección «Estado»: pide el estado de Oryn y Tickr a la API y dibuja una tarjeta por bot |

## Estado en línea (Oryn y Tickr)
La sección «Estado» lee `GET /v1/status` de un Worker de Cloudflare (la dirección está al principio de `status.js`, en `API_URL`).
Solo lee y muestra tres cosas por bot: estado, desde cuándo y cuándo llegó su última señal. Se consulta una vez cuando la sección
se acerca a la pantalla y después cada minuto, solo mientras se ve y la pestaña está abierta; tras 15 minutos seguidos se pausa
(el botón «Actualizar» sigue). Si la API no responde, las dos tarjetas dicen «Sin datos», nunca «Fuera de línea».
Abierta como archivo (`file://`) el navegador bloquea la consulta y verás «Sin datos»: es lo esperado.

## Agregar un proyecto
Abre `content.js` y añade un objeto a la lista `PROJECTS`, copiando uno que ya exista. Los textos se escriben una vez por idioma.

## Agregar comandos
En `content.js`, dentro de `COMMANDS`, añade un objeto a la lista `items` del bot, copiando uno que ya exista. `cmd` y `args` se escriben una vez; `desc` va en cada idioma.

## Botón de invitar de Oryn
En `content.js`, pega el enlace de invitación entre las comillas de `ORYN_INVITE`. Mientras esté vacío, el botón no se muestra.

## Verla en tu computador
Abre `index.html` en el navegador. No necesita instalar nada.

## Stack
HTML · CSS · JavaScript

## Autor
Hecho por [hnryflors](https://github.com/hnryflors).
