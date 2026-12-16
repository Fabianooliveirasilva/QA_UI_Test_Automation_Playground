# Plan de pruebas

[English](../test-plan.md) · [Português](../pt-BR/test-plan.md) · **Español**

## Alcance
Los 29 desafíos enlazados en http://uitestingplayground.com/, más una comprobación de navegación (smoke).
Fuera de alcance: pruebas de seguridad, pruebas de carga, auditoría completa de accesibilidad, regresión visual, viewports móviles.

## Enfoque
- **El comportamiento esperado** procede del texto *Scenario* de cada página, de las reglas mostradas en pantalla y del script de la página.
- **Casos del desafío (P0)** demuestran que se resuelve el problema de automatización que plantea la página.
- **Casos de caracterización** registran las trampas intencionales (clics por DOM ignorados, campos cubiertos) para que no se confundan con defectos.
- **Casos de validación y límite** cubren el manejo de entradas donde la página tiene campos.

## Prioridades
| Prioridad | Significado |
|---|---|
| P0 | El objetivo declarado del desafío |
| P1 | Comportamiento secundario importante |
| P2 | Validación, casos límite, diagnóstico |
| P3 | Menor / accesibilidad |

## Reglas de automatización
- Localizadores: rol, label, placeholder, texto; después CSS/ID estables. Nunca se usan ID generados.
- Las esperas se basan en condiciones. Solo existe una espera fija (Progress Bar), para demostrar que no ocurre nada.
- `retries: 0`, 4 workers, contexto nuevo por prueba.
- Las pruebas que exponen un defecto conocido llevan la anotación `fail` (fallo esperado) y la etiqueta `@known-bug`.
- La CI (GitHub Actions) comprueba los tipos y ejecuta la suite en Chromium en cada push y pull request.

## Criterios de entrada y salida
- **Entrada:** objetivo accesible.
- **Salida:** ningún resultado inesperado; el mismo conjunto de fallos en las ejecuciones repetidas en Chromium; todo caso ejecutado u omitido con un motivo escrito; todo fallo clasificado como defecto, comportamiento intencional, limitación de la automatización o inestabilidad del entorno; informes generados a partir de los resultados.

## Clasificación de fallos
Una aserción que falla frente a una regla declarada por la propia página solo se registra como defecto tras reproducirla y comprobar la causa en el código de la página o con una prueba de control.

## Riesgos
| Riesgo | Tratamiento |
|---|---|
| Sitio público de terceros, sin SLA | Pocos workers; fallos de entorno informados por separado |
| Retrasos integrados de 15 s | Timeouts mayores solo en esos casos |
| Velocidad aleatoria de la barra de progreso | Se registra la diferencia, no se exige que sea cero |
| Diferencias entre navegadores | Pruebas omitidas con el motivo |

Casos de prueba: [test-cases.md](test-cases.md).
