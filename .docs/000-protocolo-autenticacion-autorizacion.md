// Ruta: .docs/000-protocolo-autenticacion-autorizacion.md
/**
@file 000-protocolo-autenticacion-autorizacion.md
@description Manifiesto Soberano y SSoT para el sistema de seguridad, autenticación y autorización.
@version 1.0.0
@author Metashark Props Team
*/
Manifiesto Soberano: Protocolo de Autenticación y Autorización
1. Visión y Filosofía Raíz: "Seguridad por Defecto, Acceso sin Fricción"
Este documento es la Única Fuente de Verdad (SSoT) que define la arquitectura de seguridad de imobilia-props. Nuestra filosofía se basa en dos principios inmutables:
Seguridad por Defecto: Cada capa de la aplicación, desde la base de datos hasta la interfaz de usuario, se construye asumiendo una política de "confianza cero". La seguridad no es una característica que se añade, sino la base sobre la que se construye todo lo demás.
Acceso sin Fricción: Un sistema seguro no tiene por qué ser engorroso. El objetivo es proporcionar una experiencia de autenticación fluida e intuitiva para los usuarios legítimos, mientras se mantienen barreras infranqueables para los actores no autorizados.
Supabase Auth es la SSoT canónica para la gestión de identidades y sesiones en todo el ecosistema.
2. Autenticación: ¿Quién eres?
La autenticación es el proceso de verificar la identidad de un usuario.
Pilar I: Flujo de Autenticación vía Server Actions
Toda la lógica de autenticación (inicio de sesión, registro, cierre de sesión, etc.) DEBE ser manejada exclusivamente por Server Actions dentro del dominio users. Estas acciones son la única capa autorizada para comunicarse directamente con Supabase Auth. Esto garantiza que las credenciales y los secretos nunca se expongan al cliente.
Pilar II: Gestión de Sesiones con Middleware
El archivo middleware.ts en la raíz de la aplicación es el guardián central de las rutas.
Responsabilidad: Interceptar las peticiones entrantes, validar la sesión del usuario a través de las cookies seguras gestionadas por los helpers de Supabase, y redirigir a los usuarios no autenticados que intenten acceder a rutas protegidas.
Rutas Protegidas: Se mantendrá una lista o patrón de rutas protegidas (ej. /dashboard/*, /profile) que activarán la verificación del middleware.
3. Autorización: ¿Qué tienes permitido hacer?
La autorización es el proceso de conceder o denegar el acceso a recursos específicos.
Pilar I: Row Level Security (RLS) como SSoT de Autorización
La principal línea de defensa para la autorización de datos es la Seguridad a Nivel de Fila (RLS) de PostgreSQL, gestionada a través de Supabase.
Directiva: Toda tabla que contenga datos específicos de un usuario (ej. properties, user_profiles) DEBE tener políticas de RLS habilitadas.
Principio: Las políticas asegurarán que una consulta a la base de datos, sin importar de dónde provenga (una Server Action o una API), solo pueda leer o modificar las filas que pertenecen al usuario autenticado (auth.uid()). Esto traslada la lógica de autorización a la capa más segura y cercana a los datos.
Pilar II: Verificación en Capa de Lógica
Aunque RLS es la defensa principal, cada Server Action que realice una operación sensible DEBE re-verificar la identidad y los permisos del usuario antes de ejecutar su lógica. Nunca se debe confiar implícitamente en que el cliente ha realizado las comprobaciones correctas.
4. Componentes Arquitectónicos Clave
Helpers de Supabase (@supabase/ssr): Se utilizará esta librería para gestionar de forma segura y unificada las sesiones a través de Server Components, Client Components, Server Actions y el Middleware.
Dominio users (libs/users/): Contendrá toda la lógica de negocio relacionada con la autenticación, incluyendo:
libs/users/src/lib/actions/auth.actions.ts: Server Actions para login, logout, etc.
libs/users/src/lib/schemas/auth.schema.ts: Schemas de Zod para validar formularios de login/registro.
Hook de Cliente (useUser): Se creará un hook de cliente (libs/users/src/lib/hooks/useUser.ts) que proporcionará acceso al estado de la sesión del usuario de forma sencilla en la UI.
5. Ejemplo Canónico: Middleware de Protección de Rutas
code
TypeScript
// Ruta: middleware.ts

import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options) {
          request.cookies.set({ name, value, ...options });
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          response.cookies.set({ name, value, ...options });
        },
        remove(name: string, options) {
          request.cookies.set({ name, value: '', ...options });
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          response.cookies.set({ name, value: '', ...options });
        },
      },
    }
  );

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const protectedPaths = ['/dashboard'];

  // Si el usuario no está autenticado e intenta acceder a una ruta protegida
  if (!session && protectedPaths.some(path => request.nextUrl.pathname.startsWith(path))) {
    // Redirigir a la página de inicio de sesión
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};

---


