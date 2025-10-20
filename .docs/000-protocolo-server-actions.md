// Ruta: .docs/000-protocolo-server-actions.md
/**
@file 002-protocolo-server-actions.md
@description Manifiesto Soberano y SSoT para la arquitectura de Server Actions.
@version 1.0.0
@author Metashark Props Team
*/
Manifiesto Soberano: Protocolo de Server Actions
1. Visión y Filosofía Raíz: "Confianza Cero, Validación Explícita, Ejecución Resiliente"
Este documento es la Única Fuente de Verdad (SSoT) que define la arquitectura y los patrones de diseño para cada Server Action en el ecosistema imobilia-props. Las Server Actions son el sistema nervioso de nuestra aplicación, la capa soberana que orquesta toda la lógica de negocio, el acceso a datos y las interacciones con servicios de terceros.
Nuestra filosofía es inmutable: cada acción es una transacción segura y atómica. No asumimos confianza; la forjamos a través de una validación rigurosa en cada paso, siguiendo un principio de "Confianza Cero".
2. Los Pilares de una Server Action de Élite
Toda Server Action, sin excepción, debe ser construida sobre los siguientes pilares:
Pilar I: El Contrato ActionResult
Toda Server Action DEBE retornar un objeto ActionResult<T>. Este contrato estandariza la comunicación con el cliente y erradica las excepciones no controladas a través de la red.
code
TypeScript
// Ruta: libs/shared/types/src/lib/action-result.type.ts (Ejemplo de ubicación)

export type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: { message: string } };```
Esto fuerza al cliente a manejar explícitamente tanto el éxito como el fallo, permitiendo una gestión de errores elegante y predecible.

### Pilar II: El "Triángulo de Seguridad"

Cada acción **DEBE** ejecutar un "triángulo de seguridad" antes de realizar cualquier operación crítica.

1.  **Autenticación y Autorización:** Verificar la sesión del usuario y sus permisos. Una acción falla de forma segura si la autorización no se cumple.
2.  **Validación de Entrada (Zod):** Validar el payload de entrada contra su schema de Zod correspondiente. Actúa como un "firewall de tipos" que previene la inyección de datos malformados.
3.  **Ejecución Segura:** Solo tras superar los filtros anteriores, se ejecuta la lógica de negocio, la cual **DEBE** estar envuelta en un bloque `try/catch` para manejar errores de ejecución inesperados.

### Pilar III: Ubicación y Fachada de Dominio

La lógica de negocio debe estar encapsulada por dominio para mantener un bajo acoplamiento.

*   **Ubicación Canónica:** Las Server Actions residirán en `libs/[dominio]/src/lib/actions/`.
*   **Fachada Pública:** Cada módulo de acciones (`property.actions.ts`) será exportado a través del `index.ts` de la librería, siguiendo el **Manifiesto de Convenciones y Arquitectura**.

### Pilar IV: Observabilidad Explícita

Cada Server Action es una "caja de cristal". El uso del `logger` es mandatorio para trazar su ciclo de vida.

*   `logger.info()` al inicio de la acción para registrar la invocación.
*   `logger.error()` dentro del bloque `catch` para registrar cualquier fallo con su contexto completo.

## 3. Ejemplo Canónico

Esta es la implementación de referencia que debe seguir toda Server Action.

```typescript
// Ruta: libs/properties/src/lib/actions/property.actions.ts

'use server';

import { z } from 'zod';
import { ActionResult } from '@imobilia/libs/shared/types'; // Asumiendo la creación de este tipo
import { Property, PropertySchema } from '../schemas/property.schema';
// import { createSupabaseServerClient } from '@imobilia/libs/shared/supabase'; // Asumiendo un helper
// import { logger } from '@imobilia/libs/shared/telemetry'; // Asumiendo un logger

// Usaremos un schema parcial para la creación, omitiendo campos generados por la DB
const CreatePropertySchema = PropertySchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export async function createProperty(
  input: z.infer<typeof CreatePropertySchema>
): Promise<ActionResult<Property>> {
  // logger.info('Iniciando acción: createProperty', { input });

  // --- Triángulo de Seguridad ---

  // 1. Autenticación (Ejemplo)
  // const supabase = await createSupabaseServerClient();
  // const { data: { user } } = await supabase.auth.getUser();
  // if (!user) {
  //   const error = { message: 'No autorizado' };
  //   logger.error('Error en createProperty: No autorizado', error);
  //   return { success: false, error };
  // }

  // 2. Validación de Entrada
  const validationResult = CreatePropertySchema.safeParse(input);
  if (!validationResult.success) {
    const error = { message: 'Datos de entrada inválidos' };
    // logger.error('Error en createProperty: Validación fallida', { issues: validationResult.error.issues });
    return { success: false, error };
  }

  // 3. Ejecución Segura
  try {
    const newPropertyData = validationResult.data;

    // Lógica para insertar en la base de datos...
    // const { data: newProperty, error: dbError } = await supabase
    //   .from('properties')
    //   .insert({ ...newPropertyData, user_id: user.id })
    //   .select()
    //   .single();

    // if (dbError) {
    //   throw new Error(dbError.message);
    // }

    // Simulación de éxito
    const newProperty: Property = {
        ...newPropertyData,
        id: 'mock-uuid-123',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };


    return { success: true, data: newProperty };
  } catch (e) {
    const error = { message: 'No se pudo crear la propiedad.' };
    // logger.error('Error en createProperty: Excepción de ejecución', { originalError: (e as Error).message });
    return { success: false, error };
  }
}

---

