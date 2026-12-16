# Plano de testes

[English](../test-plan.md) · **Português** · [Español](../es/test-plan.md)

## Escopo
Os 29 desafios listados em http://uitestingplayground.com/, mais uma verificação de navegação (smoke).
Fora do escopo: testes de segurança, testes de carga, auditoria completa de acessibilidade, regressão visual, viewports móveis.

## Abordagem
- **O comportamento esperado** vem do texto *Scenario* de cada página, das regras exibidas na tela e do script da página.
- **Casos do desafio (P0)** provam que o problema de automação proposto pela página foi resolvido.
- **Casos de caracterização** registram as armadilhas intencionais (cliques via DOM ignorados, campos cobertos) para que não sejam confundidas com defeitos.
- **Casos de validação e de borda** cobrem o tratamento de entradas onde a página tem campos.

## Prioridades
| Prioridade | Significado |
|---|---|
| P0 | O objetivo declarado do desafio |
| P1 | Comportamento secundário importante |
| P2 | Validação, casos de borda, diagnóstico |
| P3 | Menor / acessibilidade |

## Regras de automação
- Localizadores: papel, label, placeholder, texto; depois CSS/ID estáveis. IDs gerados nunca são usados.
- As esperas são baseadas em condições. Uma única espera fixa (Progress Bar) existe só para provar que nada acontece.
- `retries: 0`, 4 workers, contexto novo por teste.
- Testes que expõem um defeito conhecido têm a anotação `fail` (falha esperada) e a tag `@known-bug`.
- O CI (GitHub Actions) checa os tipos e roda a suíte no Chromium a cada push e pull request.

## Critérios de entrada e saída
- **Entrada:** alvo acessível.
- **Saída:** nenhum resultado inesperado; mesmo conjunto de falhas nas execuções repetidas no Chromium; todo caso executado ou pulado com motivo escrito; toda falha classificada como defeito, comportamento intencional, limitação da automação ou instabilidade do ambiente; relatórios gerados a partir dos resultados.

## Classificação de falhas
Uma asserção que falha contra uma regra declarada pela própria página só é registrada como defeito depois de reproduzida e de a causa ser verificada no código da página ou com um teste de controle.

## Riscos
| Risco | Tratamento |
|---|---|
| Site público de terceiros, sem SLA | Poucos workers; falhas de ambiente reportadas separadamente |
| Atrasos embutidos de 15 s | Timeouts maiores só nesses casos |
| Velocidade aleatória da barra de progresso | A diferença é registrada, não exigida como zero |
| Diferenças entre navegadores | Testes pulados com o motivo |

Casos de teste: [test-cases.md](test-cases.md).
