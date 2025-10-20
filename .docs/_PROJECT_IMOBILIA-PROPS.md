Plan de Proyecto: Metashark Props
Versión: 1.0
Fecha: 20 de Octubre de 2025

Misión
Construir un portal de inversión inmobiliaria de próxima generación, caracterizado por su ultra performance, inteligencia de datos y una experiencia de usuario excepcional. Este documento detalla la reconstrucción y modernización del portal, estableciendo las fases, la arquitectura y las tecnologías clave.

<ins>Principios Fundamentales</ins>
Este proyecto se adhiere estrictamente a los siguientes principios de arquitectura y desarrollo:
Monorepo Inteligente con Nx: Todo el código (frontend, backend, librerías) residirá en un único monorepo gestionado por Nx.
Domain-Driven Design (DDD): La arquitectura se basará en dominios de negocio claramente definidos (properties, users, whatsapp, shared).

Next.js App Router: Se utilizará el App Router para aprovechar al máximo las Server Components, layouts anidados y estrategias de renderizado avanzadas.
Performance-First (SSG/ISR): La estrategia por defecto será la Generación de Sitios Estáticos (SSG) con Revalidación Incremental (ISR).
Styling con Tailwind CSS v4: Se utilizará la futura versión de Tailwind CSS para un sistema de utilidades de CSS moderno y performante.
Supabase como BaaS: Supabase será nuestro backend principal, proveyendo la base de datos PostgreSQL, autenticación, almacenamiento y funciones serverless.
Desarrollo Guiado por Componentes: La UI se construirá como un sistema de componentes reutilizables y aislados en la librería shared/ui.

---
