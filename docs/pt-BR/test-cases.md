# Casos de teste

[English](../test-cases.md) · **Português** · [Español](../es/test-cases.md)

> Gerado por `npm run metrics` a partir dos metadados dos testes e da última execução no Chromium. Não edite à mão.

## TC-AJAX-001 — o rótulo aparece após a resposta AJAX e pode ser clicado

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/ajax-data.spec.ts`
- **Objetivo:** Sincronizar com uma requisição assíncrona
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no botão de disparo; aguardar o rótulo; clicar nele
- **Resultado esperado:** Rótulo "Data loaded with AJAX get request."
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-AJAX-001.png)
- **Observações:** —

## TC-AJAX-002 — o spinner fica visível apenas enquanto a requisição está pendente

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/ajax-data.spec.ts`
- **Objetivo:** O indicador de carregamento reflete o estado da requisição
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Verificar o spinner antes do clique, durante e após a resposta
- **Resultado esperado:** Oculto, visível, oculto
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-AJAX-003 — dois cliques geram dois rótulos

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/core/ajax-data.spec.ts`
- **Objetivo:** Caracterizar disparos repetidos
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no botão duas vezes; aguardar
- **Resultado esperado:** Um rótulo por requisição
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-ALR-001 — o alerta é exibido e fechado

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/alerts.spec.ts`
- **Objetivo:** Tratar um alerta nativo
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar em Alert; aceitar
- **Resultado esperado:** Texto do alerta começa com "Today is a working day."
- **Resultado obtido:** Diálogo: Today is a working day. Or less likely a holiday.
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-ALR-002 — confirm aceito gera "Yes"

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/alerts.spec.ts`
- **Objetivo:** Tratar um diálogo de confirmação e o alerta posterior
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar em Confirm; aceitar
- **Resultado esperado:** Alerta posterior "Yes"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-ALR-003 — confirm recusado gera "No"

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/alerts.spec.ts`
- **Objetivo:** Tratar um diálogo de confirmação e o alerta posterior
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar em Confirm; recusar
- **Resultado esperado:** Alerta posterior "No"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-ALR-004 — prompt respondido

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/alerts.spec.ts`
- **Objetivo:** Tratar um diálogo prompt
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** dogs
- **Passos:** Clicar em Prompt; responder
- **Resultado esperado:** Alerta posterior "User value: dogs"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-ALR-005 — prompt recusado

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/alerts.spec.ts`
- **Objetivo:** Tratar um diálogo prompt
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** recusar
- **Passos:** Clicar em Prompt; responder
- **Resultado esperado:** Alerta posterior "User value: no answer"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-ANI-001 — clicar no alvo somente após o fim da animação

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/animation.spec.ts`
- **Objetivo:** Sincronizar com uma animação CSS
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Start Animation; aguardar "Animation done"; clicar em Moving Target
- **Resultado esperado:** A classe informada não contém 'spin'
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-ANI-001.png)
- **Observações:** —

## TC-APP-001 — login válido

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Login com credenciais válidas
- **Pré-condições:** Página do Sample App sem usuário logado.
- **Dados de teste:** usuário "qa.engineer", senha "pwd"
- **Passos:** Preencher os dois campos; clicar em Log In
- **Resultado esperado:** Mensagem de boas-vindas e botão Log Out
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-APP-001.png)
- **Observações:** —

## TC-APP-002 — logout encerra a sessão

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Logout
- **Pré-condições:** Página do Sample App sem usuário logado.
- **Dados de teste:** usuário "qa", senha "pwd"
- **Passos:** Fazer login; clicar em Log Out
- **Resultado esperado:** "User logged out." e campos vazios
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-APP-003 — login rejeitado: senha errada

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Rejeitar senha errada
- **Pré-condições:** Página do Sample App sem usuário logado.
- **Dados de teste:** usuário "qa", senha "wrong"
- **Passos:** Preencher; clicar em Log In
- **Resultado esperado:** "Invalid username/password"; o botão continua Log In
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-APP-004 — login rejeitado: usuário vazio

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Rejeitar usuário vazio
- **Pré-condições:** Página do Sample App sem usuário logado.
- **Dados de teste:** usuário "", senha "pwd"
- **Passos:** Preencher; clicar em Log In
- **Resultado esperado:** "Invalid username/password"; o botão continua Log In
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-APP-005 — login rejeitado: ambos os campos vazios

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Rejeitar ambos os campos vazios
- **Pré-condições:** Página do Sample App sem usuário logado.
- **Dados de teste:** usuário "", senha ""
- **Passos:** Preencher; clicar em Log In
- **Resultado esperado:** "Invalid username/password"; o botão continua Log In
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-APP-006 — login rejeitado: a senha diferencia maiúsculas

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Rejeitar senha com maiúsculas diferentes
- **Pré-condições:** Página do Sample App sem usuário logado.
- **Dados de teste:** usuário "qa", senha "PWD"
- **Passos:** Preencher; clicar em Log In
- **Resultado esperado:** "Invalid username/password"; o botão continua Log In
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-APP-007 — usuário só com espaços é aceito

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Caracterizar entrada só com espaços
- **Pré-condições:** Página do Sample App sem usuário logado.
- **Dados de teste:** usuário "   ", senha "pwd"
- **Passos:** Preencher; clicar em Log In
- **Resultado esperado:** O login funciona (a página só exige nome não vazio)
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-APP-007.png)
- **Observações:** Sugestão de melhoria (remover espaços). Não registrado como defeito: corresponde à regra declarada.

## TC-APP-008 — o nome de usuário é exibido como texto, não interpretado como HTML

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Codificação da saída de dados do usuário
- **Pré-condições:** Página do Sample App sem usuário logado.
- **Dados de teste:** <b>qa</b>
- **Passos:** Fazer login com marcação HTML como nome de usuário
- **Resultado esperado:** A marcação aparece literalmente; nenhum elemento é criado
- **Resultado obtido:** Error: expect(locator).toHaveCount(expected) failed — recebido 1
- **Status:** Reprovado (BUG-001)
- **Evidência:** [captura de tela](../evidence/TC-APP-008.png)
- **Observações:** —

## TC-APP-009 — os IDs dos campos são dinâmicos

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Confirmar que os IDs não servem como localizadores
- **Pré-condições:** Página do Sample App sem usuário logado.
- **Dados de teste:** —
- **Passos:** Ler o ID; recarregar; comparar
- **Resultado esperado:** Os IDs são diferentes
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-APP-010 — transições de estado: inválido, válido, logout, válido de novo

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** O estado da sessão é consistente em um ciclo completo
- **Pré-condições:** Página do Sample App sem usuário logado.
- **Dados de teste:** qa / wrong, depois qa / pwd duas vezes
- **Passos:** Falhar um login; fazer login; fazer logout; fazer login de novo
- **Resultado esperado:** Cada etapa mostra o status e o rótulo do botão correspondentes
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-APP-011 — login usando apenas o teclado

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/core/sample-app.spec.ts`
- **Objetivo:** Operabilidade por teclado (WCAG 2.1.1)
- **Pré-condições:** Página do Sample App sem usuário logado.
- **Dados de teste:** qa / pwd
- **Passos:** Focar o usuário; digitar; Tab; digitar; Tab; Enter
- **Resultado esperado:** Ordem de foco: nome, senha, botão; o login funciona
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-AWT-001 — espera automática em um botão temporariamente não acionável

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/auto-wait.spec.ts`
- **Objetivo:** Confiar nas verificações de acionabilidade em vez de esperas fixas
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** as cinco propriedades desmarcadas, 3 s
- **Passos:** Escolher o tipo; desmarcar todas as opções; Apply 3s; interagir
- **Resultado esperado:** Status "Target clicked."
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-AWT-001.png)
- **Observações:** —

## TC-AWT-002 — espera automática em um input temporariamente não acionável

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/auto-wait.spec.ts`
- **Objetivo:** Confiar nas verificações de acionabilidade em vez de esperas fixas
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** as cinco propriedades desmarcadas, 3 s
- **Passos:** Escolher o tipo; desmarcar todas as opções; Apply 3s; interagir
- **Resultado esperado:** Status "Text: hello"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-AWT-002.png)
- **Observações:** —

## TC-AWT-003 — espera automática em um textarea temporariamente não acionável

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/auto-wait.spec.ts`
- **Objetivo:** Confiar nas verificações de acionabilidade em vez de esperas fixas
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** as cinco propriedades desmarcadas, 3 s
- **Passos:** Escolher o tipo; desmarcar todas as opções; Apply 3s; interagir
- **Resultado esperado:** Status "Text: hello"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-AWT-003.png)
- **Observações:** —

## TC-AWT-004 — espera automática em um select temporariamente não acionável

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/auto-wait.spec.ts`
- **Objetivo:** Confiar nas verificações de acionabilidade em vez de esperas fixas
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** as cinco propriedades desmarcadas, 3 s
- **Passos:** Escolher o tipo; desmarcar todas as opções; Apply 3s; interagir
- **Resultado esperado:** Status "Selected: Item 2"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-AWT-004.png)
- **Observações:** —

## TC-AWT-005 — espera automática em um label temporariamente não acionável

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/auto-wait.spec.ts`
- **Objetivo:** Confiar nas verificações de acionabilidade em vez de esperas fixas
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** as cinco propriedades desmarcadas, 3 s
- **Passos:** Escolher o tipo; desmarcar todas as opções; Apply 3s; interagir
- **Resultado esperado:** Status "Target clicked."
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-AWT-005.png)
- **Observações:** —

## TC-CLK-001 — um clique físico do mouse deixa o botão verde

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/click.spec.ts`
- **Objetivo:** Clicar em um botão que exige coordenadas reais do ponteiro
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no botão com o mouse
- **Resultado esperado:** O botão recebe a classe btn-success
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-CLK-001.png)
- **Observações:** —

## TC-CLK-002 — um evento de clique via DOM é ignorado

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/click.spec.ts`
- **Objetivo:** Caracterizar o filtro intencional contra cliques sintéticos
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Disparar um evento de clique via DOM
- **Resultado esperado:** O botão continua btn-primary
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** Comportamento intencional do desafio.

## TC-CLR-001 — clear() esvazia os nove campos

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/clear-input.spec.ts`
- **Objetivo:** Limpar diferentes tipos de campo
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Limpar cada campo
- **Resultado esperado:** "All fields are cleared!"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-CLR-001.png)
- **Observações:** —

## TC-CLR-002 — selecionar tudo e apagar pelo teclado esvazia um campo

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/extended/clear-input.spec.ts`
- **Objetivo:** Limpar pelo teclado
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Focar; Ctrl+A; Delete
- **Resultado esperado:** Campo vazio, restam 8
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-CLR-003 — a área editável tem nome acessível

- **Prioridade:** P3
- **Funcionalidade / spec:** `tests/extended/clear-input.spec.ts`
- **Objetivo:** Todo controle de formulário tem rótulo programático (WCAG 4.1.2)
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Ler o nome acessível da div contenteditable
- **Resultado esperado:** "Content Editable Div"
- **Resultado obtido:** Error: expect(locator).toHaveAccessibleName(expected) failed — recebido ""
- **Status:** Reprovado (BUG-002)
- **Evidência:** [captura de tela](../evidence/TC-CLR-003.png)
- **Observações:** —

## TC-CLS-001 — clicar no botão primário e aceitar o alerta

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/class-attribute.spec.ts`
- **Objetivo:** Identificar um botão por uma classe entre várias
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar em button.btn-primary; ler o alerta; aceitar
- **Resultado esperado:** Alerta "Primary button pressed"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-CLS-001.png)
- **Observações:** —

## TC-CLS-002 — os outros botões não abrem alerta

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/core/class-attribute.spec.ts`
- **Objetivo:** Verificação negativa dos botões não primários
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar nos botões warning e success
- **Resultado esperado:** Nenhum diálogo aparece
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-CSD-001 — o rótulo aparece após o processamento no cliente

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/client-side-delay.spec.ts`
- **Objetivo:** Sincronizar com um temporizador JavaScript de 15 s
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no botão de disparo; aguardar o rótulo; clicar nele
- **Resultado esperado:** Rótulo "Data calculated on the client side."
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-CSD-001.png)
- **Observações:** —

## TC-CSS-001 — seletores de ID, classe e atributo

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/css-selectors.spec.ts`
- **Objetivo:** Tipos básicos de seletor
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Localizar por ID, classe, data-testid e atributo
- **Resultado esperado:** Cada seletor encontra seu elemento
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-CSS-002 — combinadores e nth-child

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/css-selectors.spec.ts`
- **Objetivo:** Seletores estruturais
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Usar >, +, ~ e :nth-child
- **Resultado esperado:** O elemento esperado é encontrado
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-CSS-003 — atravessar três níveis de shadow DOM

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/css-selectors.spec.ts`
- **Objetivo:** Alcançar shadow roots aninhados
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Localizar o botão e o input dos níveis 1 a 3; preencher os inputs
- **Resultado esperado:** Todos alcançáveis e editáveis
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-CSS-003.png)
- **Observações:** —

## TC-CSS-004 — filtragem com :visible

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/extended/css-selectors.spec.ts`
- **Objetivo:** Filtrar com a pseudo-classe :visible e conhecer as regras de visibilidade do Playwright
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Filtrar os botões da seção com :visible; verificar cada um
- **Resultado esperado:** 4 de 6 visíveis: display:none e visibility:hidden ficam de fora; opacity:0, fora da tela e pai de tamanho zero não
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** O Playwright considera visíveis elementos com opacity:0 ou fora da tela; um pai de tamanho zero com overflow hidden não reduz a caixa do filho.

## TC-DIS-001 — digitar assim que o campo for habilitado

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/disabled-input.spec.ts`
- **Objetivo:** Aguardar um elemento ser habilitado
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no botão de habilitar; preencher o campo; Tab
- **Resultado esperado:** Status "Value changed to: hello"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-DIS-001.png)
- **Observações:** —

## TC-DTB-001 — a célula de CPU do Chrome coincide com o rótulo amarelo

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/dynamic-table.spec.ts`
- **Objetivo:** Ler um valor de uma tabela com layout variável
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Encontrar a coluna CPU e a linha Chrome; comparar com o rótulo
- **Resultado esperado:** Os valores são iguais
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-DTB-001.png)
- **Observações:** —

## TC-DTB-002 — os valores continuam consistentes após recarregar

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/dynamic-table.spec.ts`
- **Objetivo:** Repetir a comparação com layouts embaralhados
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Comparar; recarregar; 5 vezes
- **Resultado esperado:** Sempre iguais
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-DYN-001 — clicar no botão sem depender do seu ID

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/dynamic-id.spec.ts`
- **Objetivo:** Localizar e clicar em um botão com ID gerado
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Abrir /dynamicid; localizar por papel e nome; clicar
- **Resultado esperado:** O botão é encontrado e clicável
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-DYN-001.png)
- **Observações:** —

## TC-DYN-002 — o ID muda entre carregamentos

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/dynamic-id.spec.ts`
- **Objetivo:** Confirmar que o ID não é um localizador estável
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Ler o ID; recarregar; ler de novo
- **Resultado esperado:** Os dois IDs são diferentes
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-FRM-001 — clicar em todos os botões do frame externo

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/frames.spec.ts`
- **Objetivo:** Trabalhar dentro de um iframe
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar em quatro botões com quatro estratégias de localização
- **Resultado esperado:** O texto de resultado acompanha cada clique
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-FRM-001.png)
- **Observações:** —

## TC-FRM-002 — clicar em todos os botões do frame aninhado

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/frames.spec.ts`
- **Objetivo:** Trabalhar dentro de um iframe aninhado
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Os mesmos quatro botões no frame interno
- **Resultado esperado:** O resultado interno é atualizado
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-FRM-002.png)
- **Observações:** —

## TC-GEO-001 — as coordenadas aparecem quando a permissão é concedida

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/geolocation.spec.ts`
- **Objetivo:** Tratar a permissão de geolocalização
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** 48.858844, 2.294351 (emulado)
- **Passos:** Clicar em Request Location
- **Resultado esperado:** "48.858844, 2.294351"
- **Resultado obtido:** Error: expect(locator).toHaveText(expected) failed — recebido "unavailable"
- **Status:** Reprovado (BUG-005)
- **Evidência:** [captura de tela](../evidence/TC-GEO-001.png)
- **Observações:** —

## TC-GEO-002 — "unavailable" quando a permissão é recusada

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/geolocation.spec.ts`
- **Objetivo:** Tratar a recusa
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Fazer a API retornar PERMISSION_DENIED; clicar em Request Location
- **Resultado esperado:** "unavailable"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** A recusa é simulada substituindo getCurrentPosition: os navegadores diferem no tratamento de um prompt sem resposta.

## TC-GEO-003 — a lógica de geolocalização funciona em contexto seguro

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/extended/secure-context.spec.ts`
- **Objetivo:** Isolar a causa do BUG-005
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Conceder a permissão; clicar em Request Location
- **Resultado esperado:** "48.858844, 2.294351"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-GEO-003.png)
- **Observações:** Controle de diagnóstico: não reflete o que um visitante real obtém.

## TC-HID-001 — o botão verde não pode ser clicado duas vezes

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/hidden-layers.spec.ts`
- **Objetivo:** Uma camada sobreposta deve bloquear o segundo clique no botão verde
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no verde; tentar clicar no verde de novo
- **Resultado esperado:** O segundo clique é interceptado pela camada do botão azul
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-HID-001.png)
- **Observações:** —

## TC-HID-002 — um clique sintético no botão coberto mostra o aviso da aplicação

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/core/hidden-layers.spec.ts`
- **Objetivo:** Caracterizar o que acontece quando uma ferramenta ignora a sobreposição
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no verde; disparar um clique via DOM no verde
- **Resultado esperado:** Aparece o aviso "User can not click green button..."
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** Comportamento intencional do desafio, não é defeito.

## TC-LOAD-001 — aguardar uma página lenta e clicar no botão

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/load-delay.spec.ts`
- **Objetivo:** Sincronizar com um atraso de carregamento no servidor
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Abrir a Home; clicar no link Load Delay; clicar no botão
- **Resultado esperado:** A página carrega e o botão é clicável
- **Resultado obtido:** Página utilizável após 5.5 s
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-LOAD-001.png)
- **Observações:** —

## TC-MOV-001 — dois cliques em "Click me" são contados

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/mouse-over.spec.ts`
- **Objetivo:** Interagir com um elemento substituído ao passar o mouse
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no link duas vezes
- **Resultado esperado:** O contador mostra 2
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-MOV-001.png)
- **Observações:** —

## TC-MOV-002 — dois cliques em "Link Button" são contados

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/mouse-over.spec.ts`
- **Objetivo:** Interagir com um elemento substituído ao passar o mouse
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no link duas vezes
- **Resultado esperado:** O contador mostra 2
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-MOV-002.png)
- **Observações:** —

## TC-NAV-001 — todos os desafios listados na Home carregam

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/smoke/navigation.spec.ts`
- **Objetivo:** Disponibilidade de todos os desafios
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Coletar os links dos desafios; requisitar cada um
- **Resultado esperado:** 29 links, cada um com HTTP 200 e título
- **Resultado obtido:** 29 links de desafios
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-NAV-002 — rota inexistente retorna 404

- **Prioridade:** P3
- **Funcionalidade / spec:** `tests/smoke/navigation.spec.ts`
- **Objetivo:** Tratamento de erro para página inexistente
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Requisitar /doesnotexist
- **Resultado esperado:** HTTP 404
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-NAV-003 — a página Resources é acessível pela barra de navegação

- **Prioridade:** P3
- **Funcionalidade / spec:** `tests/smoke/navigation.spec.ts`
- **Objetivo:** Navegação secundária
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Abrir a Home; clicar em Resources
- **Resultado esperado:** Página Resources com seu título
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-NBS-001 — o XPath precisa do espaço não separável

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/non-breaking-space.spec.ts`
- **Objetivo:** Tratar U+00A0 em seletores de texto
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** "My Button" com U+0020 e U+00A0
- **Passos:** Contar as correspondências do XPath com cada espaço; clicar na encontrada
- **Resultado esperado:** 0 correspondências com U+0020, 1 com U+00A0
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-NBS-001.png)
- **Observações:** —

## TC-OVL-001 — rolar o campo coberto até ficar livre e digitar

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/overlapped-element.spec.ts`
- **Objetivo:** Digitar em um campo sobreposto
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** QA Engineer
- **Passos:** Rolar o campo Name até o topo do container; digitar
- **Resultado esperado:** O campo fica descoberto e mantém o valor
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-OVL-001.png)
- **Observações:** —

## TC-OVL-002 — o texto digitado com o campo coberto é descartado

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/overlapped-element.spec.ts`
- **Objetivo:** Caracterizar a limpeza intencional
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** QA Engineer
- **Passos:** Preencher o campo sem rolar
- **Resultado esperado:** A página limpa o valor
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** Comportamento intencional do desafio. fill() não verifica qual elemento recebe o clique.

## TC-PRG-001 — parar a barra de progresso em 75%

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/progress-bar.spec.ts`
- **Objetivo:** Reagir a um valor que muda em velocidade aleatória
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar em Start; verificar a cada quadro até 75%; clicar em Stop
- **Resultado esperado:** Parada em 75% ou pouco acima
- **Resultado obtido:** Parou em 75% (diferença 0)
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-PRG-001.png)
- **Observações:** A velocidade é aleatória (0-499 ms por passo); a diferença é registrada, não exigida como zero.

## TC-PRG-002 — Stop congela o valor

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/progress-bar.spec.ts`
- **Objetivo:** Nenhum avanço após Stop
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Start; aguardar movimento; Stop; observar por 1,5 s
- **Resultado esperado:** O valor não muda
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-PRG-003 — estado inicial

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/core/progress-bar.spec.ts`
- **Objetivo:** Valores padrão antes da interação
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Abrir a página
- **Resultado esperado:** 25% e "Result: n/a"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-SCR-001 — rolar o container e clicar no botão escondido

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/scrollbars.spec.ts`
- **Objetivo:** Alcançar um botão fora da área rolável visível
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Verificar que está fora da vista; rolar até ele; clicar
- **Resultado esperado:** O botão entra na vista e recebe o clique
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-SCR-001.png)
- **Observações:** —

## TC-SEL-001 — selecionar pelo texto visível

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/select.spec.ts`
- **Objetivo:** Seleção única pelo rótulo
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** Python
- **Passos:** Selecionar
- **Resultado esperado:** "Selected: Python (value: py)"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-SEL-002 — selecionar pelo valor

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/select.spec.ts`
- **Objetivo:** Seleção única pelo valor
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** v2.1
- **Passos:** Selecionar
- **Resultado esperado:** "Release 2.1"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-SEL-003 — opção com espaço não separável

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/select.spec.ts`
- **Objetivo:** Selecionar pelo rótulo com U+00A0
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** New\u00a0York
- **Passos:** Selecionar
- **Resultado esperado:** valor nyc
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-SEL-004 — selecionar por padrão

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/extended/select.spec.ts`
- **Objetivo:** Seleção baseada em regex
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** /3\.0$/
- **Passos:** Encontrar a opção correspondente; selecionar seu valor
- **Resultado esperado:** valor v3.0, não a beta
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-SEL-005 — adicionar e remover valores em seleção múltipla

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/select.spec.ts`
- **Objetivo:** Seleção múltipla
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** Red, Blue; frutas pré-selecionadas
- **Passos:** Selecionar duas cores; alterar a seleção de frutas; limpar as cores
- **Resultado esperado:** Os rótulos de status e o status geral acompanham cada mudança
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-SEL-005.png)
- **Observações:** —

## TC-SHD-001 — o GUID gerado é exibido

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/shadow-dom.spec.ts`
- **Objetivo:** Interagir dentro de um shadow root
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar em gerar
- **Resultado esperado:** O campo contém um GUID
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-SHD-001.png)
- **Observações:** —

## TC-SHD-002 — copiar coloca o GUID na área de transferência

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/shadow-dom.spec.ts`
- **Objetivo:** Verificar o conteúdo da área de transferência
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Gerar; copiar; ler a área de transferência
- **Resultado esperado:** A área de transferência é igual ao valor do campo
- **Resultado obtido:** Error: page errors (secure context: false)
- **Status:** Reprovado (BUG-005)
- **Evidência:** [captura de tela](../evidence/TC-SHD-002.png)
- **Observações:** Pulado fora do Chromium (sem permissão clipboard-read). Em http:// a Clipboard API fica indefinida (contexto inseguro).

## TC-SHD-003 — a cópia funciona em contexto seguro

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/extended/secure-context.spec.ts`
- **Objetivo:** Isolar a causa do BUG-005
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Gerar; copiar; ler a área de transferência
- **Resultado esperado:** A área de transferência é igual ao valor do campo
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-SHD-003.png)
- **Observações:** Controle de diagnóstico: não reflete o que um visitante real obtém.

## TC-STC-001 — alcançar um botão rolando a página

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/scroll-to-click.spec.ts`
- **Objetivo:** Tratamento de rolagem: página
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no botão alvo
- **Resultado esperado:** O botão fica verde com "Clicked!"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-STC-002 — alcançar um botão rolando um container

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/scroll-to-click.spec.ts`
- **Objetivo:** Tratamento de rolagem: container
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no botão alvo
- **Resultado esperado:** O botão fica verde com "Clicked!"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-STC-003 — alcançar um botão com rolagem aninhada

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/scroll-to-click.spec.ts`
- **Objetivo:** Tratamento de rolagem: aninhada
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar no botão alvo
- **Resultado esperado:** O botão fica verde com "Clicked!"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-STC-004 — revelar um botão passando o mouse na linha

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/scroll-to-click.spec.ts`
- **Objetivo:** Controle revelado por hover
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Passar o mouse na linha; clicar no botão
- **Resultado esperado:** "Clicked!"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-STC-005 — os quatro alvos completam o desafio

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/scroll-to-click.spec.ts`
- **Objetivo:** Contador de progresso de ponta a ponta
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar nos quatro
- **Resultado esperado:** "All buttons clicked!"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-STC-005.png)
- **Observações:** —

## TC-TXT-001 — o botão recebe o nome digitado

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/text-input.spec.ts`
- **Objetivo:** A digitação deve disparar os eventos que a aplicação escuta
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** QA Automation
- **Passos:** Preencher o campo; clicar no botão
- **Resultado esperado:** O texto do botão é igual ao digitado
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-TXT-001.png)
- **Observações:** —

## TC-TXT-002 — entrada vazia mantém o nome original

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/text-input.spec.ts`
- **Objetivo:** Validação de valor vazio
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** texto vazio
- **Passos:** Digitar um valor, apagar, clicar no botão
- **Resultado esperado:** O texto original do botão é mantido
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-TXT-003 — valores incomuns são aplicados como texto literal, um após o outro

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/core/text-input.spec.ts`
- **Objetivo:** Unicode, caracteres de marcação, texto longo e atualizações repetidas
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** acentos/emoji, <b>tags</b>, 300 caracteres
- **Passos:** Para cada valor: preencher e clicar
- **Resultado esperado:** O texto do botão é igual a cada valor, literalmente
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-UPL-001 — anexar um arquivo com Browse files

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** Upload pelo seletor de arquivos
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** sample.txt
- **Passos:** Clicar em Browse files; escolher o arquivo
- **Resultado esperado:** Arquivo listado; "1 file(s) selected"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-UPL-001.png)
- **Observações:** —

## TC-UPL-002 — anexar um arquivo arrastando e soltando

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** Upload por arrastar e soltar
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** sample.txt
- **Passos:** Soltar o arquivo na área de upload
- **Resultado esperado:** Arquivo listado; "1 file(s) selected"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-UPL-002.png)
- **Observações:** —

## TC-UPL-003 — remover um arquivo anexado

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** Desfazer uma seleção
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** sample.txt
- **Passos:** Anexar; clicar no ícone de remover
- **Resultado esperado:** O arquivo deixa de ser listado
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-UPL-004 — arrastar e soltar rejeita um tipo de arquivo não suportado

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** Aplicar a regra exibida na tela para um tipo não suportado
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** tool.exe, 10 bytes
- **Passos:** Soltar o arquivo inválido e depois um arquivo de controle válido
- **Resultado esperado:** Só o arquivo de controle é listado (a página informa: PDF, DOCX, PPTX, TXT, XLSX; 15MB)
- **Resultado obtido:** Error: expect(locator).toHaveCount(expected) failed — recebido 1
- **Status:** Reprovado (BUG-003)
- **Evidência:** [captura de tela](../evidence/TC-UPL-004.png)
- **Observações:** O arquivo de controle solto em seguida prova que o primeiro já foi processado; por isso não há espera fixa.

## TC-UPL-005 — arrastar e soltar rejeita um arquivo acima de 15MB

- **Prioridade:** P2
- **Funcionalidade / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** Aplicar a regra exibida na tela para arquivos acima de 15MB
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** big.pdf, 16777216 bytes
- **Passos:** Soltar o arquivo inválido e depois um arquivo de controle válido
- **Resultado esperado:** Só o arquivo de controle é listado (a página informa: PDF, DOCX, PPTX, TXT, XLSX; 15MB)
- **Resultado obtido:** Error: expect(locator).toHaveCount(expected) failed — recebido 1
- **Status:** Reprovado (BUG-004)
- **Evidência:** [captura de tela](../evidence/TC-UPL-005.png)
- **Observações:** O arquivo de controle solto em seguida prova que o primeiro já foi processado; por isso não há espera fixa.

## TC-UPL-006 — anexar vários arquivos de uma vez

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/extended/file-upload.spec.ts`
- **Objetivo:** O seletor permite vários arquivos
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** a.txt, b.pdf
- **Passos:** Browse files; escolher dois arquivos
- **Resultado esperado:** Ambos listados; "2 file(s) selected"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-VIS-001 — os oito botões começam visíveis

- **Prioridade:** P1
- **Funcionalidade / spec:** `tests/core/visibility.spec.ts`
- **Objetivo:** Linha de base antes de ocultar
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Abrir a página
- **Resultado esperado:** Oito botões visíveis
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** Resultado da asserção no relatório HTML
- **Observações:** —

## TC-VIS-002 — cada técnica de ocultação é detectada após Hide

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/visibility.spec.ts`
- **Objetivo:** Distinguir sete formas de ocultar um elemento
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Clicar em Hide; verificar cada botão
- **Resultado esperado:** Removed: removido; Zero Width: largura 0; Overlapped: coberto; Opacity 0; visibility/display ocultos; Offscreen: fora do viewport
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-VIS-002.png)
- **Observações:** —

## TC-VTX-001 — encontrar o texto de boas-vindas apesar da marcação e dos espaços

- **Prioridade:** P0
- **Funcionalidade / spec:** `tests/core/verify-text.spec.ts`
- **Objetivo:** Comparar o texto renderizado, não o texto bruto do DOM
- **Pré-condições:** Página do desafio acessível; contexto de navegador novo.
- **Dados de teste:** —
- **Passos:** Ler o texto do painel azul
- **Resultado esperado:** "Welcome UserName!"
- **Resultado obtido:** Conforme esperado
- **Status:** Aprovado
- **Evidência:** [captura de tela](../evidence/TC-VTX-001.png)
- **Observações:** —
