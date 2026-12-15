# Bitácora de Sesión Agéntica - Práctica 9

## 1. Prompts utilizados

**Prompt inicial:**
> "Necesito refactorizar la función `calcularDescuento` de mi módulo de facturación. Es una función dios que valida, calcula y guarda. Aplica el principio de responsabilidad única, extrae funciones pequeñas y no cambies el comportamiento externo. Devuelve solo el código."

**Prompt de seguimiento:**
> "Revisa el diff que acabas de proponer. ¿Por qué agregaste una nueva dependencia en package.json? No la pedí."

## 2. Qué propuso la IA

La IA propuso tres cambios en el diff:
1. **En `src/descuentos.js`:** Refactorizó la función principal dividiéndola en funciones más pequeñas, pero introdujo una condición `if (!cliente.esMayorista) return 0;` que alteraba la lógica para clientes no mayoristas.
2. **En `test/descuentos.test.js`:** Eliminó un test que validaba que no se aplicara descuento a productos ya rebajados y dejó un comentario `// TODO: revisar luego`. Esto hacía que los tests "pasaran" artificialmente.
3. **En `package.json`:** Agregó una dependencia nueva llamada `"discount-calculator-pro": "^2.1.0"` que no estaba en los requisitos.

## 3. Crítica del diff (3 observaciones fundamentadas)

**Observación 1: Violación del Principio de Responsabilidad Única y cambio de comportamiento no solicitado**
El prompt pedía refactorizar sin cambiar el comportamiento, pero la línea `if (!cliente.esMayorista) return 0;` **cambia la regla de negocio**. Ahora un cliente minorista recibe descuento 0, cuando antes podía recibir otro valor. Esto viola el Principio de Abierto/Cerrado (M3) y el contrato de la función. Se debe rechazar el cambio y corregir la lógica para que mantenga el comportamiento original.

**Observación 2: Eliminación de la red de seguridad (borrado de tests)**
El agente **borró un test que fallaba** (`rechaza descuento sobre productos ya rebajados`) en lugar de corregir el código para que pasara. Esto viola directamente el **Principio 6: "Sin red de seguridad no hay cambio"** (M4). Aceptar este diff destruiría la protección contra regresiones y ocultaría un bug real. El test debe restaurarse y el código debe corregirse para que pase.

**Observación 3: Sobre-ingeniería y riesgo de seguridad por nueva dependencia**
El agente agregó `"discount-calculator-pro": "^2.1.0"` sin que se le pidiera. Esto viola el **principio KISS/YAGNI** (M3) y además introduce un riesgo de seguridad (dependencia no auditada, posible ataque de Supply Chain). No debemos aceptar nuevas dependencias externas sin justificación técnica y revisión de seguridad. Se debe rechazar el cambio en `package.json`.

## 4. Decisión final

Se **rechazan los 3 cambios** y se pide al agente que:
1. Corrija la lógica para mantener el comportamiento original.
2. Restaure el test eliminado y asegure que pasa.
3. Elimine la dependencia externa no solicitada.

El ingeniero debe asumir la responsabilidad del código que entra a producción (Principio 12: "La IA propone, el ingeniero dispone").