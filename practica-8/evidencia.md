# Evidencia - Práctica 8: Pipeline verde + URL viva

## 1. Captura del run verde
![Run verde en Actions](captura-run-verde.png)

## 2. URL viva
https://RicaFlo.github.io/isw2-practicas/

## 3. ¿Qué corre mi pipeline y qué agregaría después?
Mi pipeline corre los tests de práctica 8 (suma), práctica 4 y práctica 5 en cada push y PR usando GitHub Actions con Node 24.
Agregaría un paso de lint con Oxlint o ESLint antes de los tests.
Sumaría pruebas E2E con Playwright para validar flujos completos.
Añadiría caché de dependencias en setup-node para acelerar los runs.
Integraría análisis de calidad con SonarCloud o CodeQL.