# Roll Siege — estado del juego

**Repositorio:** github.com/fibla35/roll-siege. Cada push a `main` compila el APK de pruebas y el AAB de Google Play (pestaña Releases). El artefacto "Roll Siege" es la versión jugable en el navegador. Usa imágenes algo más comprimidas para no pasar del límite de 64 MB; el APK lleva la calidad completa.

## v0.7.3 (10-12-2026), revisión completa
- **Escudos de la campaña:** el escudo burbuja nuevo, de 2×2 y que hace rebotar, había roto 9 niveles ya comprobados. Ahora, en las fortalezas de la campaña (normal, Difícil y Montaña), el escudo se comporta como cuando se comprobaron: una caja sólida de 1×1 que frena en seco al armadillo. Se activa con `legacyShield` en `levels.js` y `phys.js`. En la fortaleza que construye el jugador sigue la burbuja nueva que rebota. Se ganan los 183 niveles con escudo.
- **Defensa:** después de perder 2 veces la defensa de un nivel (`S.defLoss`), el siguiente intento es el nivel normal, para que nadie se quede atascado.
- **Logros:**
  - «Vence a los 12 jefes de tierra firme» (boss12).
  - Nuevo «Terror de los mares», con 1500 de premio, por las estrellas de los 18 jefes.
  - El logro de eventos cuenta también Verano Pirata.
- Las misiones diarias ya dicen «1 nivel» y no «1 niveles».
- Marca «nekgen» en la pantalla de carga durante 3 s. Nuevo icono sin nombre (RS183), generado con `tools/make_icon.py`.
- **Tests que pasan:**
  - `test_v07`: 25/25.
  - `test_actors`: 75/75.
  - Eventos: se ganan 30/30.
  - new7: 59/59, y ningún par queda por debajo.
  - `test_levels`: 0 niveles inestables.
  - UI `v05`: 94/94.
  - UI `v07`.
  - `crawl`: 182 botones pulsados, 0 errores.
  - Nuevo `tests/ui/progress.js`: 22 comprobaciones de la partida de principio a fin (clan, desbloqueo de mundos, cofres, Montaña y Difícil, vídeo de revivir, eventos, liga, mejoras, misiones, logros y ruleta).
  - Nuevo `tests/fix_par.js`: juega los niveles que fallan con la cola completa.
- versionCode 8.

## v0.7.2 (02-12-2026)
- **Los 6 clanes tienen sus propias hojas** de formas nuevas (`blk_new_<clan>`) y de goma y acero (`blk_<clan>3`), con los prompts RS169 a RS180. Se usa la segunda tanda que mandó Albert. La del Nilo ya trae el cuarto de círculo con la curva hacia fuera, así que no hizo falta el arreglo aparte RS182.
- Recortes en `tools/slice_w8.py`: parte cada fila por las columnas vacías y descarta los trozos de piezas de la fila de al lado (por ejemplo, las cabillas del timón pirata).
- **Péndulo de bola** (hoja `pendulum`, RS181): cuando se acerca un armadillo, la bola se balancea y lo devuelve hacia el cañón. Da 2 golpes y va sobre una superficie horizontal. Solo está en el constructor; la campaña no lo usa.

## v0.7.1 (02-12-2026)
- **Piezas nuevas en la campaña:** en los mundos 7 a 18, los niveles 3, 7, 11, 15 y 18 (`RS.isNew7`, `RS.addNew7` en `levels.js`) llevan:
  - almenas en lo alto de las torres;
  - imán, lanzarredes, pinchos, brea y muro en los huecos, que aparecen a medida que se avanza de mundo;
  - tejados de goma desde el mundo 11, cadenas entre torres desde el 12 y acero en lugar de hierro desde el 15.
  - El par de cada uno de esos niveles está en `RS.PAR7`, calculado con `tests/test_new7.js`. Con `CHECK=1`, ese mismo test comprueba que se ganan con la cola recortada: se ganan los 59.
  - El 11-7 se queda como estaba (`RS.NEW7_SKIP`) porque con piezas nuevas no se podía ganar.
  - El modo Difícil, el de Montaña, los eventos y la liga conservan sus fortalezas ya comprobadas.
- **Aviso de novedades** al entrar en el taller: una ventana con las piezas y los materiales nuevos; tocando cada uno se ve para qué sirve. Se guarda en `S.seenNew` y `S.seenMats`. A quien empieza de cero no se le muestra.
- **Cadenas y cuerdas en vertical** (con ⟳): cuelgan de un techo hasta el suelo o hasta otra pieza.
- **Lanzarredes** (hoja `traps`, fotogramas 6 a 8): atrapa al armadillo en el aire y lo deja caer a plomo, sin fuerza.
- Versión 0.7 (versionCode 7).

## v0.7 (28-11-2026), constructor
- **Escudo burbuja nuevo** (hoja `shield`, prompt RS164): esfera completa, sin el lado cortado. Al recibir un armadillo se rompe con animación y queda el generador apagado.
- **Trampas nuevas** (hoja `traps2`, RS165). Todas van sobre una superficie horizontal:
  - Imán: tira hacia abajo del armadillo.
  - Pinchos: salen y lo frenan en seco.
  - Charco de brea: lo deja pegado y sin rebote.
  - Muro emergente: sube un muro de piedra cuando se acerca un armadillo.
- **Refuerzos nuevos** (hoja `refs2`, RS166):
  - Cadena y cuerda: se tienden entre dos paredes con un hueco de 1 a 6 y las atan con un RopeJoint. La cuerda se rompe antes.
  - Viga en T y pilar de hierro: se ponen tumbados o de pie con ⟳.
  - Blindaje de acero: el primer golpe solo lo abolla.
  - Abrazadera: suelda dos bloques juntos.
  - Cuña: calza una pared por fuera, en el suelo.
- **8 formas nuevas** (hoja `blk_new`, RS167): almena, arco grande, rampa, escalón (se pueden apoyar piezas en el peldaño bajo), cuarto de círculo, rueda grande, trapecio y columna.
  - Hay dibujo propio en madera y piedra; el resto de materiales usa el de piedra teñido.
- **Materiales nuevos** (hoja `blk_bandido3`, RS168): goma, en la que rebotan los armadillos (mundo 3), y acero, más duro que el hierro (mundo 8).
- **Ruedas aplastantes:** si una rueda cae o sale rodando, hace mucho más daño a los mapaches que pilla. La rueda grande hace aún más.
- Recortes en `tools/slice_w7.py`. Tests en `tests/test_v07.js` (25 comprobaciones) y `tests/ui/v07.js`.
- Trampas (v0.6.8): el muelle se puede colgar de una pared con la base pegada a ella; el ventilador, la torreta y el escudo solo van sobre superficies horizontales.

## v0.6 (27-11-2026)
- **Inglés completo.** El idioma se detecta solo según el móvil y se puede cambiar en Ajustes › Idioma / Language.
  - `www/js/i18n.js` traduce en tiempo real los textos de la interfaz, los atributos y todo lo que se dibuja en la partida.
  - Se genera con `tools/build_i18n.py` a partir de `tools/en_dict.py`, que tiene unas 760 frases y trozos. Si se añade un texto nuevo, hay que meterlo en `en_dict.py` y volver a generar.
  - En inglés, los rótulos de victoria y derrota se dibujan con la fuente del juego («VICTORY!» y «DEFEAT»).
- **Optimización:**
  - Carga bajo demanda de hojas de sprites (`RS.need`, `RS.levelSheets`): la memoria al arrancar baja de 392 MB a 96 MB.
  - Hojas sobredimensionadas reducidas con `tools/shrink.py`.
  - Las hojas `ui_btn`, `ui_pan`, `ui_txt` y `logo` no se usan.
- **Calidad gráfica Alta / Media / Baja y Modo Eco** (`RS.gfx`).
  - La calidad ajusta la resolución (2×, 1,5× o 1×), las partículas, la densidad del clima, las nubes y los brillos.
  - Eco limita a 30 fps y a resolución 1×.
  - La calidad se elige sola según la memoria y los núcleos del móvil.
- **Vídeos con premio** (`www/js/ads.js`, plugin `@capacitor-community/admob` 8.5.0):
  - Al perder: +1 armadillo y se sigue jugando, una vez por intento.
  - Al ganar: monedas dobles.
  - Incluye el formulario de consentimiento de la UE.
  - Ahora usa los IDs de prueba de Google; en el navegador se simula un vídeo de 3 s.
  - Antes de publicar hay que poner el ID de la app en `AndroidManifest.xml` y el bloque de anuncio en `ads.js`, con `TESTING = false`.
- **Copia de seguridad** en Ajustes: un código `RS1:` que se copia y se pega en otro móvil para recuperar la partida.
- **Evento Verano Pirata** (1 de julio a 31 de agosto):
  - Fondo del Arrecife, mapaches marineros y jefe Capitán Surfero.
  - Premios en cofres, porque no tiene skins propias.
- **Sonidos sintetizados:** el golpe grave del mortero, una fanfarria para las jugadas maestras y un destello para el armadillo de regalo.
- **Google Play:** ficha en español y en inglés (`store/listing-en.md`), política de privacidad con AdMob y respuestas de seguridad de datos en `store/ficha-google-play.md`.
- **Tests:**
  - `tests/ui/v05.js` hace 94 comprobaciones. Para la versión en inglés se lanza con `LANGT=en-US`; ahí fallan 3 comprobaciones que buscan textos en español.
  - Los 30 niveles de evento se pueden ganar.

## v0.5 (27-11-2026)
- **Modo normal exigente:** cola = par + 1 (par + 2 en los mundos 1-2, y uno más en jefes). Estrellas por armadillos gastados; el resultado muestra el par.
- **Modo Difícil 💀:** mapaches +60 % de vida, jefes +40 %, hasta 3 acciones por turno, monedas dobles y cofre legendario.
- **Modo Montaña ⛰:** 180 niveles con muralla, acantilado o los dos; mortero que apunta hasta unos 83° con bala más ligera; la cámara se aleja en el vuelo.
- **Jugadas maestras:** doble y triple K.O. y derrumbe; como mucho, un armadillo extra por nivel.
- **Zoom al impactar** (se puede quitar en Ajustes).
- **Mares Bandidos** (mundos 13-18), eventos de Halloween y Navidad, 6 clanes, 36 skins y ruleta nueva.
- Los 360 niveles normales, los 180 de Montaña y los de evento se pueden ganar sin habilidades. En difícil se ganan 346 de 360; en los otros 14 se deja la cola completa.

## v0.3–v0.4
- 12 mundos, 18 mapaches, 12 jefes, jaulas, contraataques, 24 armadillos, tienda, misiones, logros, combos, clima, tutorial, potenciadores y Capacitor 8.

## Pendiente (Albert)
- Crear la cuenta de AdMob y cambiar los IDs de prueba por los reales.
- Añadir en GitHub los secretos de firma (`UPLOAD_KEYSTORE_B64` y `UPLOAD_KEYSTORE_PASSWORD`).
- Activar GitHub Pages y poner el email de contacto en la política de privacidad.
- Prueba cerrada en Google Play: 12 testers durante 14 días.

## Ideas para más adelante
- Guardado en la nube con Google Play Juegos (requiere configurar la consola).
- Compras dentro de la app: packs de monedas, skins y quitar anuncios.
- Liga online.
- Meter el péndulo en algunos niveles de la campaña (habría que volver a calcular el par de esos niveles).

## v0.7.4 — primera fase de revisión (27-12-2026)
- Margen normal garantizado sin cambiar geometrías; 21 colas ampliadas.
- Bonus de jefe/cofre solo primera victoria. Repeticiones conservan premio normal.
- Misiones de gemas condicionadas a campaña accesible; ruleta guardada antes de animación, cartas de personajes abiertos.
- Preparación valida coste total; cargas/resultados anteriores invalidados; anuncios no reviven otra partida.
- Liga identificada como local; opciones de prueba solo con ?debug=1.
- Pruebas: 360 niveles estables, 75/75 actores, 25/25 piezas, test_v074 OK. Comparación de modos intactos.
- APK no generado en este entorno; plan y próximos pasos en PLAN-MAESTRO-ROLL-SIEGE.md.
