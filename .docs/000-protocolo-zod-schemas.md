// Ruta: .docs/000-protocolo-zod-schemas.md
/**
@file 000-protocolo-zod-schemas.md
@description Manifiesto Soberano y SSoT para el uso de Zod como contrato de datos.
@version 1.0.0
@author Metashark Props Team
*/
Manifiesto Soberano: Contratos de Datos con Zod
1. Visión y Filosofía Raíz: "El Schema es el Contrato Inmutable"
Este documento establece el protocolo de uso obligatorio de Zod como la Única Fuente de Verdad (SSoT) para la definición de la estructura de datos en todo el ecosistema imobilia-props.[1][2] Nuestra arquitectura modular, inspirada en el Domain-Driven Design (DDD) y un enfoque "plug and play", depende de contratos de datos claros y explícitos para funcionar con resiliencia.[4][5][6][7]
Un schema de Zod no es solo un validador; es el contrato soberano que define la forma y el tipo de los datos que fluyen a través de las fronteras de nuestros dominios. Elimina la ambigüedad y garantiza que cada componente, servicio o acción opere sobre una estructura de datos predecible y segura.
2. Principios Inmutables
Todo el código desarrollado en este proyecto debe adherirse a los siguientes principios sin excepción:
Pilar I: Zod como Única Fuente de Verdad (SSoT)
Toda entidad de datos (ej. Propiedad, Usuario, etc.) debe tener un schema de Zod que la defina. Este schema es la fuente canónica de la estructura de datos.[1][2]
Pilar II: Inferencia de Tipos desde la SSoT
Todos los tipos de TypeScript (type o interface) para nuestras entidades de datos DEBEN ser inferidos directamente del schema de Zod correspondiente, utilizando z.infer<typeof MiSchema>. Esto garantiza que los tipos y las validaciones nunca diverjan.
Pilar III: Validación Explícita en las Fronteras del Dominio
Los schemas de Zod deben ser utilizados para validar datos en cada punto de entrada a un dominio o capa lógica. Esto incluye, pero no se limita a:
Entradas de Server Actions: Toda Server Action debe validar sus argumentos con un schema de Zod.
Respuestas de APIs externas: Los datos recibidos de servicios de terceros deben ser parseados y validados antes de su uso.
Props de Componentes Complejos: Los componentes que reciben objetos de datos complejos como props deben definir un schema para validar esa estructura.
Pilar IV: Cero Tolerancia al tipo any
El uso de any está estrictamente prohibido. La seguridad de tipos que Zod proporciona elimina la necesidad de any para nuestras entidades de datos. Para datos de origen verdaderamente desconocido, se debe utilizar unknown y validarlo con un schema de Zod.
3. Aplicación en la Arquitectura imobilia-props
Ubicación Canónica de los Schemas
Para mantener la cohesión y el bajo acoplamiento de nuestra arquitectura DDD, los schemas de Zod residirán dentro del dominio al que pertenecen. La estructura será la siguiente:
code
Code
libs/
├── properties/
│   ├── src/
│   │   ├── lib/
│   │   │   └── schemas/
│   │   │       ├── property.schema.ts
│   │   │       └── ...
├── users/
│   ├── src/
│   │   ├── lib/
│   │   │   └── schemas/
│   │   │       ├── user.schema.ts
│   │   │       └── ...
└── shared/
    └── schemas/
        └── ...
Ejemplo Práctico
A continuación se muestra la implementación canónica para una entidad Property:
code
TypeScript
// Ruta: libs/properties/src/lib/schemas/property.schema.ts

import { z } from 'zod';

/**
 * @const PropertySchema
 * @description Define el contrato de datos para una propiedad inmobiliaria.
 *              Esta es la SSoT para la estructura de una propiedad.
 */
export const PropertySchema = z.object({
  id: z.string().uuid("El ID debe ser un UUID válido."),
  title: z.string().min(5, "El título debe tener al menos 5 caracteres."),
  description: z.string().optional(),
  price: z.number().positive("El precio debe ser un número positivo."),
  bedrooms: z.number().int().min(0, "El número de habitaciones no puede ser negativo."),
  bathrooms: z.number().int().min(1, "Debe haber al menos un baño."),
  // ... otros campos relevantes
  createdAt: z.string().datetime("La fecha de creación debe ser válida."),
  updatedAt: z.string().datetime("La fecha de actualización debe ser válida."),
});

/**
 * @type Property
 * @description Infiere el tipo TypeScript para una propiedad a partir del schema.
 *              Garantiza que el tipado y la validación estén siempre sincronizados.
 */
export type Property = z.infer<typeof PropertySchema>;
4. Protocolo de Implementación
Nuevo Código: Todo nuevo desarrollo que involucre entidades de datos debe comenzar con la creación o actualización del schema de Zod correspondiente.
Código Existente: Se priorizará la refactorización del código existente para adoptar este protocolo, comenzando por las Server Actions y las interacciones con la base de datos.
Rol de la IA: Como tu asistente, mi responsabilidad es hacer cumplir este manifiesto en cada entrega de código. Propondré activamente la creación de schemas y la refactorización necesaria para alinear cualquier código con este estándar de calidad.

---


