<p align="center"><img src="assets/qantra-logo-oficial.svg" width="320" alt="Qantra"></p>

# Qantra Open Examples

Exemplos públicos de qualidade de software: requisito, plano de testes, casos e scripts Playwright prontos para estudar e adaptar. Sem código privado, sem dados de cliente.

[![CI](https://github.com/danielsilva2/qantra-open-examples/actions/workflows/ci.yml/badge.svg)](https://github.com/danielsilva2/qantra-open-examples/actions/workflows/ci.yml)
![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33)
![License](https://img.shields.io/badge/license-MIT-blue)

## Exemplos
| Exemplo | O que mostra |
|---|---|
| [01 Login](examples/01-login/) | Requisito, plano, casos, Playwright |
| [02 Checkout](examples/02-checkout/) | Fluxo compra, borda, pagamento sandbox |
| [03 API Usuários](examples/03-api-usuarios/) | Contrato REST, positivo, negativo, segurança |

## Como rodar
```bash
npm install
npx playwright install chromium
npm test
```

## Estrutura
Cada exemplo segue o fluxo Qantra: requisito → plano → casos → script → evidência.

## Stack
Playwright, TypeScript, GitHub Actions.

## Licença
MIT. Autor: Daniel Nascimento, QA / Test Automation, ISTQB CTFL.
