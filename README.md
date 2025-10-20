<div align="center">
  <!-- Reemplazar con el logo de Imobilia Props -->
  <img src="URL_DEL_LOGO" alt="Logo de Imobilia Props" width="150"/>
  <h1>Imobilia Props: Portal Inmobiliario de Próxima Generación</h1>
  <p>
    <strong>Una arquitectura soberana y <i>mobile-first</i> para portales de inversión inmobiliaria, caracterizada por su ultra performance, inteligencia de datos y una experiencia de usuario de élite.</strong>
  </p>
  <p>
    <img src="https://img.shields.io/badge/build-passing-brightgreen.svg" alt="Estado del Build"/>
    <img src="https://img.shields.io/badge/quality-elite-blueviolet.svg" alt="Calidad del Código"/>
    <img src="https://img.shields.io/badge/stack-Next.js%20%7C%20Supabase-orange.svg" alt="Stack Tecnológico"/>
    <img src="https://img.shields.io/badge/design-Mobile%20First-pink.svg" alt="Diseño Mobile First"/>
  </p>
</div>

---

**Imobilia Props** es la materialización de un portal inmobiliario moderno, construido sobre los principios de **Domain-Driven Design (DDD)**, **Performance-First** y un enfoque de diseño **Mobile-First**. A través de un monorepo inteligente Nx, orquestamos un ecosistema de aplicaciones y librerías desacopladas que funcionan en perfecta sinergia para ofrecer una experiencia fluida en cualquier dispositivo.

## ✨ Características Principales

Este proyecto está diseñado para ser una solución integral y de alta gama para el sector inmobiliario, incluyendo:

-   **📱 Diseño Mobile-First:** Cada componente y vista se diseña y construye priorizando la experiencia en dispositivos móviles, garantizando una usabilidad y rendimiento impecables, que luego escalan elegantemente a pantallas más grandes.
-   **🚀 Ultra Performance:** Estrategia de renderizado **Static-First (SSG/ISR)** con Next.js App Router para tiempos de carga casi instantáneos, crucial para usuarios móviles con conexiones variables.
-   **🏗️ Arquitectura DDD "Plug & Play":** Monorepo Nx donde cada dominio de negocio (`properties`, `users`, `payments`) es una librería independiente y reutilizable, facilitando el mantenimiento y la escalabilidad.
-   **🎨 UI/UX de Élite:** Construido con **Tailwind CSS v4**, componentes `shadcn/ui` y animaciones `framer-motion` para una experiencia memorable. Soporte nativo para theming **Claro y Oscuro**.
-   **🌐 Internacionalización (i18n) a Escala:** Preparado para **128 idiomas**, con enrutamiento inteligente basado en la preferencia del usuario (cookie), su ubicación (IP), o la configuración de su navegador (`Accept-Language`).
-   **🔭 Observabilidad Holística (Logging):** Sistema de logging isomórfico (cliente y servidor) que captura desde interacciones de usuario hasta el rendimiento de las Server Actions, persistiendo los datos en Supabase para análisis forense y monitorización de la salud del sistema.
-   **🧠 Sistema de Inteligencia de Visitantes:**
    -   **Tracking de Origen:** Middleware que perfila a cada visitante, capturando `fingerprint`, `UTM tags`, `geolocalización` y `user-agent`.
    -   **Píxeles de Marketing:** Integración nativa con **Google Analytics 4** y **Píxeles de Meta (Facebook/Instagram)** para un seguimiento preciso de campañas y conversiones.
-   **🔐 Autenticación y Dashboards por Rol:** Sistema de login propio sobre **Supabase Auth**, con dashboards dedicados y protegidos para **Clientes**, **Administradores** y **Desarrolladores**.
-   **💳 Área de Pagos Integrada:**
    -   Pasarela de pago segura para procesar transacciones con **tarjeta de crédito**.
    -   Soporte para métodos de pago locales como **PIX** (para el mercado brasileño).
-   **🏢 Showroom Virtual de Propiedades:** Páginas de detalle inmersivas para cada propiedad, con galerías de imágenes optimizadas y capacidad para integrar tours virtuales 360°.
-   **✍️ Ecosistema de Contenido (CMS):** Un **Blog** integrado y una sección de **Noticias Inmobiliarias** para estrategias de Inbound Marketing.
-   **📊 Widget de Indicadores Económicos:** Componente dinámico para mostrar datos relevantes del mercado inmobiliario en tiempo real (ej. tasas de interés, valorización por zona).
-   **📧 Comunicación y Captura de Leads:** Formulario de suscripción a **Newsletter** y sistema de contacto centralizado para la gestión de clientes potenciales.

## 🏛️ Pila Tecnológica

| Dominio                   | Tecnologías Clave                                                              |
| ------------------------- | ------------------------------------------------------------------------------ |
| **Framework**             | Next.js 14+ (App Router)                                                       |
| **Backend & Base de Datos** | Supabase (PostgreSQL, Auth, Storage, Edge Functions)                           |
| **Arquitectura**          | Monorepo Nx con Domain-Driven Design (DDD)                                     |
| **Estilos y UI**          | Tailwind CSS v4, shadcn/ui, Radix UI, Framer Motion                            |
| **Gestión de Estado**     | Zustand (Cliente), React Server Components (Servidor)                          |
| **Validación de Datos**   | Zod (Contratos de datos de frontend a backend)                                 |
| **Observabilidad**        | Sistema de Logging "Heimdall" (propio) con persistencia en Supabase            |
| **Analíticas & Tracking** | Google Analytics 4, Meta Pixel                                                 |
| **Pagos**                 | Stripe (Tarjetas de crédito, PIX)                                              |
| **Internacionalización**  | `next-intl`, Enrutamiento por Locale                                           |

## 🏁 Primeros Pasos (Getting Started)

1.  **Clonar:** `git clone https://URL_DEL_REPOSITORIO.git imobilia-props`
2.  **Instalar:** `cd imobilia-props && pnpm install`
3.  **Configurar Entorno:**
    -   Copia `.env.local.example` a `.env.local`.
    -   Rellena **todas** las variables de entorno, especialmente las de `Supabase`, `Stripe`, `Google Analytics` y `Meta Pixel`.
4.  **Iniciar Desarrollo:** `pnpm nx serve portal-web`
5.  Accede a `http://localhost:4200`.

## 📂 Arquitectura del Proyecto

El proyecto sigue una estructura clara que separa las aplicaciones (puntos de entrada) de las librerías de lógica de negocio y UI.
/
├── apps/
│ ├── portal-web/ # Aplicación Next.js principal (Cliente)
│ ├── admin-dashboard/ # Dashboard de Administración
│ └── user-dashboard/ # Dashboard de Usuario
└── libs/
├── shared/ # Código agnóstico y reutilizable
│ ├── ui/ # Componentes de UI "tontos" (Button, Card)
│ ├── utils/ # Helpers y Hooks
│ └── feature-logger/ # El sistema de observabilidad (Heimdall)
├── properties/ # Dominio de Propiedades
│ ├── data-access/ # Lógica de Supabase, Server Actions
│ └── feature-search/ # Componentes "inteligentes" para búsqueda
├── users/ # Dominio de Usuarios
│ ├── data-access/ # Lógica de autenticación
│ └── feature-auth/ # Formularios de Login/Registro
└── payments/ # Dominio de Pagos
└── data-access/ # Lógica de integración con Stripe
