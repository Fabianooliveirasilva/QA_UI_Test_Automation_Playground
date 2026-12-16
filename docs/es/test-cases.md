# Casos de prueba

[English](../test-cases.md) · [Português](../pt-BR/test-cases.md) · **Español**

> Generado por `npm run metrics` a partir de los metadatos de las pruebas y de la última ejecución en Chromium. No editar a mano.

## TC-AJAX-001 — la etiqueta aparece tras la respuesta AJAX y se puede pulsar

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/ajax-data.spec.ts`
- **Objetivo:** Sincronizar con una petición asíncrona
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el botón de disparo; esperar la etiqueta; pulsarla
- **Resultado esperado:** Etiqueta "Data loaded with AJAX get request."
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-AJAX-001.png)
- **Observaciones:** —

## TC-AJAX-002 — el spinner es visible solo mientras la petición está pendiente

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/ajax-data.spec.ts`
- **Objetivo:** El indicador de carga refleja el estado de la petición
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Comprobar el spinner antes del clic, durante y después de la respuesta
- **Resultado esperado:** Oculto, visible, oculto
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-AJAX-003 — dos clics generan dos etiquetas

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/core/ajax-data.spec.ts`
- **Objetivo:** Caracterizar disparos repetidos
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el botón dos veces; esperar
- **Resultado esperado:** Una etiqueta por petición
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-ALR-001 — la alerta se muestra y se cierra

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/alerts.spec.ts`
- **Objetivo:** Gestionar una alerta nativa
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar Alert; aceptar
- **Resultado esperado:** El texto de la alerta empieza por "Today is a working day."
- **Resultado obtenido:** Diálogo: Today is a working day. Or less likely a holiday.
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-ALR-002 — confirm aceptado produce "Yes"

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/alerts.spec.ts`
- **Objetivo:** Gestionar un diálogo de confirmación y la alerta posterior
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar Confirm; aceptar
- **Resultado esperado:** Alerta posterior "Yes"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-ALR-003 — confirm rechazado produce "No"

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/alerts.spec.ts`
- **Objetivo:** Gestionar un diálogo de confirmación y la alerta posterior
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar Confirm; rechazar
- **Resultado esperado:** Alerta posterior "No"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-ALR-004 — prompt respondido

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/alerts.spec.ts`
- **Objetivo:** Gestionar un diálogo prompt
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** dogs
- **Pasos:** Pulsar Prompt; responder
- **Resultado esperado:** Alerta posterior "User value: dogs"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-ALR-005 — prompt rechazado

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/alerts.spec.ts`
- **Objetivo:** Gestionar un diálogo prompt
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** rechazar
- **Pasos:** Pulsar Prompt; responder
- **Resultado esperado:** Alerta posterior "User value: no answer"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-ANI-001 — pulsar el objetivo solo cuando termina la animación

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/animation.spec.ts`
- **Objetivo:** Sincronizar con una animación CSS
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Start Animation; esperar "Animation done"; pulsar Moving Target
- **Resultado esperado:** La clase indicada no contiene 'spin'
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-ANI-001.png)
- **Observaciones:** —

## TC-APP-001 — inicio de sesión válido

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Iniciar sesión con credenciales válidas
- **Precondiciones:** Página de Sample App sin sesión iniciada.
- **Datos de prueba:** usuario "qa.engineer", contraseña "pwd"
- **Pasos:** Rellenar ambos campos; pulsar Log In
- **Resultado esperado:** Mensaje de bienvenida y botón Log Out
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-APP-001.png)
- **Observaciones:** —

## TC-APP-002 — cerrar sesión termina la sesión

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Cerrar sesión
- **Precondiciones:** Página de Sample App sin sesión iniciada.
- **Datos de prueba:** usuario "qa", contraseña "pwd"
- **Pasos:** Iniciar sesión; pulsar Log Out
- **Resultado esperado:** "User logged out." y campos vacíos
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-APP-003 — inicio de sesión rechazado: contraseña incorrecta

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Rechazar contraseña incorrecta
- **Precondiciones:** Página de Sample App sin sesión iniciada.
- **Datos de prueba:** usuario "qa", contraseña "wrong"
- **Pasos:** Rellenar; pulsar Log In
- **Resultado esperado:** "Invalid username/password"; el botón sigue siendo Log In
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-APP-004 — inicio de sesión rechazado: usuario vacío

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Rechazar usuario vacío
- **Precondiciones:** Página de Sample App sin sesión iniciada.
- **Datos de prueba:** usuario "", contraseña "pwd"
- **Pasos:** Rellenar; pulsar Log In
- **Resultado esperado:** "Invalid username/password"; el botón sigue siendo Log In
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-APP-005 — inicio de sesión rechazado: ambos campos vacíos

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Rechazar ambos campos vacíos
- **Precondiciones:** Página de Sample App sin sesión iniciada.
- **Datos de prueba:** usuario "", contraseña ""
- **Pasos:** Rellenar; pulsar Log In
- **Resultado esperado:** "Invalid username/password"; el botón sigue siendo Log In
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-APP-006 — inicio de sesión rechazado: la contraseña distingue mayúsculas

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Rechazar contraseña con mayúsculas distintas
- **Precondiciones:** Página de Sample App sin sesión iniciada.
- **Datos de prueba:** usuario "qa", contraseña "PWD"
- **Pasos:** Rellenar; pulsar Log In
- **Resultado esperado:** "Invalid username/password"; el botón sigue siendo Log In
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-APP-007 — se acepta un usuario solo con espacios

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Caracterizar una entrada solo con espacios
- **Precondiciones:** Página de Sample App sin sesión iniciada.
- **Datos de prueba:** usuario "   ", contraseña "pwd"
- **Pasos:** Rellenar; pulsar Log In
- **Resultado esperado:** El inicio de sesión funciona (la página solo exige un nombre no vacío)
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-APP-007.png)
- **Observaciones:** Sugerencia de mejora (recortar espacios). No se registra como defecto: cumple la regla indicada.

## TC-APP-008 — el nombre de usuario se muestra como texto, no se interpreta como HTML

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Codificación de la salida de datos del usuario
- **Precondiciones:** Página de Sample App sin sesión iniciada.
- **Datos de prueba:** <b>qa</b>
- **Pasos:** Iniciar sesión con marcado HTML como nombre de usuario
- **Resultado esperado:** El marcado se muestra literalmente; no se crea ningún elemento
- **Resultado obtenido:** Error: expect(locator).toHaveCount(expected) failed — recibido 1
- **Estado:** Fallido (BUG-001)
- **Evidencia:** [captura de pantalla](../evidence/TC-APP-008.png)
- **Observaciones:** —

## TC-APP-009 — los ID de los campos son dinámicos

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Confirmar que los ID no sirven como localizadores
- **Precondiciones:** Página de Sample App sin sesión iniciada.
- **Datos de prueba:** —
- **Pasos:** Leer el ID; recargar; comparar
- **Resultado esperado:** Los ID son distintos
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-APP-010 — transiciones de estado: inválido, válido, cierre de sesión, válido otra vez

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** El estado de la sesión es coherente en un ciclo completo
- **Precondiciones:** Página de Sample App sin sesión iniciada.
- **Datos de prueba:** qa / wrong, luego qa / pwd dos veces
- **Pasos:** Fallar un inicio de sesión; iniciar sesión; cerrar sesión; iniciar sesión otra vez
- **Resultado esperado:** Cada paso muestra el estado y la etiqueta del botón correspondientes
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-APP-011 — iniciar sesión solo con el teclado

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Operabilidad por teclado (WCAG 2.1.1)
- **Precondiciones:** Página de Sample App sin sesión iniciada.
- **Datos de prueba:** qa / pwd
- **Pasos:** Enfocar el usuario; escribir; Tab; escribir; Tab; Enter
- **Resultado esperado:** Orden de foco: nombre, contraseña, botón; el inicio de sesión funciona
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-AWT-001 — espera automática en un botón temporalmente no accionable

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/auto-wait.spec.ts`
- **Objetivo:** Confiar en las comprobaciones de accionabilidad en lugar de esperas fijas
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** las cinco propiedades desmarcadas, 3 s
- **Pasos:** Elegir el tipo; desmarcar todas las opciones; Apply 3s; interactuar
- **Resultado esperado:** Estado "Target clicked."
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-AWT-001.png)
- **Observaciones:** —

## TC-AWT-002 — espera automática en un input temporalmente no accionable

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/auto-wait.spec.ts`
- **Objetivo:** Confiar en las comprobaciones de accionabilidad en lugar de esperas fijas
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** las cinco propiedades desmarcadas, 3 s
- **Pasos:** Elegir el tipo; desmarcar todas las opciones; Apply 3s; interactuar
- **Resultado esperado:** Estado "Text: hello"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-AWT-002.png)
- **Observaciones:** —

## TC-AWT-003 — espera automática en un textarea temporalmente no accionable

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/auto-wait.spec.ts`
- **Objetivo:** Confiar en las comprobaciones de accionabilidad en lugar de esperas fijas
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** las cinco propiedades desmarcadas, 3 s
- **Pasos:** Elegir el tipo; desmarcar todas las opciones; Apply 3s; interactuar
- **Resultado esperado:** Estado "Text: hello"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-AWT-003.png)
- **Observaciones:** —

## TC-AWT-004 — espera automática en un select temporalmente no accionable

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/auto-wait.spec.ts`
- **Objetivo:** Confiar en las comprobaciones de accionabilidad en lugar de esperas fijas
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** las cinco propiedades desmarcadas, 3 s
- **Pasos:** Elegir el tipo; desmarcar todas las opciones; Apply 3s; interactuar
- **Resultado esperado:** Estado "Selected: Item 2"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-AWT-004.png)
- **Observaciones:** —

## TC-AWT-005 — espera automática en un label temporalmente no accionable

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/auto-wait.spec.ts`
- **Objetivo:** Confiar en las comprobaciones de accionabilidad en lugar de esperas fijas
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** las cinco propiedades desmarcadas, 3 s
- **Pasos:** Elegir el tipo; desmarcar todas las opciones; Apply 3s; interactuar
- **Resultado esperado:** Estado "Target clicked."
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-AWT-005.png)
- **Observaciones:** —

## TC-CLK-001 — un clic físico del ratón pone el botón en verde

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/click.spec.ts`
- **Objetivo:** Pulsar un botón que exige coordenadas reales del puntero
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el botón con el ratón
- **Resultado esperado:** El botón recibe la clase btn-success
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-CLK-001.png)
- **Observaciones:** —

## TC-CLK-002 — un evento de clic por DOM se ignora

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/click.spec.ts`
- **Objetivo:** Caracterizar el filtro intencional contra clics sintéticos
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Disparar un evento de clic por DOM
- **Resultado esperado:** El botón sigue siendo btn-primary
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** Comportamiento intencional del desafío.

## TC-CLR-001 — clear() vacía los nueve campos

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/clear-input.spec.ts`
- **Objetivo:** Vaciar distintos tipos de campo
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Vaciar cada campo
- **Resultado esperado:** "All fields are cleared!"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-CLR-001.png)
- **Observaciones:** —

## TC-CLR-002 — seleccionar todo y borrar con el teclado vacía un campo

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/extended/clear-input.spec.ts`
- **Objetivo:** Vaciar con el teclado
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Enfocar; Ctrl+A; Supr
- **Resultado esperado:** Campo vacío, quedan 8
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-CLR-003 — la región editable tiene nombre accesible

- **Prioridad:** P3
- **Funcionalidad / spec:** `tests/extended/clear-input.spec.ts`
- **Objetivo:** Todo control de formulario tiene una etiqueta programática (WCAG 4.1.2)
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Leer el nombre accesible del div contenteditable
- **Resultado esperado:** "Content Editable Div"
- **Resultado obtenido:** Error: expect(locator).toHaveAccessibleName(expected) failed — recibido ""
- **Estado:** Fallido (BUG-002)
- **Evidencia:** [captura de pantalla](../evidence/TC-CLR-003.png)
- **Observaciones:** —

## TC-CLS-001 — pulsar el botón primario y aceptar la alerta

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/class-attribute.spec.ts`
- **Objetivo:** Identificar un botón por una clase entre varias
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar button.btn-primary; leer la alerta; aceptarla
- **Resultado esperado:** Alerta "Primary button pressed"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-CLS-001.png)
- **Observaciones:** —

## TC-CLS-002 — los demás botones no abren alertas

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/core/class-attribute.spec.ts`
- **Objetivo:** Comprobación negativa de los botones no primarios
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar los botones warning y success
- **Resultado esperado:** No aparece ningún diálogo
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-CSD-001 — la etiqueta aparece tras el procesamiento en el cliente

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/client-side-delay.spec.ts`
- **Objetivo:** Sincronizar con un temporizador JavaScript de 15 s
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el botón de disparo; esperar la etiqueta; pulsarla
- **Resultado esperado:** Etiqueta "Data calculated on the client side."
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-CSD-001.png)
- **Observaciones:** —

## TC-CSS-001 — selectores de ID, clase y atributo

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/css-selectors.spec.ts`
- **Objetivo:** Tipos básicos de selector
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Localizar por ID, clase, data-testid y atributo
- **Resultado esperado:** Cada selector encuentra su elemento
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-CSS-002 — combinadores y nth-child

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/css-selectors.spec.ts`
- **Objetivo:** Selectores estructurales
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Usar >, +, ~ y :nth-child
- **Resultado esperado:** Se encuentra el elemento esperado
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-CSS-003 — atravesar tres niveles de shadow DOM

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/css-selectors.spec.ts`
- **Objetivo:** Alcanzar shadow roots anidados
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Localizar el botón y el input de los niveles 1 a 3; rellenar los inputs
- **Resultado esperado:** Todos alcanzables y editables
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-CSS-003.png)
- **Observaciones:** —

## TC-CSS-004 — filtrado con :visible

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/extended/css-selectors.spec.ts`
- **Objetivo:** Filtrar con la pseudoclase :visible y conocer las reglas de visibilidad de Playwright
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Filtrar los botones de la sección con :visible; comprobar cada uno
- **Resultado esperado:** 4 de 6 visibles: display:none y visibility:hidden quedan fuera; opacity:0, fuera de pantalla y padre de tamaño cero no
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** Playwright considera visibles los elementos con opacity:0 o fuera de pantalla; un padre de tamaño cero con overflow hidden no reduce la caja del hijo.

## TC-DIS-001 — escribir en cuanto el campo se habilita

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/disabled-input.spec.ts`
- **Objetivo:** Esperar a que un elemento se habilite
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el botón de habilitar; rellenar el campo; Tab
- **Resultado esperado:** Estado "Value changed to: hello"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-DIS-001.png)
- **Observaciones:** —

## TC-DTB-001 — la celda de CPU de Chrome coincide con la etiqueta amarilla

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/dynamic-table.spec.ts`
- **Objetivo:** Leer un valor de una tabla con diseño cambiante
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Encontrar la columna CPU y la fila Chrome; comparar con la etiqueta
- **Resultado esperado:** Los valores son iguales
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-DTB-001.png)
- **Observaciones:** —

## TC-DTB-002 — los valores siguen siendo coherentes tras recargar

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/dynamic-table.spec.ts`
- **Objetivo:** Repetir la comparación con diseños mezclados
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Comparar; recargar; 5 veces
- **Resultado esperado:** Siempre iguales
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-DYN-001 — pulsar el botón sin depender de su ID

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/dynamic-id.spec.ts`
- **Objetivo:** Localizar y pulsar un botón con ID generado
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Abrir /dynamicid; localizar por rol y nombre; pulsar
- **Resultado esperado:** El botón se encuentra y se puede pulsar
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-DYN-001.png)
- **Observaciones:** —

## TC-DYN-002 — el ID cambia entre cargas

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/dynamic-id.spec.ts`
- **Objetivo:** Confirmar que el ID no es un localizador estable
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Leer el ID; recargar; leerlo otra vez
- **Resultado esperado:** Los dos ID son distintos
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-FRM-001 — pulsar todos los botones del frame externo

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/frames.spec.ts`
- **Objetivo:** Trabajar dentro de un iframe
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar cuatro botones con cuatro estrategias de localización
- **Resultado esperado:** El texto de resultado sigue cada clic
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-FRM-001.png)
- **Observaciones:** —

## TC-FRM-002 — pulsar todos los botones del frame anidado

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/frames.spec.ts`
- **Objetivo:** Trabajar dentro de un iframe anidado
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Los mismos cuatro botones en el frame interno
- **Resultado esperado:** El resultado interno se actualiza
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-FRM-002.png)
- **Observaciones:** —

## TC-GEO-001 — las coordenadas se muestran cuando se concede el permiso

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/geolocation.spec.ts`
- **Objetivo:** Gestionar el permiso de geolocalización
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** 48.858844, 2.294351 (emulado)
- **Pasos:** Pulsar Request Location
- **Resultado esperado:** "48.858844, 2.294351"
- **Resultado obtenido:** Error: expect(locator).toHaveText(expected) failed — recibido "unavailable"
- **Estado:** Fallido (BUG-005)
- **Evidencia:** [captura de pantalla](../evidence/TC-GEO-001.png)
- **Observaciones:** —

## TC-GEO-002 — "unavailable" cuando se deniega el permiso

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/geolocation.spec.ts`
- **Objetivo:** Gestionar la denegación
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Hacer que la API devuelva PERMISSION_DENIED; pulsar Request Location
- **Resultado esperado:** "unavailable"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** La denegación se simula sustituyendo getCurrentPosition: los navegadores difieren ante un aviso sin respuesta.

## TC-GEO-003 — la lógica de geolocalización funciona en un contexto seguro

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/extended/secure-context.spec.ts`
- **Objetivo:** Aislar la causa del BUG-005
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Conceder el permiso; pulsar Request Location
- **Resultado esperado:** "48.858844, 2.294351"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-GEO-003.png)
- **Observaciones:** Control de diagnóstico: no refleja lo que obtiene un visitante real.

## TC-HID-001 — el botón verde no se puede pulsar dos veces

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/hidden-layers.spec.ts`
- **Objetivo:** Una capa superpuesta debe bloquear el segundo clic en el botón verde
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el verde; intentar pulsar el verde otra vez
- **Resultado esperado:** La capa del botón azul intercepta el segundo clic
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-HID-001.png)
- **Observaciones:** —

## TC-HID-002 — un clic sintético en el botón cubierto muestra el aviso de la aplicación

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/core/hidden-layers.spec.ts`
- **Objetivo:** Caracterizar qué ocurre cuando una herramienta ignora la superposición
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el verde; disparar un clic por DOM en el verde
- **Resultado esperado:** Aparece el aviso "User can not click green button..."
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** Comportamiento intencional del desafío, no es un defecto.

## TC-LOAD-001 — esperar una página lenta y pulsar su botón

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/load-delay.spec.ts`
- **Objetivo:** Sincronizar con un retraso de carga en el servidor
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Abrir la Home; pulsar el enlace Load Delay; pulsar el botón
- **Resultado esperado:** La página carga y el botón se puede pulsar
- **Resultado obtenido:** Página utilizable tras 5.5 s
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-LOAD-001.png)
- **Observaciones:** —

## TC-MOV-001 — se cuentan dos clics en "Click me"

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/mouse-over.spec.ts`
- **Objetivo:** Interactuar con un elemento que se sustituye al pasar el ratón
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el enlace dos veces
- **Resultado esperado:** El contador muestra 2
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-MOV-001.png)
- **Observaciones:** —

## TC-MOV-002 — se cuentan dos clics en "Link Button"

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/mouse-over.spec.ts`
- **Objetivo:** Interactuar con un elemento que se sustituye al pasar el ratón
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el enlace dos veces
- **Resultado esperado:** El contador muestra 2
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-MOV-002.png)
- **Observaciones:** —

## TC-NAV-001 — todos los desafíos enlazados en la Home cargan

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/smoke/navigation.spec.ts`
- **Objetivo:** Disponibilidad de todos los desafíos
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Recoger los enlaces de los desafíos; solicitar cada uno
- **Resultado esperado:** 29 enlaces, cada uno con HTTP 200 y título
- **Resultado obtenido:** 29 enlaces de desafíos
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-NAV-002 — una ruta inexistente devuelve 404

- **Prioridad:** P3
- **Funcionalidad / spec:** `tests/smoke/navigation.spec.ts`
- **Objetivo:** Gestión de errores para una página inexistente
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Solicitar /doesnotexist
- **Resultado esperado:** HTTP 404
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-NAV-003 — la página Resources es accesible desde la barra de navegación

- **Prioridad:** P3
- **Funcionalidad / spec:** `tests/smoke/navigation.spec.ts`
- **Objetivo:** Navegación secundaria
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Abrir la Home; pulsar Resources
- **Resultado esperado:** Página Resources con su título
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-NBS-001 — el XPath necesita el espacio de no separación

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/non-breaking-space.spec.ts`
- **Objetivo:** Gestionar U+00A0 en selectores de texto
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** "My Button" con U+0020 y U+00A0
- **Pasos:** Contar las coincidencias del XPath con cada espacio; pulsar la encontrada
- **Resultado esperado:** 0 coincidencias con U+0020, 1 con U+00A0
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-NBS-001.png)
- **Observaciones:** —

## TC-OVL-001 — desplazar el campo cubierto hasta dejarlo libre y escribir

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/overlapped-element.spec.ts`
- **Objetivo:** Escribir en un campo superpuesto
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** QA Engineer
- **Pasos:** Desplazar el campo Name hasta la parte superior de su contenedor; escribir
- **Resultado esperado:** El campo queda descubierto y conserva el valor
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-OVL-001.png)
- **Observaciones:** —

## TC-OVL-002 — lo escrito con el campo cubierto se descarta

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/overlapped-element.spec.ts`
- **Objetivo:** Caracterizar el borrado intencional
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** QA Engineer
- **Pasos:** Rellenar el campo sin desplazar
- **Resultado esperado:** La página borra el valor
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** Comportamiento intencional del desafío. fill() no comprueba qué elemento recibe el clic.

## TC-PRG-001 — detener la barra de progreso en el 75%

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/progress-bar.spec.ts`
- **Objetivo:** Reaccionar a un valor que cambia a velocidad aleatoria
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar Start; comprobar en cada fotograma hasta el 75%; pulsar Stop
- **Resultado esperado:** Detenida en el 75% o algo por encima
- **Resultado obtenido:** Se detuvo en 75% (diferencia 0)
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-PRG-001.png)
- **Observaciones:** La velocidad es aleatoria (0-499 ms por paso); la diferencia se registra, no se exige que sea cero.

## TC-PRG-002 — Stop congela el valor

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/progress-bar.spec.ts`
- **Objetivo:** Ningún avance después de Stop
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Start; esperar movimiento; Stop; observar 1,5 s
- **Resultado esperado:** El valor no cambia
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-PRG-003 — estado inicial

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/core/progress-bar.spec.ts`
- **Objetivo:** Valores por defecto antes de interactuar
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Abrir la página
- **Resultado esperado:** 25% y "Result: n/a"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-SCR-001 — desplazar el contenedor y pulsar el botón oculto

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/scrollbars.spec.ts`
- **Objetivo:** Alcanzar un botón fuera del área desplazable visible
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Comprobar que está fuera de la vista; desplazarse hasta él; pulsar
- **Resultado esperado:** El botón entra en la vista y recibe el clic
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-SCR-001.png)
- **Observaciones:** —

## TC-SEL-001 — seleccionar por texto visible

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/select.spec.ts`
- **Objetivo:** Selección única por etiqueta
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** Python
- **Pasos:** Seleccionar
- **Resultado esperado:** "Selected: Python (value: py)"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-SEL-002 — seleccionar por valor

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/select.spec.ts`
- **Objetivo:** Selección única por valor
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** v2.1
- **Pasos:** Seleccionar
- **Resultado esperado:** "Release 2.1"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-SEL-003 — opción con espacio de no separación

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/select.spec.ts`
- **Objetivo:** Seleccionar por etiqueta con U+00A0
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** New\u00a0York
- **Pasos:** Seleccionar
- **Resultado esperado:** valor nyc
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-SEL-004 — seleccionar por patrón

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/extended/select.spec.ts`
- **Objetivo:** Selección basada en regex
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** /3\.0$/
- **Pasos:** Encontrar la opción que coincide; seleccionar su valor
- **Resultado esperado:** valor v3.0, no la beta
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-SEL-005 — añadir y quitar valores en selección múltiple

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/select.spec.ts`
- **Objetivo:** Selección múltiple
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** Red, Blue; frutas preseleccionadas
- **Pasos:** Seleccionar dos colores; cambiar la selección de frutas; vaciar los colores
- **Resultado esperado:** Las etiquetas de estado y el estado general siguen cada cambio
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-SEL-005.png)
- **Observaciones:** —

## TC-SHD-001 — se muestra el GUID generado

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/shadow-dom.spec.ts`
- **Objetivo:** Interactuar dentro de un shadow root
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar generar
- **Resultado esperado:** El campo contiene un GUID
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-SHD-001.png)
- **Observaciones:** —

## TC-SHD-002 — copiar pone el GUID en el portapapeles

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/shadow-dom.spec.ts`
- **Objetivo:** Verificar el contenido del portapapeles
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Generar; copiar; leer el portapapeles
- **Resultado esperado:** El portapapeles coincide con el valor del campo
- **Resultado obtenido:** Error: page errors (secure context: false)
- **Estado:** Fallido (BUG-005)
- **Evidencia:** [captura de pantalla](../evidence/TC-SHD-002.png)
- **Observaciones:** Omitido fuera de Chromium (sin permiso clipboard-read). En http:// la Clipboard API no está definida (contexto inseguro).

## TC-SHD-003 — la copia funciona en un contexto seguro

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/extended/secure-context.spec.ts`
- **Objetivo:** Aislar la causa del BUG-005
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Generar; copiar; leer el portapapeles
- **Resultado esperado:** El portapapeles coincide con el valor del campo
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-SHD-003.png)
- **Observaciones:** Control de diagnóstico: no refleja lo que obtiene un visitante real.

## TC-STC-001 — alcanzar un botón desplazando la página

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/scroll-to-click.spec.ts`
- **Objetivo:** Gestión del desplazamiento: página
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el botón objetivo
- **Resultado esperado:** El botón se pone verde con "Clicked!"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-STC-002 — alcanzar un botón desplazando un contenedor

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/scroll-to-click.spec.ts`
- **Objetivo:** Gestión del desplazamiento: contenedor
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el botón objetivo
- **Resultado esperado:** El botón se pone verde con "Clicked!"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-STC-003 — alcanzar un botón con desplazamiento anidado

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/scroll-to-click.spec.ts`
- **Objetivo:** Gestión del desplazamiento: anidado
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar el botón objetivo
- **Resultado esperado:** El botón se pone verde con "Clicked!"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-STC-004 — mostrar un botón pasando el ratón por su fila

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/scroll-to-click.spec.ts`
- **Objetivo:** Control que aparece con hover
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pasar el ratón por la fila; pulsar el botón
- **Resultado esperado:** "Clicked!"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-STC-005 — los cuatro objetivos completan el desafío

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/scroll-to-click.spec.ts`
- **Objetivo:** Contador de progreso de extremo a extremo
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar los cuatro
- **Resultado esperado:** "All buttons clicked!"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-STC-005.png)
- **Observaciones:** —

## TC-TXT-001 — el botón toma el nombre escrito

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/text-input.spec.ts`
- **Objetivo:** La escritura debe disparar los eventos que escucha la aplicación
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** QA Automation
- **Pasos:** Rellenar el campo; pulsar el botón
- **Resultado esperado:** El texto del botón es igual a lo escrito
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-TXT-001.png)
- **Observaciones:** —

## TC-TXT-002 — una entrada vacía conserva el nombre original

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/text-input.spec.ts`
- **Objetivo:** Validación de valor vacío
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** texto vacío
- **Pasos:** Escribir un valor, borrarlo, pulsar el botón
- **Resultado esperado:** Se conserva el texto original del botón
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-TXT-003 — los valores inusuales se aplican como texto literal, uno tras otro

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/core/text-input.spec.ts`
- **Objetivo:** Unicode, caracteres de marcado, texto largo y actualizaciones repetidas
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** acentos/emoji, <b>etiquetas</b>, 300 caracteres
- **Pasos:** Para cada valor: rellenar y pulsar
- **Resultado esperado:** El texto del botón es igual a cada valor, literalmente
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-UPL-001 — adjuntar un archivo con Browse files

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** Subida mediante el selector de archivos
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** sample.txt
- **Pasos:** Pulsar Browse files; elegir el archivo
- **Resultado esperado:** Archivo listado; "1 file(s) selected"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-UPL-001.png)
- **Observaciones:** —

## TC-UPL-002 — adjuntar un archivo arrastrando y soltando

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** Subida arrastrando y soltando
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** sample.txt
- **Pasos:** Soltar el archivo en el área de subida
- **Resultado esperado:** Archivo listado; "1 file(s) selected"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-UPL-002.png)
- **Observaciones:** —

## TC-UPL-003 — quitar un archivo adjunto

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** Deshacer una selección
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** sample.txt
- **Pasos:** Adjuntar; pulsar el icono de quitar
- **Resultado esperado:** El archivo deja de aparecer
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-UPL-004 — arrastrar y soltar rechaza un tipo de archivo no admitido

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** Aplicar la regla mostrada en pantalla para un tipo no admitido
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** tool.exe, 10 bytes
- **Pasos:** Soltar el archivo inválido y luego un archivo de control válido
- **Resultado esperado:** Solo aparece el archivo de control (la página indica: PDF, DOCX, PPTX, TXT, XLSX; 15MB)
- **Resultado obtenido:** Error: expect(locator).toHaveCount(expected) failed — recibido 1
- **Estado:** Fallido (BUG-003)
- **Evidencia:** [captura de pantalla](../evidence/TC-UPL-004.png)
- **Observaciones:** El archivo de control soltado después demuestra que el primero ya se procesó; por eso no hay espera fija.

## TC-UPL-005 — arrastrar y soltar rechaza un archivo de más de 15MB

- **Prioridad:** P2
- **Funcionalidad / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** Aplicar la regla mostrada en pantalla para archivos de más de 15MB
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** big.pdf, 16777216 bytes
- **Pasos:** Soltar el archivo inválido y luego un archivo de control válido
- **Resultado esperado:** Solo aparece el archivo de control (la página indica: PDF, DOCX, PPTX, TXT, XLSX; 15MB)
- **Resultado obtenido:** Error: expect(locator).toHaveCount(expected) failed — recibido 1
- **Estado:** Fallido (BUG-004)
- **Evidencia:** [captura de pantalla](../evidence/TC-UPL-005.png)
- **Observaciones:** El archivo de control soltado después demuestra que el primero ya se procesó; por eso no hay espera fija.

## TC-UPL-006 — adjuntar varios archivos a la vez

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** El selector permite varios archivos
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** a.txt, b.pdf
- **Pasos:** Browse files; elegir dos archivos
- **Resultado esperado:** Ambos listados; "2 file(s) selected"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-VIS-001 — los ocho botones empiezan visibles

- **Prioridad:** P1
- **Funcionalidad / spec:** `tests/core/visibility.spec.ts`
- **Objetivo:** Línea base antes de ocultar
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Abrir la página
- **Resultado esperado:** Ocho botones visibles
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** Resultado de la aserción en el informe HTML
- **Observaciones:** —

## TC-VIS-002 — cada técnica de ocultación se detecta tras Hide

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/visibility.spec.ts`
- **Objetivo:** Distinguir siete formas de ocultar un elemento
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Pulsar Hide; comprobar cada botón
- **Resultado esperado:** Removed: eliminado; Zero Width: ancho 0; Overlapped: cubierto; Opacity 0; visibility/display ocultos; Offscreen: fuera del viewport
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-VIS-002.png)
- **Observaciones:** —

## TC-VTX-001 — encontrar el texto de bienvenida pese al marcado y los espacios

- **Prioridad:** P0
- **Funcionalidad / spec:** `tests/core/verify-text.spec.ts`
- **Objetivo:** Comparar el texto renderizado, no el texto bruto del DOM
- **Precondiciones:** Página del desafío accesible; contexto de navegador nuevo.
- **Datos de prueba:** —
- **Pasos:** Leer el texto del panel azul
- **Resultado esperado:** "Welcome UserName!"
- **Resultado obtenido:** Según lo esperado
- **Estado:** Aprobado
- **Evidencia:** [captura de pantalla](../evidence/TC-VTX-001.png)
- **Observaciones:** —
