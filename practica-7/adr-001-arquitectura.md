# ADR-001: Elección de Arquitectura para el Sistema de Gestión de Cobros

## Estado
Propuesto

## Contexto
El sistema de gestión de cobros necesita centralizar la información de la cartera de clientes (deudores), permitir la asignación de estos clientes a diferentes gestores de cobro, y registrar la fecha de la última gestión realizada. El objetivo principal del negocio es que los supervisores y la gerencia puedan ver "a grandes rasgos" (en tiempo real o de forma rápida) qué gestor tiene asignado a qué cliente y cuánto tiempo ha pasado desde la última interacción. El equipo de desarrollo es pequeño (2-3 personas) y el presupuesto inicial es cero.

## Opciones Consideradas

### Opción 1: Microservicios
Dividir el sistema en servicios independientes (ej. un servicio para la base de clientes, otro para la agenda de los gestores, otro para las llamadas).
*   **Pros:** Escalabilidad extrema y despliegue independiente.
*   **Contras:** Demasiada complejidad operativa para un equipo pequeño con presupuesto cero. La comunicación por red entre servicios añadiría latencia y costos innecesarios para consultas simples (como ver cuánto tiempo pasó desde la última llamada).

### Opción 2: Monolito Tradicional (Altamente acoplado)
Una sola aplicación donde la interfaz de usuario, las consultas a la base de datos y las reglas de negocio están mezcladas en un mismo archivo o estructura.
*   **Pros:** Rápido de empezar.
*   **Contras:** Si el día de mañana se necesita integrar un sistema de marcación telefónica (Softphone) o cambiar la base de datos, el código se rompería. No permite hacer pruebas unitarias fácilmente, lo cual es un riesgo al manejar datos financieros.

Se decide implementar la **Opción Monolito Modular**. 

Monolito Modular
Una sola aplicación (React + Supabase) pero con el código organizado internamente en módulos de negocio separados (Módulo de Clientes, Módulo de Gestores, Módulo de Reportes) aplicando los principios de Arquitectura Hexagonal.
*   **Pros:** Mantiene la simplicidad y el bajo costo del despliegue, pero garantiza que las reglas de negocio estén aisladas. Es fácil de testear y permite que la lógica de "asignación de cartera" no dependa de los detalles de la base de datos.
*   **Contras:** Requiere que el equipo mantenga la disciplina de no mezclar las capas.

Esta elección se fundamenta en el principio **KISS**, ya que no necesitamos la infraestructura de los microservicios para resolver un problema de gestión interna. Al usar Clean Architecture, separamos la lógica de negocio de los detalles técnicos. El uso de Supabase (PostgreSQL) permite que la base de datos sea relacional, lo cual es ideal para cruzar datos entre gestores y clientes de forma eficiente y sin latencia.

## Consecuencias
*   **Positivas:** Lanzamiento rápido a costo cero. La base de datos relacional facilitará las consultas cruzadas. Alta mantenibilidad.
*   **Negativas:** El equipo debe evitar caer en la tentación de poner lógica de negocio en los componentes de React. La mitigación es realizar pruebas unitarias en la capa de Dominio y hacer revisiones de código estrictas.

## Diagrama de Arquitectura

```mermaid
graph TD
    Supervisor[Supervisor / Gerente] --> UI[Interfaz de Usuario - React]
    Gestor[Gestor de Cobros] --> UI
    
    UI --> CasosDeUso[Capa de Aplicación - Casos de Uso]
    
    subgraph Dominio [Núcleo de Reglas de Negocio]
        MC[Módulo Clientes/Deudores]
        MG[Módulo Gestores]
        MA[Módulo Asignaciones]
    end
    
    CasosDeUso --> MC
    CasosDeUso --> MG
    CasosDeUso --> MA
    
    MC --> DB[(Base de Datos Relacional - Supabase)]
    MG --> DB
    MA --> DB
