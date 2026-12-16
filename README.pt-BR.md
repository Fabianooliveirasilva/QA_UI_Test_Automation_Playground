# UI Testing Playground — Automação de QA

[English](README.md) · **Português** · [Español](README.es.md)

[![Playwright tests](https://github.com/Fabianooliveirasilva/QA_UI_Test_Automation_Playground/actions/workflows/playwright.yml/badge.svg)](https://github.com/Fabianooliveirasilva/QA_UI_Test_Automation_Playground/actions/workflows/playwright.yml)

Testes ponta a ponta para o [UI Testing Playground](http://uitestingplayground.com/), um site público de desafios de automação de interface, feitos com Playwright e TypeScript.

## Objetivos
- Automatizar os 29 desafios com localizadores estáveis e sincronização baseada em condições.
- Separar o comportamento intencional dos desafios dos defeitos reais.
- Produzir resultados e evidências reproduzíveis.

## Tecnologias
Playwright Test 1.66 · TypeScript · Node.js (22.18+) · Chromium, Firefox, WebKit · GitHub Actions

## Estratégia de testes
Verificações funcionais, de estado da interface, de comportamento dinâmico, de sincronização, de transição de estados e de validação de entradas, uso apenas pelo teclado, uma verificação de nome acessível e um smoke test de navegação.

- **Defeitos conhecidos são falhas esperadas.** Cada teste que expõe um defeito tem a anotação `fail`: ele aparece como reprovado nas métricas, mas não deixa a execução vermelha. Se o defeito for corrigido, a execução falha com uma *aprovação inesperada*, para que o teste seja atualizado.
- **Sem novas tentativas (retries).** A instabilidade é reportada, não escondida.
- **Toda falha é classificada** como defeito, limitação da automação ou instabilidade do ambiente. Cada navegação verifica o status HTTP, então um erro do servidor nunca é confundido com um problema de localizador. Veja o [plano de testes](docs/pt-BR/test-plan.md).

## Arquitetura do projeto
```text
tests/core/       17 desafios clássicos, um spec cada
tests/extended/   12 desafios adicionais, mais testes de controle de contexto seguro
tests/smoke/      navegação
utils/            metadados dos casos, navegação com verificação de status, helper de sobreposição, gerador de relatórios
utils/i18n/       traduções dos casos de teste (pt-BR, es)
.github/          workflow de CI (Chromium a cada push)
docs/             documentação em inglês; docs/pt-BR/ em português; docs/es/ em espanhol; docs/evidence/ capturas
```
Sem Page Object Model: a maioria das páginas tem de um a três controles, então ele acrescentaria indireção sem reaproveitamento.

## Cenários de teste
87 casos automatizados. Cada um registra no próprio spec o objetivo, os dados, os passos e o resultado esperado; [docs/pt-BR/test-cases.md](docs/pt-BR/test-cases.md) é gerado a partir deles.

## Como executar
Requer Node.js 22.18 ou mais recente.

```bash
npm ci
npx playwright install chromium firefox webkit
npm test              # Chromium
npm run test:cross    # Firefox e WebKit
npm run report        # abre o relatório HTML da última execução
npm run typecheck
```

A execução termina com código 0 enquanto existirem só os defeitos conhecidos; os testes deles aparecem com ✘ na saída em lista e como *expected failures* no relatório HTML. Para filtrá-los, use `--grep @known-bug` ou `--grep-invert @known-bug`.

Para gerar de novo os relatórios em Markdown (nos três idiomas) e as evidências:

```bash
RESULTS_FILE=results/chromium-run1.json npm test   # repetições opcionais, comparadas para medir estabilidade
RESULTS_FILE=results/chromium.json npm test
RESULTS_FILE=results/cross-browser.json npm run test:cross
npm run metrics
```

## Resultados

**Relatório ao vivo:** o relatório HTML da última execução do CI (Chromium) é publicado em [https://fabianooliveirasilva.github.io/QA_UI_Test_Automation_Playground/](https://fabianooliveirasilva.github.io/QA_UI_Test_Automation_Playground/), com capturas e traces de cada falha.


| Navegador | Planejados | Executados | Aprovados | Reprovados | Pulados | Taxa de aprovação (dos executados) |
|---|---|---|---|---|---|---|
| Chromium | 87 | 87 | 81 | 6 | 0 | 93,1% |
| Firefox | 87 | 84 | 79 | 5 | 3 | 94,0% |
| WebKit | 87 | 83 | 76 | 7 | 4 | 91,6% |

Todas as falhas no Chromium e no Firefox são os defeitos conhecidos abaixo. O WebKit acrescenta 2 cancelamentos intermitentes de navegação (ambiente, não produto). Três execuções completas no Chromium falharam exatamente os mesmos casos. Detalhes: [relatório de execução](docs/pt-BR/execution-report.md).

## Bug reports
Cinco defeitos confirmados — [docs/pt-BR/bug-reports.md](docs/pt-BR/bug-reports.md):

| ID | Resumo | Severidade |
|---|---|---|
| BUG-005 | Sem HTTPS válido, a geolocalização e a área de transferência não funcionam | Alta |
| BUG-003 | O upload aceita tipos de arquivo não suportados | Média |
| BUG-004 | O upload aceita arquivos acima do limite informado | Média |
| BUG-001 | O nome de usuário é renderizado como HTML | Baixa |
| BUG-002 | Campo sem nome acessível | Baixa |

## Relatório do projeto
A história completa do projeto, do planejamento à revisão, com o motivo de cada decisão: [docs/pt-BR/project-report.md](docs/pt-BR/project-report.md).

## Evidências
As capturas de tela estão em [docs/evidence/](docs/evidence/). Os testes reprovados também guardam vídeo e trace em `test-results/` (não versionado).

## Limitações conhecidas
- O alvo é um site de terceiros em produção; os resultados refletem um momento específico. Às vezes ele responde HTTP 500, o que a suíte reporta como erro de ambiente.
- Os testes de área de transferência e os testes de controle de contexto seguro rodam só no Chromium.
- O WebKit headless informa `screenX = 0`, então o desafio *Click* é pulado nele.
- A recusa da permissão de geolocalização é simulada substituindo a API do navegador.
- O arrastar e soltar é simulado com um evento `DataTransfer`, não feito pelo sistema operacional.
- Somente headless; sem viewports móveis, regressão visual, testes de performance ou de segurança.
- Nem todo caso aprovado tem captura de tela; os demais se apoiam no resultado da asserção no relatório HTML.
- Mensagens de erro do Playwright e textos das páginas ficam em inglês nos relatórios traduzidos, porque são evidência.
