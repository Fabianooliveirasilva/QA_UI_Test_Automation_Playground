# Informe del proyecto — de la planificación a la entrega

[English](../project-report.md) · [Português](../pt-BR/project-report.md) · **Español**

Este informe recoge, en orden, todo lo que se hizo en este proyecto y el motivo de cada decisión. Las cifras medidas proceden de las ejecuciones descritas en el [informe de ejecución](execution-report.md).

## 1. Resumen

| Elemento | Resultado |
|---|---|
| Objetivo | http://uitestingplayground.com/ — 29 desafíos de automatización |
| Casos de prueba automatizados | 87 (Playwright + TypeScript) |
| Navegadores | Chromium (principal), Firefox y WebKit (regresión) |
| Defectos confirmados | 5 ([informes de defectos](bug-reports.md)) |
| Estabilidad en Chromium | 3 ejecuciones completas con resultados idénticos: 81 aprobadas, 6 fallidas (todas defectos conocidos) |
| Integración continua | GitHub Actions; la primera ejecución, en el commit `ac8cb89`, pasó |
| Idiomas | Documentación en inglés, portugués y español |
| Defectos comunicados a los mantenedores | 4 issues en el repositorio del sitio |
| Informe en vivo | [Informe HTML de la última ejecución de la CI](https://fabianooliveirasilva.github.io/QA_UI_Test_Automation_Playground/) |

## 2. Cómo se organizó el trabajo

El trabajo se dividió por modelo de IA, como exigía el encargo del proyecto:

| Fase | Modelo | Alcance |
|---|---|---|
| 1. Investigación y arquitectura | Claude Opus | Entorno, reconocimiento del sitio, estrategia, arquitectura — sin código |
| 2. Implementación y ejecución | Claude Sonnet | Configuración del proyecto, pruebas, ejecuciones, investigación, informes |
| 3. Revisión | Claude Opus | Análisis de carencias, robustez, CI |
| 4. Traducción y este informe | Claude Opus | Documentación en tres idiomas |
| 5. Publicación | Claude Opus | Informe en vivo, defectos comunicados a los mantenedores |

**Por qué:** la planificación y la revisión se benefician del modelo con mejor razonamiento; la implementación sigue un plan aprobado y puede usar un modelo más barato. La fase 1 terminó en un punto de control: la implementación solo empezó cuando se aprobó el plan y se cambió de modelo.

## 3. Fase 1 — Investigación y arquitectura

### 3.1 Entorno

Comprobado: Ubuntu 22.04, Node.js 26, npm 11, Git 2.56, carpeta del proyecto vacía, navegadores de Playwright en caché, ningún servidor MCP de navegador, ningún agente personalizado.

### 3.2 Reconocimiento del sitio

Se descargaron y leyeron el HTML y el JavaScript integrado de cada página.

**Por qué:** no había ningún MCP de navegador instalado. Leer el código fuente es más barato que instalar uno, y más preciso: muestra la lógica de cada desafío (por ejemplo, la página *Click* ignora los clics con `screenX = 0`). Así el comportamiento esperado se basó en hechos, no en suposiciones.

Hallazgos:
- El sitio tiene **29 desafíos**, no los 17 del encargo. (El primer recuento dio 28; se corrigió durante la implementación.)
- Cada página tiene una sección *Scenario* que describe el comportamiento esperado. Se convirtió en la fuente de los resultados esperados.
- Varios comportamientos que parecen defectos son trampas intencionales (ID dinámicos, superposiciones, campos que se borran solos). Había que distinguirlos de los defectos reales.
- Se anotaron posibles defectos a partir del código, para confirmarlos después en el navegador: HTML sin escapar en Sample App y un label que apunta a un `div`.

### 3.3 Decisiones de arquitectura

| Decisión | Motivo |
|---|---|
| Playwright Test + TypeScript | Exigido por el encargo; espera automática, trazas e informes integrados |
| Ningún agente personalizado | Los roles (arquitecto, ingeniero, analista, redactor) son secuenciales y comparten contexto; agentes separados repetirían trabajo |
| Sin instalar Playwright MCP | El reconocimiento ya estaba hecho; el trace viewer de Playwright cubre la investigación de fallos |
| Sin Page Object Model | La mayoría de las páginas tiene de uno a tres controles; los page objects añadirían indirección sin reutilización |
| Un archivo de spec por desafío (`core`, `extended`, `smoke`) | Refleja el sitio y facilita encontrar las pruebas; `core` contiene los 17 desafíos del encargo |
| Sin biblioteca de accesibilidad (axe) | Una auditoría completa estaba fuera de alcance; el único problema real de accesibilidad se cubre con una aserción directa |
| Alcance: los 29 desafíos | Aprobado por el dueño del proyecto; las 12 páginas adicionales costaban poco de probar |

## 4. Fase 2 — Implementación y ejecución

### 4.1 Configuración

- Dependencias: `@playwright/test`, `typescript` (solo para comprobar tipos), `@types/node`. Nada más.
- Playwright 1.66 exigía versiones de navegador más recientes que las de la caché, así que se descargaron Chromium, Firefox y WebKit.
- La página File Upload es una aplicación React dentro de un iframe; por eso su DOM se inspeccionó en un navegador real antes de escribir las pruebas.

### 4.2 Diseño de las pruebas

| Decisión | Motivo |
|---|---|
| Los metadatos de cada caso (objetivo, datos, pasos, resultado esperado) viven en la propia prueba | Fuente única; `docs/test-cases.md` se genera a partir de ellos y no puede desincronizarse del código |
| Localizadores: rol → label → placeholder → texto → CSS estable | Es como el usuario encuentra los elementos; nunca se usan ID generados |
| Esperas basadas en condiciones | Las esperas fijas son lentas e inestables; la única espera fija demuestra que un valor *no* cambia durante 1,5 s |
| `retries: 0` | Los reintentos ocultan la inestabilidad; todo fallo debe explicarse |
| 4 workers en paralelo | El objetivo es un sitio público gratuito; mantener la carga baja |
| Pruebas de caracterización | Registran las trampas intencionales (p. ej., un clic por DOM se ignora) como intencionales, sin informarlas como defectos |
| Capturas adjuntas como evidencia; vídeo y traza guardados en los fallos | Todo resultado puede comprobarse visualmente o reproducirse |
| Métricas calculadas a partir del JSON de Playwright | Las cifras de los informes nunca se escriben a mano |

### 4.3 Resultados e investigación

La primera ejecución de los 17 desafíos core aprobó 38 de 39 pruebas. El fallo confirmó el defecto de Sample App (BUG-001).

Los desafíos adicionales produjeron nueve fallos. Cada uno se investigó antes de clasificarlo:

| Fallo | Investigación | Clasificación |
|---|---|---|
| La subida acepta `.exe` y archivos de 16 MB | Lectura del código del componente: el manejador de "soltar" no comprueba tipo ni tamaño | Defectos BUG-003, BUG-004 |
| Campo editable sin nombre accesible | El `<label for>` apunta a un `div`, que no puede etiquetarse | Defecto BUG-002 |
| La geolocalización muestra "unavailable"; la copia al portapapeles falla | Prueba en el navegador: `isSecureContext` es falso y el error es "Only secure origins are allowed". HTTPS presenta un certificado de `*.azurewebsites.net` | Defecto BUG-005 (despliegue) |
| Texto final de *Scroll to Click* | La página muestra "All buttons clicked!" — la expectativa de la prueba era errónea | Prueba corregida |
| Recuento de navegación 28 vs 29 | El error de recuento de la fase 1 | Prueba corregida |

**El BUG-005 necesitaba demostrar que la lógica de la página era correcta y que el único problema era el origen inseguro.** Dos pruebas de control ejecutan las mismas páginas con Chromium configurado para tratar el origen como seguro; ambas pasan. (El headless shell ignora esa opción, así que las pruebas de control usan el Chromium completo.)

### 4.4 Regresión entre navegadores

| Observación | Investigación | Decisión |
|---|---|---|
| *Click* falla en WebKit | Una prueba mostró que WebKit headless envía `screenX = 0`, que la página rechaza a propósito | Omitida en WebKit con el motivo; limitación de la automatización, no defecto del producto |
| "Operation was cancelled" ocasional en la navegación de WebKit | Reproducido fuera de la suite: 2 de 160 navegaciones con 4 navegadores en paralelo, 0 de 60 de una en una | Inestabilidad del entorno; cuenta como fallida, sin reintento |
| Pruebas de portapapeles | Playwright solo concede permisos de portapapeles en Chromium | Omitidas fuera de Chromium con el motivo |

### 4.5 Elección de severidad

| Defecto | Severidad | Motivo |
|---|---|---|
| BUG-005 | Alta | Ningún visitante puede completar dos desafíos |
| BUG-003, BUG-004 | Media | Una regla mostrada en pantalla no se aplica; los archivos quedan en la página y no se observó envío a un servidor |
| BUG-001 | Baja | El marcado inyectado solo lo ve quien lo escribió; no se guarda ni se comparte nada |
| BUG-002 | Baja | Afecta a las tecnologías de apoyo en una página de práctica |

Se acepta un nombre de usuario solo con espacios. **No** se registró como defecto, porque la página solo exige un nombre "no vacío"; se anotó como sugerencia de mejora.

### 4.6 Control de versiones

La carpeta ya era un repositorio Git, con el primer commit del dueño y un remoto en GitHub. No se hizo ningún commit hasta que el dueño lo pidió. El push por HTTPS falló porque el entorno tenía un token de GitHub no válido; la clave SSH del dueño funcionó, y después el dueño cambió el remoto a SSH.

## 5. Fase 3 — Revisión

Se volvió a comparar el escenario de cada página con las pruebas y se releyó cada spec.

### 5.1 Carencias de cobertura cerradas

| Carencia | Añadido |
|---|---|
| CSS Selectors pide `:visible`/`:hidden`, que no se usaban | La prueba ahora filtra con `:visible` |
| Select pide añadir **y quitar** opciones | Se comprueban el vaciado de la selección y el estado general |
| La subida acepta varios archivos | TC-UPL-006 |
| Sample App no tenía un ciclo completo de estados ni uso solo con teclado | TC-APP-010, TC-APP-011 |
| Load Delay no medía el retraso | Se registra el tiempo hasta que la página es utilizable |
| Página Resources sin probar | TC-NAV-003 |

### 5.2 Robustez

| Cambio | Motivo |
|---|---|
| Las pruebas de defectos conocidos llevan la anotación `fail` | Antes, la suite siempre terminaba con error, lo que inutiliza la CI. Ahora la ejecución queda en verde mientras solo fallen los defectos conocidos, estos siguen contando como fallidos en los informes, y un defecto corregido aparece como aprobación inesperada |
| Cada navegación comprueba el estado HTTP | En la revisión, una prueba en WebKit esperó 90 s un botón: la traza mostró que el servidor había respondido **HTTP 500**. `page.goto()` no falla con un 500, así que la causa real quedaba oculta. Ahora un error del servidor falla al instante con un mensaje claro, y el informe lo clasifica automáticamente |
| Las pruebas de rechazo de subida sueltan un archivo de control después del inválido | Sustituye una espera fija de 1 s: cuando aparece el archivo de control, el inválido ya se procesó |
| Hidden Layers comprueba qué cubre el botón | Sustituye la comprobación del texto de un mensaje de error de Playwright |
| La tabla de estabilidad se calcula a partir de las ejecuciones repetidas | Elimina cifras escritas a mano de un informe generado |
| Workflow de GitHub Actions (tipos + Chromium) y versión mínima de Node | Cualquiera puede reproducir los resultados; verificado con una instalación limpia de los archivos versionados |

Todas las ejecuciones se repitieron tras el último cambio de código, para que los informes describan el código final.

## 6. Fase 4 — Traducción

- El README, el plan de pruebas, los informes de defectos y este informe se tradujeron al portugués y al español.
- Los casos de prueba y el informe de ejecución se generan en los tres idiomas. Las traducciones de los 87 casos están en `utils/i18n/`, y el generador se niega a ejecutarse si falta la traducción de algún caso, así que los idiomas no pueden desincronizarse.
- Los mensajes de error de Playwright y los textos de las páginas (por ejemplo "Invalid username/password") se mantienen en su forma original, porque son evidencia.

## 7. Fase 5 — Publicación

| Acción | Motivo |
|---|---|
| La CI publica el informe HTML de Playwright en GitHub Pages en cada push a `main`, también cuando la ejecución falla | Quien evalúa puede abrir los resultados, capturas y trazas sin instalar nada; una ejecución fallida es cuando más importa el informe |
| Los defectos se comunicaron en el repositorio del sitio en GitHub: [#18](https://github.com/Inflectra/ui-test-automation-playground/issues/18) (BUG-005), [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19) (BUG-003 + BUG-004), [#20](https://github.com/Inflectra/ui-test-automation-playground/issues/20) (BUG-001), [#21](https://github.com/Inflectra/ui-test-automation-playground/issues/21) (BUG-002) | Comunicarlos cierra el ciclo de QA. Antes se buscaron issues existentes: la #10 (2022) trató el error del portapapeles, con la respuesta "use HTTPS"; la nueva issue enlaza a la #10 y añade la nueva evidencia (certificado no válido, geolocalización afectada). BUG-003 y BUG-004 comparten issue porque comparten código y corrección |

## 8. Resultados finales

| Navegador | Ejecutadas | Aprobadas | Fallidas | Omitidas |
|---|---|---|---|---|
| Chromium | 87 | 81 | 6 | 0 |
| Firefox | 84 | 79 | 5 | 3 |
| WebKit | 83 | 76 | 7 | 4 |

Todos los fallos en Chromium y Firefox son los defectos conocidos. WebKit añade dos cancelaciones de navegación (entorno).

## 9. Lo que no se hizo y limitaciones

- El repositorio del sitio parece poco mantenido (sus otras issues abiertas son actualizaciones automáticas de dependencias), así que las issues pueden quedar sin respuesta.
- Sin pruebas de seguridad, carga, regresión visual ni viewport móvil (fuera de alcance).
- El arrastrar y soltar y la denegación de geolocalización se simulan, no se realizan a través del sistema operativo.
- No se encontró la causa raíz de las cancelaciones de navegación en WebKit.
- El objetivo es un sitio en producción; los resultados describen un momento concreto.
