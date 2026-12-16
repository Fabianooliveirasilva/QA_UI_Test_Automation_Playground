# Relatório de execução

[English](../execution-report.md) · **Português** · [Español](../es/execution-report.md)

> Gerado por `npm run metrics`.

- **Data da execução (UTC):** 2026-12-16T02:18:21.877Z
- **Playwright:** 1.66.0 · **Node:** v26.13.1 · **OS:** Ubuntu 22.04
- **Alvo:** http://uitestingplayground.com/
- **Duração:** Chromium 89 s · Firefox + WebKit 259 s

## Métricas

| Navegador | Planejados | Executados | Aprovados | Reprovados | Pulados | Não executados | Taxa de aprovação (dos executados) |
|---|---|---|---|---|---|---|---|
| Chromium | 87 | 87 | 81 | 6 | 0 | 0 | 93,1% |
| Firefox | 87 | 84 | 79 | 5 | 3 | 0 | 94,0% |
| WebKit | 87 | 83 | 76 | 7 | 4 | 0 | 91,6% |

- **Casos de teste automatizados:** 87
- **Bloqueados:** 0
- **Defeitos confirmados expostos por testes reprovados:** 5 (BUG-001, BUG-002, BUG-003, BUG-004, BUG-005) — veja [bug-reports.md](bug-reports.md)

## Falhas e testes pulados

| Navegador | Caso | Prioridade | Status | Classificação | Detalhe |
|---|---|---|---|---|---|
| Chromium | TC-APP-008 | P2 | Reprovado | Defeito BUG-001 | Error: expect(locator).toHaveCount(expected) failed — recebido 1 |
| Chromium | TC-CLR-003 | P3 | Reprovado | Defeito BUG-002 | Error: expect(locator).toHaveAccessibleName(expected) failed — recebido "" |
| Chromium | TC-GEO-001 | P0 | Reprovado | Defeito BUG-005 | Error: expect(locator).toHaveText(expected) failed — recebido "unavailable" |
| Chromium | TC-SHD-002 | P1 | Reprovado | Defeito BUG-005 | Error: page errors (secure context: false) |
| Chromium | TC-UPL-004 | P2 | Reprovado | Defeito BUG-003 | Error: expect(locator).toHaveCount(expected) failed — recebido 1 |
| Chromium | TC-UPL-005 | P2 | Reprovado | Defeito BUG-004 | Error: expect(locator).toHaveCount(expected) failed — recebido 1 |
| Firefox | TC-APP-008 | P2 | Reprovado | Defeito BUG-001 | Error: expect(locator).toHaveCount(expected) failed — recebido 1 |
| Firefox | TC-CLR-003 | P3 | Reprovado | Defeito BUG-002 | Error: expect(locator).toHaveAccessibleName(expected) failed — recebido "" |
| Firefox | TC-GEO-001 | P0 | Reprovado | Defeito BUG-005 | Error: expect(locator).toHaveText(expected) failed — recebido "unavailable" |
| Firefox | TC-GEO-003 | P2 | Pulado | Limitação do navegador / da automação | Opção de inicialização exclusiva do Chromium |
| Firefox | TC-SHD-002 | P1 | Pulado | Limitação do navegador / da automação | No Playwright, a permissão clipboard-read só existe no Chromium |
| Firefox | TC-SHD-003 | P2 | Pulado | Limitação do navegador / da automação | Opção de inicialização exclusiva do Chromium |
| Firefox | TC-UPL-004 | P2 | Reprovado | Defeito BUG-003 | Error: expect(locator).toHaveCount(expected) failed — recebido 1 |
| Firefox | TC-UPL-005 | P2 | Reprovado | Defeito BUG-004 | Error: expect(locator).toHaveCount(expected) failed — recebido 1 |
| WebKit | TC-APP-008 | P2 | Reprovado | Defeito BUG-001 | Error: expect(locator).toHaveCount(expected) failed — recebido 1 |
| WebKit | TC-CLK-001 | P0 | Pulado | Limitação do navegador / da automação | Limitação da automação: o WebKit headless informa screenX = 0, que a página rejeita |
| WebKit | TC-CLR-003 | P3 | Reprovado | Defeito BUG-002 | Error: expect(locator).toHaveAccessibleName(expected) failed — recebido "" |
| WebKit | TC-GEO-001 | P0 | Reprovado | Defeito BUG-005 | Error: expect(locator).toHaveText(expected) failed — recebido "unavailable" |
| WebKit | TC-GEO-003 | P2 | Pulado | Limitação do navegador / da automação | Opção de inicialização exclusiva do Chromium |
| WebKit | TC-NBS-001 | P0 | Reprovado | Instabilidade do ambiente | Error: page.goto: Operation was cancelled; maybe frame was detached? |
| WebKit | TC-SHD-002 | P1 | Pulado | Limitação do navegador / da automação | No Playwright, a permissão clipboard-read só existe no Chromium |
| WebKit | TC-SHD-003 | P2 | Pulado | Limitação do navegador / da automação | Opção de inicialização exclusiva do Chromium |
| WebKit | TC-UPL-002 | P0 | Reprovado | Instabilidade do ambiente | Error: page.goto: Operation was cancelled; maybe frame was detached? |
| WebKit | TC-UPL-004 | P2 | Reprovado | Defeito BUG-003 | Error: expect(locator).toHaveCount(expected) failed — recebido 1 |
| WebKit | TC-UPL-005 | P2 | Reprovado | Defeito BUG-004 | Error: expect(locator).toHaveCount(expected) failed — recebido 1 |

## Estabilidade (execuções completas repetidas no Chromium)

| Execução | Aprovados | Reprovados | Conjunto de falhas vs. execução final |
|---|---|---|---|
| chromium-run1.json | 81 | 6 | Idêntico |
| chromium-run2.json | 81 | 6 | Idêntico |

## Observações

- Os casos de defeitos conhecidos são marcados como falhas esperadas (anotação `fail`): contam como **Reprovado** aqui, mas não fazem a execução terminar com erro. Se um defeito for corrigido, o teste é reportado como aprovação inesperada.
- O WebKit cancela `page.goto` de forma intermitente ("Operation was cancelled"). Reproduzido fora da suíte: 2 de 160 navegações com 4 navegadores em paralelo, 0 de 60 em sequência. Causa não determinada; o Playwright informa que usa uma build alternativa do WebKit porque o Ubuntu 22.04 não é oficialmente suportado. Esses casos contam como reprovados, sem novas tentativas.
- O servidor alvo às vezes responde HTTP 500 para uma página normal (uma vez em cerca de 700 carregamentos durante o desenvolvimento). A navegação verifica o status, então isso aparece na hora como erro do servidor, e não como timeout de localizador.
- `TC-CLK-001` falha no WebKit headless porque os eventos de mouse sintéticos chegam com `screenX = 0`; ele é pulado nesse navegador, não contado como aprovado.
