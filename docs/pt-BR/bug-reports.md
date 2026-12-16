# Bug reports

[English](../bug-reports.md) · **Português** · [Español](../es/bug-reports.md)

Alvo: http://uitestingplayground.com/ (um site público para praticar automação). Comportamentos intencionais dos desafios **não** são reportados aqui.

**Ambiente:** Ubuntu 22.04 · Playwright 1.66.0 · Chromium, Firefox e WebKit (headless).

| ID | Título | Página | Severidade | Prioridade | Status |
|---|---|---|---|---|---|
| BUG-005 | Sem HTTPS válido: os desafios Geolocation e Clipboard não podem ser concluídos | /geolocation, /shadowdom | Alta | P1 | Aberto, reportado aos mantenedores na [#18](https://github.com/Inflectra/ui-test-automation-playground/issues/18) |
| BUG-003 | Arrastar e soltar aceita tipos de arquivo não suportados | /upload | Média | P2 | Aberto, reportado aos mantenedores na [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19) |
| BUG-004 | Arrastar e soltar aceita arquivos acima do limite de 15MB | /upload | Média | P2 | Aberto, reportado aos mantenedores na [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19) |
| BUG-001 | O nome de usuário é renderizado como HTML | /sampleapp | Baixa | P2 | Aberto, reportado aos mantenedores na [#20](https://github.com/Inflectra/ui-test-automation-playground/issues/20) |
| BUG-002 | Campo com contenteditable sem nome acessível | /clearinput | Baixa | P3 | Aberto, reportado aos mantenedores na [#21](https://github.com/Inflectra/ui-test-automation-playground/issues/21) |

---

## BUG-005 — Sem HTTPS válido: os desafios Geolocation e Clipboard não podem ser concluídos

- **Issue no repositório do site:** [#18](https://github.com/Inflectra/ui-test-automation-playground/issues/18)

- **Páginas afetadas:** Geo Location, Shadow DOM (causa no nível da implantação)
- **Descrição:** O site é servido por HTTP simples. O HTTPS apresenta um certificado emitido para `*.azurewebsites.net`, e não para `uitestingplayground.com`. Os navegadores só disponibilizam a geolocalização e a Clipboard API em contextos seguros.
- **Pré-condições:** Um navegador atual, com configurações padrão.
- **Passos (A):** 1. Abrir http://uitestingplayground.com/geolocation 2. Clicar em *Request Location* e permitir o acesso.
- **Passos (B):** 1. Abrir http://uitestingplayground.com/shadowdom 2. Clicar no botão de engrenagem e depois no botão de copiar.
- **Resultado esperado:** (A) As coordenadas são exibidas, como descreve o cenário da página. (B) O GUID é copiado para a área de transferência.
- **Resultado atual:** (A) "Location: unavailable". O erro do navegador é "Only secure origins are allowed". (B) Erro no script da página: `navigator.clipboard` é indefinido; nada é copiado.
- **Severidade — Alta:** o objetivo declarado de dois desafios é inalcançável para qualquer visitante. Não foram testadas perda de dados nem exposição de segurança.
- **Evidências:** [TC-GEO-001](../evidence/TC-GEO-001.png), [TC-SHD-002](../evidence/TC-SHD-002.png). Os casos de controle [TC-GEO-003](../evidence/TC-GEO-003.png) e [TC-SHD-003](../evidence/TC-SHD-003.png) passam quando o Chromium é forçado a tratar a origem como segura, o que mostra que a lógica da página funciona.
- **Correção sugerida:** vincular um certificado ao domínio próprio e redirecionar HTTP para HTTPS.

## BUG-003 — Arrastar e soltar aceita tipos de arquivo não suportados

- **Issue no repositório do site:** [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19)

- **Página afetada:** File Upload
- **Descrição:** A área de upload informa "Supported files: .PDF, .DOCX, .PPTX, .TXT, .XLSX". O tratamento do "soltar" adiciona qualquer arquivo.
- **Passos:** 1. Abrir /upload 2. Arrastar um arquivo `.exe` para a área de upload.
- **Resultado esperado:** O arquivo é rejeitado, de preferência com uma mensagem.
- **Resultado atual:** `tool.exe` aparece como anexado.
- **Severidade — Média:** uma regra de validação declarada não é aplicada. O impacto aqui é limitado: o componente só guarda os arquivos no estado da página; não foi observado envio a servidor.
- **Evidência:** [TC-UPL-004](../evidence/TC-UPL-004.png)
- **Observação:** o *Browse files* depende do atributo `accept`, que só filtra a janela do sistema operacional (inspeção de código, não testado).

## BUG-004 — Arrastar e soltar aceita arquivos acima do limite de 15MB

- **Issue no repositório do site:** [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19)

- **Página afetada:** File Upload
- **Descrição:** A área de upload informa "Limit 15MB per file". Nenhuma verificação de tamanho é feita.
- **Passos:** 1. Abrir /upload 2. Arrastar um `.pdf` de 16 MB para a área de upload.
- **Resultado esperado:** O arquivo é rejeitado.
- **Resultado atual:** `big.pdf` aparece como anexado.
- **Severidade — Média:** mesmo raciocínio do BUG-003.
- **Evidência:** [TC-UPL-005](../evidence/TC-UPL-005.png)

## BUG-001 — O nome de usuário é renderizado como HTML

- **Issue no repositório do site:** [#20](https://github.com/Inflectra/ui-test-automation-playground/issues/20)

- **Página afetada:** Sample App
- **Pré-condições:** Usuário deslogado.
- **Passos:** 1. Usuário `<b>qa</b>`, senha `pwd` 2. Clicar em *Log In*.
- **Resultado esperado:** `Welcome, <b>qa</b>!` exibido literalmente.
- **Resultado atual:** "Welcome, **qa**!" — um elemento `<b>` é criado (`innerHTML` com entrada sem escape).
- **Severidade — Baixa:** só afeta quem digitou. O valor não é armazenado, enviado nem lido da URL, então, pelo observado, nenhum outro usuário é afetado. Só foi usada marcação inofensiva.
- **Evidência:** [TC-APP-008](../evidence/TC-APP-008.png)
- **Correção sugerida:** usar `textContent`.

## BUG-002 — Campo com contenteditable sem nome acessível

- **Issue no repositório do site:** [#21](https://github.com/Inflectra/ui-test-automation-playground/issues/21)

- **Página afetada:** Clear Input
- **Descrição:** `<label for="clearContentEditable">` aponta para uma `div`, que não é um elemento rotulável (WCAG 2.1, 4.1.2).
- **Passos:** 1. Abrir /clearinput 2. Inspecionar as propriedades de acessibilidade do último campo.
- **Resultado esperado:** Nome "Content Editable Div".
- **Resultado atual:** Nome vazio.
- **Severidade — Baixa:** afeta usuários de tecnologias assistivas em uma página de prática.
- **Evidência:** [TC-CLR-003](../evidence/TC-CLR-003.png)
- **Correção sugerida:** `role="textbox"` com `aria-labelledby`.

---

## Observações (não registradas como defeitos)

- O Sample App aceita um nome de usuário só com espaços. Isso corresponde à regra declarada ("não vazio"); remover os espaços seria uma melhoria (`TC-APP-007`).
- Erros de digitação nos textos das páginas: "it's Name" (botão do Text Input), "It's class name" (Animated Button), "differnce" (Progress Bar), "successfull" (Sample App).
