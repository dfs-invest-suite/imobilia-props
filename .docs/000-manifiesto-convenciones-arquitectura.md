// Ruta: .docs/001-manifiesto-convenciones-arquitectura.md
/**
@file 001-manifiesto-convenciones-arquitectura.md
@description Manifiesto Soberano y SSoT para la arquitectura y convenciones de código.
@version 1.0.0
@author Metashark Props Team
*/
Manifiesto Soberano: Convenciones de Código y Arquitectura
1. Visión y Filosofía Raíz: "El Código Predecible es Código Escalable"
Este documento es la Única Fuente de Verdad (SSoT) que define la organización física y lógica de todo el código dentro del ecosistema imobilia-props. Una estructura predecible y coherente no es una simple preferencia estética; es el cimiento sobre el cual se construyen la escalabilidad, la mantenibilidad y una experiencia de desarrollador (DX) de élite.
Nuestra arquitectura DDD, concebida como un sistema de "piezas de Lego" modulares y plug and play, depende de estas convenciones para garantizar que cada pieza encaje perfectamente, sin ambigüedades ni acoplamientos indeseados.
2. Arquitectura de Directorios (El Mapa del Monorepo)
La estructura de nuestro monorepo gestionado por Nx es sagrada. Todo "aparato" de código debe residir en su ubicación canónica.
code
Code
imobilia-props/
├── apps/
│   └── portal-web/             # La aplicación Next.js principal para los clientes (aún por crear)
├── libs/
│   ├── properties/             # Dominio de Propiedades Inmobiliarias
│   │   ├── src/
│   │   │   ├── lib/
│   │   │   │   ├── actions/    # Server Actions del dominio
│   │   │   │   ├── components/ # Componentes "inteligentes" del dominio
│   │   │   │   └── schemas/    # Schemas de Zod del dominio
│   │   │   └── index.ts        # Fachada pública del dominio
│   ├── users/                  # Dominio de Usuarios y Autenticación
│   │   └── ...                 # (Sigue la misma estructura interna)
│   └── shared/                 # Librerías agnósticas y reutilizables
│       ├── ui/                 # Componentes de UI "tontos" (Button, Card, etc.)
│       ├── utils/              # Funciones de utilidad puras
│       └── telemetry/          # Lógica de observabilidad
└── packages/
    └── ...                     # (Reservado para herramientas o paquetes externos)
3. Convenciones de Nomenclatura (El Lenguaje Común)
La consistencia en la nomenclatura es innegociable.
Tipo de Archivo	Convención	Ejemplo
Directorios	kebab-case	libs/properties/, src/lib/server-actions/
Componentes React (.tsx)	PascalCase	PropertyCard.tsx, LoginForm.tsx
Hooks de React (.ts)	useCamelCase	useUserSession.ts
Schemas de Zod (.ts)	kebab-case.schema	property.schema.ts, user.schema.ts
Server Actions (.ts)	kebab-case.actions	property.actions.ts
Archivos de Utilidades (.ts)	kebab-case	format-currency.ts
Identificador en Código	Convención	Ejemplo
Variables y Funciones	camelCase	const propertyPrice = ...
Tipos e Interfaces	PascalCase	type Property = { ... }
Constantes Globales	UPPER_SNAKE_CASE	const MAX_PROPERTIES_PER_PAGE = 10;
4. Protocolo de Rutas de Importación (Las Autopistas del Código)
Para garantizar el desacoplamiento y la resiliencia a la refactorización, se establece el siguiente protocolo:
Uso Obligatorio de Alias de Módulo: Todas las importaciones que crucen los límites de una librería (lib) DEBEN usar los alias de ruta definidos por Nx en tsconfig.base.json.
Correcto ✅:
code
TypeScript
import { UserSchema } from '@imobilia/libs/users';
import { cn } from '@imobilia/libs/shared/utils';
Incorrecto ❌:
code
TypeScript
import { UserSchema } from '../../users/src/index';
Importaciones Relativas Permitidas: Las importaciones relativas (./ o ../) solo están permitidas para archivos que se encuentran dentro de la misma librería (lib).
5. Fronteras de Dominio (La Regla "Plug and Play")
Un dominio es una caja negra con una interfaz pública bien definida.
Fachada Pública (index.ts): Cada librería (properties, users, etc.) debe exponer públicamente sus aparatos (schemas, actions, componentes) a través de su archivo src/index.ts.
Prohibición de Acceso Interno: Está estrictamente prohibido que un dominio importe archivos directamente desde la estructura interna de otro dominio. Toda la comunicación entre dominios debe realizarse a través de sus fachadas públicas.
Correcto ✅:
code
TypeScript
// El dominio 'properties' importa desde la fachada de 'users'
import { User } from '@imobilia/libs/users';
Incorrecto ❌:
code
TypeScript
// El dominio 'properties' intenta acceder a un archivo interno de 'users'
import { User } from '@imobilia/libs/users/src/lib/schemas/user.schema';
6. Rol de la IA
Como tu asistente, mi misión es ser la guardiana de este manifiesto. En cada interacción:
Auditaré proactivamente el código para asegurar el cumplimiento de estas convenciones.
Propondré las refactorizaciones necesarias para alinear cualquier desviación.
Generaré todo nuevo código siguiendo rigurosamente estas reglas, garantizando que cada nueva pieza de Lego se integre perfectamente en el sistema.

---

