# Relatório do projeto — do planejamento à entrega

[English](../project-report.md) · **Português** · [Español](../es/project-report.md)

Este relatório registra, em ordem, tudo o que foi feito neste projeto e o motivo de cada decisão. Os números medidos vêm das execuções descritas no [relatório de execução](execution-report.md).

## 1. Resumo

| Item | Resultado |
|---|---|
| Alvo | http://uitestingplayground.com/ — 29 desafios de automação |
| Casos de teste automatizados | 87 (Playwright + TypeScript) |
| Navegadores | Chromium (principal), Firefox e WebKit (regressão) |
| Defeitos confirmados | 5 ([bug reports](bug-reports.md)) |
| Estabilidade no Chromium | 3 execuções completas com resultados idênticos: 81 aprovados, 6 reprovados (todos defeitos conhecidos) |
| Integração contínua | GitHub Actions; a primeira execução, no commit `ac8cb89`, passou |
| Idiomas | Documentação em inglês, português e espanhol |
| Defeitos reportados aos mantenedores | 4 issues no repositório do site |
| Relatório ao vivo | [Relatório HTML da última execução do CI](https://fabianooliveirasilva.github.io/QA_UI_Test_Automation_Playground/) |

## 2. Como o trabalho foi organizado

O trabalho foi dividido por modelo de IA, como o briefing do projeto exigia:

| Fase | Modelo | Escopo |
|---|---|---|
| 1. Pesquisa e arquitetura | Claude Opus | Ambiente, reconhecimento do site, estratégia, arquitetura — sem código |
| 2. Implementação e execução | Claude Sonnet | Configuração do projeto, testes, execuções, investigação, relatórios |
| 3. Revisão | Claude Opus | Análise de lacunas, robustez, CI |
| 4. Tradução e este relatório | Claude Opus | Documentação em três idiomas |
| 5. Publicação | Claude Opus | Relatório ao vivo, defeitos reportados aos mantenedores |

**Por quê:** planejamento e revisão se beneficiam do modelo com raciocínio mais forte; a implementação segue um plano aprovado e pode usar um modelo mais barato. A fase 1 terminou em um ponto de controle: a implementação só começou depois que o plano foi aprovado e o modelo foi trocado.

## 3. Fase 1 — Pesquisa e arquitetura

### 3.1 Ambiente

Verificado: Ubuntu 22.04, Node.js 26, npm 11, Git 2.56, pasta do projeto vazia, navegadores do Playwright em cache, nenhum servidor MCP de navegador, nenhum agente personalizado.

### 3.2 Reconhecimento do site

O HTML e o JavaScript embutido de cada página foram baixados e lidos.

**Por quê:** não havia MCP de navegador instalado. Ler o código-fonte é mais barato do que instalar um, e mais preciso: mostra a lógica de cada desafio (por exemplo, a página *Click* ignora cliques com `screenX = 0`). Assim o comportamento esperado se baseou em fatos, não em suposições.

Descobertas:
- O site tem **29 desafios**, não os 17 listados no briefing. (A primeira contagem deu 28; foi corrigida durante a implementação.)
- Cada página tem uma seção *Scenario* que descreve o comportamento esperado. Ela virou a fonte dos resultados esperados.
- Vários comportamentos que parecem bugs são armadilhas intencionais (IDs dinâmicos, sobreposições, campos que se apagam sozinhos). Era preciso separá-los dos defeitos reais.
- Possíveis defeitos foram anotados a partir do código, para confirmação posterior no navegador: HTML sem escape no Sample App e um label apontando para uma `div`.

### 3.3 Decisões de arquitetura

| Decisão | Motivo |
|---|---|
| Playwright Test + TypeScript | Exigido pelo briefing; espera automática, trace e relatórios nativos |
| Nenhum agente personalizado | Os papéis (arquiteto, engenheiro, analista, relator) são sequenciais e compartilham contexto; agentes separados repetiriam trabalho |
| Sem instalar o Playwright MCP | O reconhecimento já estava feito; o trace viewer do Playwright cobre a investigação de falhas |
| Sem Page Object Model | A maioria das páginas tem de um a três controles; page objects acrescentariam indireção sem reaproveitamento |
| Um arquivo de spec por desafio (`core`, `extended`, `smoke`) | Espelha o site e facilita encontrar os testes; `core` contém os 17 desafios do briefing |
| Sem biblioteca de acessibilidade (axe) | Uma auditoria completa estava fora do escopo; o único problema real de acessibilidade é coberto por uma asserção direta |
| Escopo: os 29 desafios | Aprovado pelo dono do projeto; as 12 páginas extras custavam pouco para testar |

## 4. Fase 2 — Implementação e execução

### 4.1 Configuração

- Dependências: `@playwright/test`, `typescript` (só para checar tipos), `@types/node`. Nada além disso.
- O Playwright 1.66 exigia versões de navegador mais novas que as do cache, então Chromium, Firefox e WebKit foram baixados.
- A página File Upload é um app React dentro de um iframe; por isso o DOM foi inspecionado em um navegador real antes de escrever os testes.

### 4.2 Desenho dos testes

| Decisão | Motivo |
|---|---|
| Os metadados de cada caso (objetivo, dados, passos, resultado esperado) ficam no próprio teste | Fonte única; `docs/test-cases.md` é gerado a partir deles e não pode divergir do código |
| Localizadores: papel → label → placeholder → texto → CSS estável | É como o usuário encontra os elementos; IDs gerados nunca são usados |
| Esperas baseadas em condições | Esperas fixas são lentas e instáveis; a única espera fixa prova que um valor *não* muda durante 1,5 s |
| `retries: 0` | Novas tentativas escondem instabilidade; toda falha precisa ser explicada |
| 4 workers em paralelo | O alvo é um site público gratuito; manter a carga baixa |
| Testes de caracterização | Registram as armadilhas intencionais (ex.: um clique via DOM é ignorado) como intencionais, sem reportá-las como bugs |
| Capturas de tela anexadas como evidência; vídeo e trace guardados nas falhas | Todo resultado pode ser conferido visualmente ou reproduzido |
| Métricas calculadas a partir do JSON do Playwright | Os números dos relatórios nunca são digitados à mão |

### 4.3 Resultados e investigação

A primeira execução dos 17 desafios core aprovou 38 de 39 testes. A falha confirmou o defeito do Sample App (BUG-001).

Os desafios extras geraram nove falhas. Cada uma foi investigada antes de ser classificada:

| Falha | Investigação | Classificação |
|---|---|---|
| O upload aceita `.exe` e arquivos de 16 MB | Leitura do código do componente: o tratamento do "soltar" não verifica tipo nem tamanho | Defeitos BUG-003, BUG-004 |
| Campo editável sem nome acessível | O `<label for>` aponta para uma `div`, que não pode receber label | Defeito BUG-002 |
| A geolocalização mostra "unavailable"; a cópia para a área de transferência falha | Teste no navegador: `isSecureContext` é falso e o erro é "Only secure origins are allowed". O HTTPS apresenta um certificado de `*.azurewebsites.net` | Defeito BUG-005 (implantação) |
| Texto final do *Scroll to Click* | A página mostra "All buttons clicked!" — a expectativa do teste estava errada | Teste corrigido |
| Contagem de navegação 28 vs 29 | O erro de contagem da fase 1 | Teste corrigido |

**O BUG-005 precisava de prova de que a lógica da página estava certa e só a origem insegura era o problema.** Dois testes de controle rodam as mesmas páginas com o Chromium configurado para tratar a origem como segura; ambos passam. (O headless shell ignora essa opção, então os testes de controle usam o Chromium completo.)

### 4.4 Regressão entre navegadores

| Observação | Investigação | Decisão |
|---|---|---|
| O *Click* falha no WebKit | Um teste mostrou que o WebKit headless envia `screenX = 0`, que a página rejeita de propósito | Pulado no WebKit com o motivo; limitação da automação, não defeito do produto |
| "Operation was cancelled" ocasional na navegação do WebKit | Reproduzido fora da suíte: 2 de 160 navegações com 4 navegadores em paralelo, 0 de 60 um de cada vez | Instabilidade do ambiente; conta como reprovado, sem nova tentativa |
| Testes de área de transferência | O Playwright só concede permissões de clipboard no Chromium | Pulados fora do Chromium com o motivo |

### 4.5 Escolha de severidade

| Bug | Severidade | Motivo |
|---|---|---|
| BUG-005 | Alta | Dois desafios não podem ser concluídos por nenhum visitante |
| BUG-003, BUG-004 | Média | Uma regra exibida na tela não é aplicada; os arquivos ficam na página e não foi observado envio a servidor |
| BUG-001 | Baixa | A marcação injetada só aparece para quem a digitou; nada é armazenado ou compartilhado |
| BUG-002 | Baixa | Afeta tecnologias assistivas em uma página de prática |

Um nome de usuário só com espaços é aceito. Isso **não** foi registrado como defeito, porque a página só exige um nome "não vazio"; ficou anotado como sugestão de melhoria.

### 4.6 Controle de versão

A pasta já era um repositório Git, com o primeiro commit do dono e um remoto no GitHub. Nada foi commitado até o dono pedir. O push por HTTPS falhou porque o ambiente tinha um token do GitHub inválido; a chave SSH do dono funcionou, e depois o dono trocou o remoto para SSH.

## 5. Fase 3 — Revisão

O cenário de cada página foi comparado de novo com os testes, e cada spec foi relida.

### 5.1 Lacunas de cobertura fechadas

| Lacuna | Acrescentado |
|---|---|
| CSS Selectors pede `:visible`/`:hidden`, que não eram usados | O teste agora filtra com `:visible` |
| Select pede adicionar **e remover** opções | São verificados o esvaziamento da seleção e o status geral |
| O upload aceita vários arquivos | TC-UPL-006 |
| O Sample App não tinha ciclo completo de estados nem uso só por teclado | TC-APP-010, TC-APP-011 |
| O Load Delay não media o atraso | O tempo até a página ficar utilizável é registrado |
| Página Resources sem teste | TC-NAV-003 |

### 5.2 Robustez

| Mudança | Motivo |
|---|---|
| Os testes de defeitos conhecidos têm a anotação `fail` | Antes, a suíte sempre terminava com erro, o que inutiliza o CI. Agora a execução fica verde enquanto só os defeitos conhecidos falham, os defeitos continuam contando como reprovados nos relatórios, e um defeito corrigido aparece como aprovação inesperada |
| Toda navegação verifica o status HTTP | Na revisão, um teste no WebKit esperou 90 s por um botão: o trace mostrou que o servidor tinha respondido **HTTP 500**. O `page.goto()` não falha com 500, então a causa real ficava escondida. Agora um erro do servidor falha na hora com mensagem clara, e o relatório o classifica automaticamente |
| Os testes de rejeição no upload soltam um arquivo de controle depois do inválido | Substitui uma espera fixa de 1 s: quando o arquivo de controle aparece, o inválido já foi processado |
| O Hidden Layers verifica o que cobre o botão | Substitui a checagem do texto de uma mensagem de erro do Playwright |
| A tabela de estabilidade é calculada a partir das execuções repetidas | Elimina números escritos à mão de um relatório gerado |
| Workflow do GitHub Actions (tipos + Chromium) e versão mínima do Node | Qualquer pessoa pode reproduzir os resultados; verificado com uma instalação limpa dos arquivos versionados |

Todas as execuções foram repetidas depois da última mudança de código, para que os relatórios descrevam o código final.

## 6. Fase 4 — Tradução

- README, plano de testes, bug reports e este relatório foram traduzidos para português e espanhol.
- Os casos de teste e o relatório de execução são gerados nos três idiomas. As traduções dos 87 casos ficam em `utils/i18n/`, e o gerador se recusa a rodar se faltar a tradução de algum caso, então os idiomas não podem divergir.
- As mensagens de erro do Playwright e os textos das páginas (por exemplo "Invalid username/password") ficam na forma original, porque são evidência.

## 7. Fase 5 — Publicação

| Ação | Motivo |
|---|---|
| O CI publica o relatório HTML do Playwright no GitHub Pages a cada push na `main`, inclusive quando a execução falha | Quem avalia pode abrir os resultados, capturas e traces sem instalar nada; uma execução com falha é quando o relatório mais importa |
| Os defeitos foram reportados no repositório do site no GitHub: [#18](https://github.com/Inflectra/ui-test-automation-playground/issues/18) (BUG-005), [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19) (BUG-003 + BUG-004), [#20](https://github.com/Inflectra/ui-test-automation-playground/issues/20) (BUG-001), [#21](https://github.com/Inflectra/ui-test-automation-playground/issues/21) (BUG-002) | Reportar fecha o ciclo de QA. Antes, foram buscadas issues existentes: a #10 (2022) tratou do erro de clipboard, com a resposta "use HTTPS"; a issue nova cita a #10 e acrescenta a evidência nova (certificado inválido, geolocalização afetada). BUG-003 e BUG-004 ficaram numa só issue porque compartilham código e correção |

## 8. Resultados finais

| Navegador | Executados | Aprovados | Reprovados | Pulados |
|---|---|---|---|---|
| Chromium | 87 | 81 | 6 | 0 |
| Firefox | 84 | 79 | 5 | 3 |
| WebKit | 83 | 76 | 7 | 4 |

Todas as falhas no Chromium e no Firefox são os defeitos conhecidos. O WebKit acrescenta dois cancelamentos de navegação (ambiente).

## 9. O que não foi feito e limitações

- O repositório do site parece pouco mantido (as outras issues abertas são atualizações automáticas de dependências), então as issues podem ficar sem resposta.
- Sem testes de segurança, carga, regressão visual ou viewport móvel (fora do escopo).
- O arrastar e soltar e a recusa de geolocalização são simulados, não feitos pelo sistema operacional.
- A causa raiz dos cancelamentos de navegação no WebKit não foi encontrada.
- O alvo é um site em produção; os resultados descrevem um momento específico.
