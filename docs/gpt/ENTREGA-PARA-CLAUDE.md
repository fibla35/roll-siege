# Roll Siege · entrega completa v0.7.5 beta
Fecha: 27 de diciembre de 2026.

## Punto de partida
- Repositorio original del usuario: fibla35/roll-siege, commit 08f0dc154b7fe778870af7aed2796d9b6a0fff59 (v0.7.3).
- Se han superpuesto las correcciones v0.7.4 y los checkpoints internos 01 y 02, más las correcciones de esta revisión.
- Proyecto completo y autónomo: `www/` (Canvas/Planck.js, arte y audio originales), `android/` (Capacitor), `tests/`, herramientas, documentación y material de tienda. No requiere aplicar parches.
- No se ha publicado ni hecho push al repositorio.

## Qué se ha mejorado
1. Campaña independiente del taller, acceso rápido **Continuar campaña**, guardado y migración de partidas antiguas.
2. Dificultad normal calibrada: 18 niveles reforzados selectivamente, sin alterar el tutorial y conservando los disparos ganadores verificados. Los ajustes distribuidos por nivel mantienen el desafío sin inflar indiscriminadamente todas las fortalezas.
3. Resistencia independiente: construcción inicial con presupuesto, prueba de gravedad, daño persistente, pérdida de gemas, elección de una de tres recompensas tras resistir cada oleada (piezas/recursos), desbloqueos, récord y recompensa por nuevo récord, élites cada cinco y jefes cada diez oleadas, proyectiles pesados y ataques desde ambos flancos a partir de la 11.
4. Guardado robustecido: migración/validación del estado, conservación de eventos, copia local del último estado válido y recuperación si el principal está dañado; separación de campaña/taller/resistencia.
5. Bumerán corregido para alcanzar objetivos situados detrás del punto de retorno. Fantasma verificado para atravesar una barrera y atacar al guardia sin destruir la barrera. Ambas habilidades son situacionales, no necesariamente superiores en daño frontal.
6. Versionado de app: 0.7.5, versionCode 10.

## Pruebas ejecutadas
- `npm test`: 360 colas normales deterministas; 18 testigos ganadores de niveles reforzados; 150 transiciones de Resistencia; 10 victorias consecutivas reales simuladas con física; estrés determinista de oleadas 11/20/50 (no supone victorias); migración y corrupción de guardado; habilidades tácticas; estabilidad inicial de 930 niveles (360 normales, 360 difíciles, 180 montaña, 30 eventos), cero problemas.
- `node tests/test_actors.js`: 75 comprobaciones correctas; dos habilidades situacionales muestran menor daño en la prueba frontal genérica, pero superan sus pruebas tácticas específicas.
- `node tests/test_traps.js`: 25 correctas; `node tests/test_v07.js`: correcto.
- `tests/test_resistance_ui.js`: Chromium (960×540 y 800×360 con entrada táctil), utilizando arte original; nueva partida, prueba de gravedad, defensa, resultado, recompensa, aislamiento del taller, recarga y continuar campaña. Sin errores JS en ese recorrido. Es una prueba automatizada (acelera la física), no una sesión humana.
- Registros en `docs/qa/`.

## Cómo continuar
- Descomprimir, abrir la carpeta raíz. Revisar los cambios reales en `www/js/` y las pruebas antes de aplicar cambios sobre la rama de trabajo de Claude.
- `npm ci` y `npm test`.
- Probar web sirviendo `www/` con servidor HTTP local.
- Para reproducir las pruebas de navegador: instalar Playwright en un entorno de pruebas, disponer de Chromium, ejecutar `CHROMIUM=/ruta/chromium node tests/test_resistance_ui.js` (opcional UI_WIDTH, UI_HEIGHT y QA_SCREENSHOTS).
- Android: JDK 21, SDK Android 36 y herramientas de compilación compatibles; `npx cap sync android`, luego `cd android && ./gradlew assembleDebug` (Windows: `gradlew.bat assembleDebug`). Gradle regenerará las carpetas temporales. El APK beta se entrega por separado.
- La firma de depuración usa el keystore ya existente del proyecto, no una clave privada de publicación. Para Play Store usar la configuración de firma de publicación del propietario.

## Qué queda por validar
- Instalación y comportamiento en teléfono Android real: multitoque, audio, rendimiento, interrupciones, compatibilidad de actualización y persistencia real.
- Partidas humanas completas, curva de dificultad, diversión y resistencia a largo plazo. La estabilidad de 930 niveles no equivale a demostrar que cada uno se puede ganar o que toda la campaña está equilibrada.
- Monetización/anuncios y publicación no se han certificado. No se afirma que se hayan recuperado mejoras que nunca llegaron a los checkpoints disponibles.
- Esta es una beta de integración y prueba, no una versión de publicación validada.
