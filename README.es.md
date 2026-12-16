# UI Testing Playground — Automatización de QA

[English](README.md) · [Português](README.pt-BR.md) · **Español**

[![Playwright tests](https://github.com/Fabianooliveirasilva/QA_UI_Test_Automation_Playground/actions/workflows/playwright.yml/badge.svg)](https://github.com/Fabianooliveirasilva/QA_UI_Test_Automation_Playground/actions/workflows/playwright.yml)

Pruebas de extremo a extremo para [UI Testing Playground](http://uitestingplayground.com/), un sitio público de desafíos de automatización de interfaces, hechas con Playwright y TypeScript.

## Objetivos
- Automatizar los 29 desafíos con localizadores estables y sincronización basada en condiciones.
- Separar el comportamiento intencional de los desafíos de los defectos reales.
- Producir resultados y evidencias reproducibles.

## Tecnologías
Playwright Test 1.66 · TypeScript · Node.js (22.18+) · Chromium, Firefox, WebKit · GitHub Actions

## Estrategia de pruebas
Comprobaciones funcionales, de estado de la interfaz, de comportamiento dinámico, de sincronización, de transiciones de estado y de validación de entradas, uso solo con teclado, una comprobación de nombre accesible y una prueba smoke de navegación.

- **Los defectos conocidos son fallos esperados.** Cada prueba que expone un defecto lleva la anotación `fail`: aparece como fallida en las métricas, pero no pone la ejecución en rojo. Si se corrige el defecto, la ejecución falla con una *aprobación inesperada* para que se actualice la prueba.
- **Sin reintentos.** La inestabilidad se informa, no se oculta.
- **Cada fallo se clasifica** como defecto, limitación de la automatización o inestabilidad del entorno. Cada navegación comprueba el estado HTTP, así que un error del servidor nunca se confunde con un problema de localizador. Ver el [plan de pruebas](docs/es/test-plan.md).

## Arquitectura del proyecto
```text
tests/core/       17 desafíos clásicos, un spec cada uno
tests/extended/   12 desafíos adicionales, más pruebas de control de contexto seguro
tests/smoke/      navegación
utils/            metadatos de los casos, navegación con comprobación de estado, helper de superposición, generador de informes
utils/i18n/       traducciones de los casos de prueba (pt-BR, es)
.github/          workflow de CI (Chromium en cada push)
docs/             documentación en inglés; docs/pt-BR/ en portugués; docs/es/ en español; docs/evidence/ capturas
```
Sin Page Object Model: la mayoría de las páginas tiene de uno a tres controles, así que añadiría indirección sin reutilización.

## Escenarios de prueba
87 casos automatizados. Cada uno registra en su propio spec el objetivo, los datos, los pasos y el resultado esperado; [docs/es/test-cases.md](docs/es/test-cases.md) se genera a partir de ellos.

## Cómo ejecutar
Requiere Node.js 22.18 o posterior.

```bash
npm ci
npx playwright install chromium firefox webkit
npm test              # Chromium
npm run test:cross    # Firefox y WebKit
npm run report        # abre el informe HTML de la última ejecución
npm run typecheck
```

La ejecución termina con código 0 mientras solo existan los defectos conocidos; sus pruebas aparecen con ✘ en la salida en lista y como *expected failures* en el informe HTML. Para filtrarlas, use `--grep @known-bug` o `--grep-invert @known-bug`.

Para volver a generar los informes en Markdown (en los tres idiomas) y las evidencias:

```bash
RESULTS_FILE=results/chromium-run1.json npm test   # repeticiones opcionales, comparadas para medir la estabilidad
RESULTS_FILE=results/chromium.json npm test
RESULTS_FILE=results/cross-browser.json npm run test:cross
npm run metrics
```

## Resultados

**Informe en vivo:** el informe HTML de la última ejecución de la CI (Chromium) se publica en [https://fabianooliveirasilva.github.io/QA_UI_Test_Automation_Playground/](https://fabianooliveirasilva.github.io/QA_UI_Test_Automation_Playground/), con capturas y trazas de cada fallo.


| Navegador | Planificados | Ejecutados | Aprobados | Fallidos | Omitidos | Tasa de aprobación (de los ejecutados) |
|---|---|---|---|---|---|---|
| Chromium | 87 | 87 | 81 | 6 | 0 | 93,1% |
| Firefox | 87 | 84 | 79 | 5 | 3 | 94,0% |
| WebKit | 87 | 83 | 76 | 7 | 4 | 91,6% |

Todos los fallos en Chromium y Firefox son los defectos conocidos de abajo. WebKit añade 2 cancelaciones de navegación intermitentes (entorno, no producto). Tres ejecuciones completas en Chromium fallaron exactamente los mismos casos. Detalles: [informe de ejecución](docs/es/execution-report.md).

## Informes de defectos
Cinco defectos confirmados — [docs/es/bug-reports.md](docs/es/bug-reports.md):

| ID | Resumen | Severidad |
|---|---|---|
| BUG-005 | Sin HTTPS válido, la geolocalización y el portapapeles no funcionan | Alta |
| BUG-003 | La subida acepta tipos de archivo no admitidos | Media |
| BUG-004 | La subida acepta archivos que superan el límite indicado | Media |
| BUG-001 | El nombre de usuario se representa como HTML | Baja |
| BUG-002 | Campo sin nombre accesible | Baja |

## Informe del proyecto
La historia completa del proyecto, de la planificación a la revisión, con el motivo de cada decisión: [docs/es/project-report.md](docs/es/project-report.md).

## Evidencias
Las capturas de pantalla están en [docs/evidence/](docs/evidence/). Las pruebas fallidas también guardan vídeo y traza en `test-results/` (no versionado).

## Limitaciones conocidas
- El objetivo es un sitio de terceros en producción; los resultados reflejan un momento concreto. A veces responde HTTP 500, que la suite informa como error de entorno.
- Las pruebas de portapapeles y las de control de contexto seguro solo se ejecutan en Chromium.
- WebKit headless informa `screenX = 0`, así que el desafío *Click* se omite en él.
- La denegación del permiso de geolocalización se simula sustituyendo la API del navegador.
- El arrastrar y soltar se simula con un evento `DataTransfer`, no a través del sistema operativo.
- Solo headless; sin viewports móviles, regresión visual, pruebas de rendimiento ni de seguridad.
- No todos los casos aprobados tienen captura; el resto se apoya en el resultado de la aserción en el informe HTML.
- Los mensajes de error de Playwright y los textos de las páginas se mantienen en inglés en los informes traducidos, porque son evidencia.
