# Informes de defectos

[English](../bug-reports.md) · [Português](../pt-BR/bug-reports.md) · **Español**

Objetivo: http://uitestingplayground.com/ (un sitio público para practicar automatización). El comportamiento intencional de los desafíos **no** se informa aquí.

**Entorno:** Ubuntu 22.04 · Playwright 1.66.0 · Chromium, Firefox y WebKit (headless).

| ID | Título | Página | Severidad | Prioridad | Estado |
|---|---|---|---|---|---|
| BUG-005 | Sin HTTPS válido: los desafíos Geolocation y Clipboard no se pueden completar | /geolocation, /shadowdom | Alta | P1 | Abierto, comunicado a los mantenedores en la [#18](https://github.com/Inflectra/ui-test-automation-playground/issues/18) |
| BUG-003 | Arrastrar y soltar acepta tipos de archivo no admitidos | /upload | Media | P2 | Abierto, comunicado a los mantenedores en la [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19) |
| BUG-004 | Arrastrar y soltar acepta archivos que superan el límite de 15MB | /upload | Media | P2 | Abierto, comunicado a los mantenedores en la [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19) |
| BUG-001 | El nombre de usuario se representa como HTML | /sampleapp | Baja | P2 | Abierto, comunicado a los mantenedores en la [#20](https://github.com/Inflectra/ui-test-automation-playground/issues/20) |
| BUG-002 | Campo con contenteditable sin nombre accesible | /clearinput | Baja | P3 | Abierto, comunicado a los mantenedores en la [#21](https://github.com/Inflectra/ui-test-automation-playground/issues/21) |

---

## BUG-005 — Sin HTTPS válido: los desafíos Geolocation y Clipboard no se pueden completar

- **Issue en el repositorio del sitio:** [#18](https://github.com/Inflectra/ui-test-automation-playground/issues/18)

- **Páginas afectadas:** Geo Location, Shadow DOM (causa a nivel de despliegue)
- **Descripción:** El sitio se sirve por HTTP simple. HTTPS presenta un certificado emitido para `*.azurewebsites.net`, no para `uitestingplayground.com`. Los navegadores solo ofrecen la geolocalización y la Clipboard API en contextos seguros.
- **Precondiciones:** Un navegador actual con la configuración predeterminada.
- **Pasos (A):** 1. Abrir http://uitestingplayground.com/geolocation 2. Pulsar *Request Location* y conceder el permiso.
- **Pasos (B):** 1. Abrir http://uitestingplayground.com/shadowdom 2. Pulsar el botón del engranaje y luego el de copiar.
- **Resultado esperado:** (A) Se muestran las coordenadas, como describe el escenario de la página. (B) El GUID se copia al portapapeles.
- **Resultado actual:** (A) "Location: unavailable". El error del navegador es "Only secure origins are allowed". (B) Error en el script de la página: `navigator.clipboard` no está definido; no se copia nada.
- **Severidad — Alta:** ningún visitante puede alcanzar el objetivo declarado de dos desafíos. No se probó pérdida de datos ni exposición de seguridad.
- **Evidencias:** [TC-GEO-001](../evidence/TC-GEO-001.png), [TC-SHD-002](../evidence/TC-SHD-002.png). Los casos de control [TC-GEO-003](../evidence/TC-GEO-003.png) y [TC-SHD-003](../evidence/TC-SHD-003.png) pasan cuando se obliga a Chromium a tratar el origen como seguro, lo que demuestra que la lógica de la página funciona.
- **Corrección sugerida:** asociar un certificado al dominio propio y redirigir HTTP a HTTPS.

## BUG-003 — Arrastrar y soltar acepta tipos de archivo no admitidos

- **Issue en el repositorio del sitio:** [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19)

- **Página afectada:** File Upload
- **Descripción:** El área de subida indica "Supported files: .PDF, .DOCX, .PPTX, .TXT, .XLSX". El manejador de "soltar" añade cualquier archivo.
- **Pasos:** 1. Abrir /upload 2. Arrastrar un archivo `.exe` al área de subida.
- **Resultado esperado:** El archivo se rechaza, idealmente con un mensaje.
- **Resultado actual:** `tool.exe` aparece como adjunto.
- **Severidad — Media:** no se aplica una regla de validación declarada. El impacto aquí es limitado: el componente solo guarda los archivos en el estado de la página; no se observó ninguna subida a un servidor.
- **Evidencia:** [TC-UPL-004](../evidence/TC-UPL-004.png)
- **Nota:** *Browse files* depende del atributo `accept`, que solo filtra el diálogo del sistema operativo (inspección de código, no probado).

## BUG-004 — Arrastrar y soltar acepta archivos que superan el límite de 15MB

- **Issue en el repositorio del sitio:** [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19)

- **Página afectada:** File Upload
- **Descripción:** El área de subida indica "Limit 15MB per file". No se comprueba el tamaño.
- **Pasos:** 1. Abrir /upload 2. Arrastrar un `.pdf` de 16 MB al área de subida.
- **Resultado esperado:** El archivo se rechaza.
- **Resultado actual:** `big.pdf` aparece como adjunto.
- **Severidad — Media:** mismo razonamiento que el BUG-003.
- **Evidencia:** [TC-UPL-005](../evidence/TC-UPL-005.png)

## BUG-001 — El nombre de usuario se representa como HTML

- **Issue en el repositorio del sitio:** [#20](https://github.com/Inflectra/ui-test-automation-playground/issues/20)

- **Página afectada:** Sample App
- **Precondiciones:** Sin sesión iniciada.
- **Pasos:** 1. Usuario `<b>qa</b>`, contraseña `pwd` 2. Pulsar *Log In*.
- **Resultado esperado:** `Welcome, <b>qa</b>!` se muestra literalmente.
- **Resultado actual:** "Welcome, **qa**!" — se crea un elemento `<b>` (`innerHTML` con la entrada sin escapar).
- **Severidad — Baja:** solo afecta a quien lo escribe. El valor no se guarda, no se envía ni se toma de la URL, así que, según lo observado, no afecta a otros usuarios. Solo se usó marcado inofensivo.
- **Evidencia:** [TC-APP-008](../evidence/TC-APP-008.png)
- **Corrección sugerida:** usar `textContent`.

## BUG-002 — Campo con contenteditable sin nombre accesible

- **Issue en el repositorio del sitio:** [#21](https://github.com/Inflectra/ui-test-automation-playground/issues/21)

- **Página afectada:** Clear Input
- **Descripción:** `<label for="clearContentEditable">` apunta a un `div`, que no es un elemento etiquetable (WCAG 2.1, 4.1.2).
- **Pasos:** 1. Abrir /clearinput 2. Inspeccionar las propiedades de accesibilidad del último campo.
- **Resultado esperado:** Nombre "Content Editable Div".
- **Resultado actual:** Nombre vacío.
- **Severidad — Baja:** afecta a los usuarios de tecnologías de apoyo en una página de práctica.
- **Evidencia:** [TC-CLR-003](../evidence/TC-CLR-003.png)
- **Corrección sugerida:** `role="textbox"` con `aria-labelledby`.

---

## Observaciones (no registradas como defectos)

- Sample App acepta un nombre de usuario solo con espacios. Esto cumple la regla declarada ("no vacío"); recortar los espacios sería una mejora (`TC-APP-007`).
- Erratas en los textos de las páginas: "it's Name" (botón de Text Input), "It's class name" (Animated Button), "differnce" (Progress Bar), "successfull" (Sample App).
