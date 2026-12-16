# Informe de ejecución

[English](../execution-report.md) · [Português](../pt-BR/execution-report.md) · **Español**

> Generado por `npm run metrics`.

- **Fecha de ejecución (UTC):** 2026-12-16T02:18:21.877Z
- **Playwright:** 1.66.0 · **Node:** v26.13.1 · **OS:** Ubuntu 22.04
- **Objetivo:** http://uitestingplayground.com/
- **Duración:** Chromium 89 s · Firefox + WebKit 259 s

## Métricas

| Navegador | Planificados | Ejecutados | Aprobados | Fallidos | Omitidos | No ejecutados | Tasa de aprobación (de los ejecutados) |
|---|---|---|---|---|---|---|---|
| Chromium | 87 | 87 | 81 | 6 | 0 | 0 | 93,1% |
| Firefox | 87 | 84 | 79 | 5 | 3 | 0 | 94,0% |
| WebKit | 87 | 83 | 76 | 7 | 4 | 0 | 91,6% |

- **Casos de prueba automatizados:** 87
- **Bloqueados:** 0
- **Defectos confirmados expuestos por pruebas fallidas:** 5 (BUG-001, BUG-002, BUG-003, BUG-004, BUG-005) — ver [bug-reports.md](bug-reports.md)

## Fallos y pruebas omitidas

| Navegador | Caso | Prioridad | Estado | Clasificación | Detalle |
|---|---|---|---|---|---|
| Chromium | TC-APP-008 | P2 | Fallido | Defecto BUG-001 | Error: expect(locator).toHaveCount(expected) failed — recibido 1 |
| Chromium | TC-CLR-003 | P3 | Fallido | Defecto BUG-002 | Error: expect(locator).toHaveAccessibleName(expected) failed — recibido "" |
| Chromium | TC-GEO-001 | P0 | Fallido | Defecto BUG-005 | Error: expect(locator).toHaveText(expected) failed — recibido "unavailable" |
| Chromium | TC-SHD-002 | P1 | Fallido | Defecto BUG-005 | Error: page errors (secure context: false) |
| Chromium | TC-UPL-004 | P2 | Fallido | Defecto BUG-003 | Error: expect(locator).toHaveCount(expected) failed — recibido 1 |
| Chromium | TC-UPL-005 | P2 | Fallido | Defecto BUG-004 | Error: expect(locator).toHaveCount(expected) failed — recibido 1 |
| Firefox | TC-APP-008 | P2 | Fallido | Defecto BUG-001 | Error: expect(locator).toHaveCount(expected) failed — recibido 1 |
| Firefox | TC-CLR-003 | P3 | Fallido | Defecto BUG-002 | Error: expect(locator).toHaveAccessibleName(expected) failed — recibido "" |
| Firefox | TC-GEO-001 | P0 | Fallido | Defecto BUG-005 | Error: expect(locator).toHaveText(expected) failed — recibido "unavailable" |
| Firefox | TC-GEO-003 | P2 | Omitido | Limitación del navegador / de la automatización | Opción de arranque exclusiva de Chromium |
| Firefox | TC-SHD-002 | P1 | Omitido | Limitación del navegador / de la automatización | En Playwright, el permiso clipboard-read solo existe en Chromium |
| Firefox | TC-SHD-003 | P2 | Omitido | Limitación del navegador / de la automatización | Opción de arranque exclusiva de Chromium |
| Firefox | TC-UPL-004 | P2 | Fallido | Defecto BUG-003 | Error: expect(locator).toHaveCount(expected) failed — recibido 1 |
| Firefox | TC-UPL-005 | P2 | Fallido | Defecto BUG-004 | Error: expect(locator).toHaveCount(expected) failed — recibido 1 |
| WebKit | TC-APP-008 | P2 | Fallido | Defecto BUG-001 | Error: expect(locator).toHaveCount(expected) failed — recibido 1 |
| WebKit | TC-CLK-001 | P0 | Omitido | Limitación del navegador / de la automatización | Limitación de la automatización: WebKit headless informa screenX = 0, que la página rechaza |
| WebKit | TC-CLR-003 | P3 | Fallido | Defecto BUG-002 | Error: expect(locator).toHaveAccessibleName(expected) failed — recibido "" |
| WebKit | TC-GEO-001 | P0 | Fallido | Defecto BUG-005 | Error: expect(locator).toHaveText(expected) failed — recibido "unavailable" |
| WebKit | TC-GEO-003 | P2 | Omitido | Limitación del navegador / de la automatización | Opción de arranque exclusiva de Chromium |
| WebKit | TC-NBS-001 | P0 | Fallido | Inestabilidad del entorno | Error: page.goto: Operation was cancelled; maybe frame was detached? |
| WebKit | TC-SHD-002 | P1 | Omitido | Limitación del navegador / de la automatización | En Playwright, el permiso clipboard-read solo existe en Chromium |
| WebKit | TC-SHD-003 | P2 | Omitido | Limitación del navegador / de la automatización | Opción de arranque exclusiva de Chromium |
| WebKit | TC-UPL-002 | P0 | Fallido | Inestabilidad del entorno | Error: page.goto: Operation was cancelled; maybe frame was detached? |
| WebKit | TC-UPL-004 | P2 | Fallido | Defecto BUG-003 | Error: expect(locator).toHaveCount(expected) failed — recibido 1 |
| WebKit | TC-UPL-005 | P2 | Fallido | Defecto BUG-004 | Error: expect(locator).toHaveCount(expected) failed — recibido 1 |

## Estabilidad (ejecuciones completas repetidas en Chromium)

| Ejecución | Aprobados | Fallidos | Conjunto de fallos vs. ejecución final |
|---|---|---|---|
| chromium-run1.json | 81 | 6 | Idéntico |
| chromium-run2.json | 81 | 6 | Idéntico |

## Observaciones

- Los casos de defectos conocidos se marcan como fallos esperados (anotación `fail`): cuentan como **Fallido** aquí, pero no hacen que la ejecución termine con error. Si se corrige un defecto, su prueba se informa como aprobación inesperada.
- WebKit cancela `page.goto` de forma intermitente ("Operation was cancelled"). Reproducido fuera de la suite: 2 de 160 navegaciones con 4 navegadores en paralelo, 0 de 60 en secuencia. Causa no determinada; Playwright indica que usa una build alternativa de WebKit porque Ubuntu 22.04 no está soportado oficialmente. Estos casos cuentan como fallidos, sin reintentos.
- El servidor objetivo a veces responde HTTP 500 a una página normal (una vez en unas 700 cargas durante el desarrollo). La navegación comprueba el estado, así que aparece al instante como error del servidor y no como timeout de localizador.
- `TC-CLK-001` falla en WebKit headless porque los eventos de ratón sintéticos llegan con `screenX = 0`; se omite en ese navegador y no se cuenta como aprobado.
