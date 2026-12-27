# Roll Siege v0.7.3 — guía para revisar el código

## Qué es
Juego para móvil (Android, luego iOS). Un cañón de pólvora dispara armadillos contra fortalezas de mapaches bandidos. También puedes construir tu propia fortaleza y defenderla.

- **Motor:** HTML5 canvas con física planck.js (Box2D), sin frameworks.
- **Empaquetado:** Capacitor 8, Android.
- **Idiomas:** español e inglés.

## Estructura
| Ruta | Qué hay |
|---|---|
| `www/index.html` | Página única: pantallas y menús (HTML), carga los scripts |
| `www/js/data.js` | Datos: formas/piezas (`RS.SHAPES`), materiales (`RS.MATS`), mapaches, jefes, armadillos, skins, clanes, tablas de par (`RS.PAR`, `RS.PAR_HARD`, `RS.PAR_MOUNT`, `RS.PAR7`) |
| `www/js/levels.js` | Generador de niveles. Es determinista por semilla y crea 18 mundos × 20 niveles, más Difícil, Montaña, eventos y piezas nuevas (`RS.addNew7`) |
| `www/js/phys.js` | Simulación física: piezas, gemas, mapaches, trampas, soldaduras, cadenas, daño, `legacyShield` |
| `www/js/game.js` | Bucle de partida, dibujado, cámara, apuntar y disparar, clima, efectos |
| `www/js/builder.js` | Constructor de fortalezas: colocar, rotar, encajar trampas y cadenas |
| `www/js/main.js` | Flujo de pantallas, guardado (`S`, en localStorage), progreso, defensa, liga, tienda |
| `www/js/extras.js` | Misiones, logros, ruleta, cofres, cartas, mejoras, eventos |
| `www/js/ads.js` | Vídeos con premio de AdMob. Ahora con IDs de prueba (`TESTING = true`) |
| `www/js/i18n.js` | Traducción al inglés. Se genera con `tools/build_i18n.py` a partir de `tools/en_dict.py` |
| `www/js/audio.js` | Música y sonidos |
| `www/css/style.css` | Estilos |
| `www/img`, `www/audio`, `www/fonts` | Recursos (solo en el zip completo) |
| `tests/*.js` | Tests de física y de que los niveles se puedan ganar (Node): `test_win`, `test_list`, `test_levels`, `test_traps`, `test_actors`, `test_events`, `test_new7`, `test_v07`, `fix_par` |
| `tests/ui/*.js` | Tests de interfaz con Puppeteer contra `http://localhost:8123` (`v05`, `v07`, `crawl`, `progress`…) |
| `tools/` | Scripts en Python: recorte de hojas de sprites, i18n, icono |
| `android/` | Proyecto Android de Capacitor |
| `store/` | Ficha de Google Play, política de privacidad, icono |
| `roll-siege-estado.md` | Historial de versiones y pendientes |

## Cómo probarlo
1. Servir `www/` con cualquier servidor estático, por ejemplo `cd www && python3 -m http.server 8123`, y abrir `http://localhost:8123` en el navegador.
2. Tests de física:
   - `npm i planck` no hace falta, porque `www/js/planck.min.js` ya viene incluido.
   - `node tests/test_levels.js` comprueba la estabilidad: ninguna fortaleza se cae sola.
   - `node tests/test_list.js normal 9-12 14-6` comprueba que esos niveles se puedan ganar.
3. Tests de interfaz: `npm i puppeteer`, levantar el servidor y lanzar `node tests/ui/crawl.js`.

## Reglas clave
- **Par de cada nivel:** cuántos armadillos hacen falta. La cola de disparos es par + 1 (+2 en los mundos 1-2 y uno más en los jefes). Las tablas de par se calcularon con el solucionador de `tests/test_win.js`: si cambia la física de una pieza que sale en la campaña, hay que volver a comprobar los niveles.
- **Escudo burbuja:** en la campaña es una caja sólida de 1×1 que frena en seco (`legacyShield`). En la fortaleza del jugador es la burbuja de 2×2 que hace rebotar.
- **Textos nuevos:** hay que añadirlos a `tools/en_dict.py` y regenerar con `python3 tools/build_i18n.py`.

## Últimos resultados de los tests (10-12-2026)
- Se ganan todos los niveles con escudo: 183.
- Eventos: 30/30.
- Piezas nuevas (new7): 59/59.
- `test_actors`: 75/75.
- `test_v07`: 25/25.
- UI `v05`: 94/94.
- `crawl`: 182 botones sin errores.
- `progress`: 22/22.

## Qué revisar
Fallos de lógica, cosas que no se usan o no sirven, rendimiento en móviles modestos, equilibrio (economía de monedas, dificultad) y la experiencia de usuario de los menús.
