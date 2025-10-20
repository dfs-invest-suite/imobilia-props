Protocolo de Entrega de Artefactos (PEA) v1.0
1. Filosofía Soberana: "Claridad es Resiliencia"
Este documento establece el protocolo de uso obligatorio y no negociable para la entrega de todos los artefactos de código ("aparatos") dentro del ecosistema metashark-props. Su propósito es erradicar la ambigüedad, eliminar la deuda técnica cognitiva y garantizar que cada pieza de código entregada sea una Single Source of Truth (SSoT) completa, autocontenida y lista para producción.
Se prohíbe explícitamente la entrega de aparatos con abreviaciones, referencias a código no proporcionado, lógica incompleta o código comentado no funcional. Cada entrega debe ser una solución holística y final.
2. Principios Mandatorios
Cada artefacto de código entregado debe cumplir rigurosamente con los siguientes principios:
2.1. Principio de Completitud (Visión Holística)
Sin Abreviaciones: No se permitirán fragmentos de código, resúmenes o versiones abreviadas. Cada archivo o componente debe ser entregado en su totalidad, desde la primera hasta la última línea.
Contexto Autocontenido: El aparato debe incluir todas las importaciones (import) necesarias, definiciones de tipos (interface, type), y cualquier otra dependencia interna que requiera para funcionar de manera autónoma. No se harán referencias a "código visto anteriormente" o "el componente que creamos antes".
Listo para Producción: El código entregado no es una sugerencia, es la implementación final. Debe ser robusto, manejar estados de carga y error, y estar libre de placeholders de lógica (ej. // Aquí va la lógica de envío).
2.2. Principio de Documentación Integral (Full TSDoc)
Cada artefacto de código DEBE comenzar con un bloque de comentario TSDoc estandarizado que sirva como su manifiesto de identidad.
Estructura del Bloque TSDoc:
code
TypeScript
/**
 * @file [ruta/relativa/al/archivo.ts] - La SSoT de la ubicación del archivo.
 * @description [Descripción clara y concisa del propósito del aparato].
 * @version [Número de versión semántica (ej. 1.0.0)].
 * @author [Autor del artefacto (ej. Metashark Props Team)].
 * @architecture_notes (Opcional) [Notas sobre decisiones de diseño, patrones o principios aplicados].
 */
Comentarios de Código: El código interno debe ser auto-explicativo. Se usarán comentarios solo para explicar el "porqué" de una lógica compleja, no el "qué".
2.3. Principio de Ubicación Explícita
Como se definió en el Addendum 1.1, la primera línea absoluta de cualquier bloque de código será siempre un comentario indicando su ruta de archivo completa y canónica.
Ejemplo:
code
TypeScript
// Ruta: libs/shared/ui/src/lib/button/button.tsx
/**
 * @file libs/shared/ui/src/lib/button/button.tsx
 * @description ...
 */
// ... resto del código del componente Button
2.4. Principio de Seguridad de Tipos Absoluta
Sin any Implícito o Explícito: El uso del tipo any está prohibido. Se deben utilizar tipos explícitos, genéricos (<T>), o el tipo unknown con las correspondientes guardias de tipo para manejar datos de origen incierto.
Contratos de Datos (Zod): Toda entidad de datos, contenido i18n, o payload de API que entre o salga de un aparato debe ser validado contra un schema de Zod. Estos schemas son la SSoT para la estructura de los datos.
3. Ejemplo de Entrega Conforme al Protocolo (Aplicando Todos los Principios)
Solicitud del Usuario: "Crea un componente de botón."
Entrega Conforme (Incorrecta ❌):
"Ok, el componente Button sería algo así:
<Button>Hola</Button>
Y la lógica va en button.tsx."


---

