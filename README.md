# Portafolio de Henry Flores

Mi portafolio personal: una página web sencilla y rápida, hecha solo con HTML, CSS y JavaScript, sin librerías ni dependencias.

**Web:** https://hnryflors.github.io/portafolio/

## Qué incluye
- Proyectos con filtro por categoría (Web, Bots, Código abierto), entre ellos **Tickr**, mi bot de Discord para seguir la bolsa de valores, y **Oryn**, mi bot de moderación
- Disponible en 6 idiomas: español, inglés, alemán, italiano, francés y portugués
- Modo claro y oscuro, automático según el dispositivo o con un botón
- Un minijuego para atrapar bugs, con récord guardado en el navegador
- Un contador dentro de Tickr y otro dentro de Oryn que muestran hace cuánto se crearon
- Animaciones suaves que se desactivan para quien prefiere menos movimiento

## Archivos
| Archivo | Qué hace |
|---|---|
| `index.html` | Estructura de la página |
| `style.css` | Estilos, colores y modo oscuro |
| `content.js` | Todos los textos, proyectos y habilidades, en cada idioma |
| `i18n.js` | Cambio de idioma, filtro y lista de proyectos |
| `script.js` | Tema, barra de progreso y animaciones |
| `game.js` | El minijuego |
| `counters.js` | Los contadores de Tickr y Oryn (las fechas están en `content.js`, en el campo `since` de cada proyecto) |

## Agregar un proyecto
Abre `content.js` y añade un objeto a la lista `PROJECTS`, copiando uno que ya exista. Los textos se escriben una vez por idioma.

## Verla en tu computador
Abre `index.html` en el navegador. No necesita instalar nada.

## Stack
HTML · CSS · JavaScript

## Autor
Hecho por [hnryflors](https://github.com/hnryflors).
