# Roll Siege · Plan maestro de mejora
Base: v0.7.3. Primer checkpoint: v0.7.4.
Objetivo: un juego móvil con identidad propia, rápido de aprender, destrucción satisfactoria, variedad y construcción con propósito. No cambiar motor ni reconstruir gráficos que ya funcionan. Mantener compatibilidad con partidas y recursos existentes.

## Estado y orden de trabajo

### 01 — Estabilidad, recompensas y progresión (v0.7.4, primera entrega)
- [x] Garantizar el margen de munición de la campaña normal (21 colas ajustadas, 25 armadillos de reserva añadidos). Mantener intactos los tiros originales.
- [x] Eliminar el bonus extraordinario de monedas y el cofre de jefe normal repetibles. Las repeticiones todavía dan su premio base y mejoras de estrellas.
- [x] Mostrar recompensa real de defensa y calcular el doble de monedas sobre la recompensa de la partida, no sobre cambios ajenos.
- [x] Guardar la entrega del premio diario junto con el día antes de animar la ruleta; evitar segunda entrega.
- [x] No generar misiones nuevas de gemas sin una fase normal accesible con ellas. Adaptar la misión previa sin progreso, conservando su recompensa; mantener misiones ya avanzadas o cobradas.
- [x] Entregar cartas de ruleta de personajes desbloqueados.
- [x] Validar coste total de potenciadores antes de consumirlos.
- [x] Ignorar cargas de nivel obsoletas, cancelar el resultado de una sesión destruida y evitar revivir otra partida por anuncio retrasado.
- [x] Identificar la liga como local, sin prometer falsamente publicación online.
- [x] Ocultar y desactivar el desbloqueo de pruebas fuera de la URL de depuración (?debug=1); los tests que usan desbloqueo abren esa URL.
- [x] Actualizar versión y textos ES/EN.
- [ ] Prueba interactiva en Android (APK aún sin recompilar en este entorno).
- [ ] Validación defensiva del guardado y restauración en dispositivo: almacenamiento lleno, cierre forzado, actualización y cambio de idioma.
- [ ] Revisar ciclo de vida, botón atrás, pausa del sistema y cierre de todos los modales.

### 02 — Nivel y dificultad (siguiente)
- [ ] Introducir gemas y tesoros realmente jugables en primeros mundos; hoy 300/360 niveles normales no contienen gemas.
- [ ] Diseñar variedad de objetivos: rescate, demolición, tesoro, sabotaje y tiro preciso.
- [ ] Revisar ritmo: primeras cinco fases breves y enseñan una mecánica cada vez; primer minijefe temprano.
- [ ] Volver a calcular par en toda geometría modificada y ejecutar solver + test de estabilidad.
- [ ] Pistas opcionales después de 2 derrotas; sin obligar a ver anuncios.
- [ ] Asegurar misiones de colección y objetivos que se puedan completar con personajes realmente disponibles en la cola.

### 03 — Primeros minutos e interfaz
- [ ] Iniciar tutorial jugable antes de procesos secundarios; clan y nombre cuando sea relevante.
- [ ] Portada con «Continuar» y último nivel pendiente.
- [ ] Reorganizar inicio, accesos a colección, retos y construcción.
- [ ] Ajustar textos, dianas táctiles, safe areas, resolución y legibilidad.
- [ ] Resultado más claro: par, estrellas, recompensas y botón siguiente dominante.
- [ ] Revisar tienda, preparación y colecciones; navegación Android.

### 04 — Impacto y calidad visual/audio
- [ ] Animaciones de armado, bola y habilidades.
- [ ] Reacciones de mapaches y jefes.
- [ ] Polvo, grietas, partículas y piezas destructibles por material, sombras de contacto y cámara de impacto opcional.
- [ ] Contraste entre fondos, enemigos y estructuras; iconos propios sin emojis en elementos principales.
- [ ] Mejorar mezcla de sonido, vibración y respuesta al disparo.

### 05 — Constructor y defensa
- [ ] Modo sencillo/avanzado; plantillas iniciales y ayuda de piezas.
- [ ] Varias fortalezas, duplicado, borrador y guardado seguro.
- [ ] Señalar zonas débiles en prueba de gravedad y en asedio.
- [ ] Defensa voluntaria, premios equilibrados y progreso de construcción.
- [ ] Compartir fortalezas mediante códigos validados; sin presentar simulación como multijugador.

### 06 — Retención y variedad
- [ ] Desafío diario determinista con récord personal.
- [ ] Demolición infinita y Tiro imposible.
- [ ] Cazajefes, desafíos de construcción y eventos ampliados.
- [ ] Colección de armadillos, skins, materiales y jefes con progreso claro.
- [ ] Economía de largo plazo y recompensas con elección; evitar frustración y compras obligatorias.
- [ ] Liga online solo con servidor, autenticación, sincronización y validación reales.

### 07 — Rendimiento y lanzamiento
- [ ] Caché limitada de atlas de imágenes, carga y liberación por mundo; medir RAM tras sesiones largas.
- [ ] Perfilado de Canvas/Planck, batería, pausas, temperatura y FPS en gama baja/media/alta.
- [ ] QA de todos los modos, idiomas y resoluciones; revisión de accesibilidad y errores.
- [ ] Actualizar capturas, ficha y política; configurar anuncios reales con consentimiento y firma.
- [ ] Pruebas cerradas, métricas de diversión/abandono y ajustes antes de 1.0.

## Criterio de aceptación de cada fase
Código sintácticamente correcto, pruebas nuevas reproducibles, pruebas anteriores sin regresiones, compatibilidad del guardado y comprobación humana en Android antes de declarar la fase finalizada.
No se añaden nuevos mundos hasta pulir los ya existentes.

## Comprobaciones de v0.7.4
- node tests/test_v074.js: margen en 360 niveles, economía, misión migrada, premio diario persistido.
- node tests/test_levels.js: 0 niveles inestables, 8.319 piezas y 83 gemas.
- node tests/test_actors.js: 75/75.
- node tests/test_v07.js: 25/25.
- Comparación con v0.7.3: geometría y resto de datos de 360 niveles normales idénticos, 360 difíciles, 180 de montaña y 30 eventos idénticos byte a byte en JSON. Solo se amplió la cola de 21 normales.
- Pendiente: tests de interfaz en navegador, sesión táctil y APK compilado. No se ha tocado el APK original.
