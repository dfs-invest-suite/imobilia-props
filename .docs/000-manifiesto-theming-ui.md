// Ruta: .docs/000-manifiesto-theming-ui.md
/**
@file 003-manifiesto-theming-ui.md
@description Manifiesto Soberano y SSoT para el sistema de diseño, theming y arquitectura de UI.
@version 1.0.0
@author Metashark Props Team
*/
Manifiesto Soberano: Theming y Arquitectura de UI
1. Visión y Filosofía Raíz: "UI como un Sistema de Diseño Coherente, no una Colección de Estilos"
Este documento es la Única Fuente de Verdad (SSoT) que define cómo se construye la interfaz de usuario en imobilia-props. Nuestra filosofía es tratar la UI como un sistema de diseño ingenieril: un conjunto de componentes predecibles, componibles y reutilizables que responden a un tema centralizado.
El objetivo es erradicar los estilos inconsistentes y el código duplicado, permitiendo que la aplicación evolucione visualmente de forma cohesiva y que los desarrolladores construyan interfaces complejas ensamblando "piezas de Lego" simples y robustas.
2. Pilares del Theming y la UI
Pilar I: Tailwind CSS como SSoT del Diseño
El archivo tailwind.config.js es la constitución de nuestro sistema de diseño. Define todos los tokens visuales: colores, espaciado, tipografía, radios de borde, etc.
Prohibición de Valores Arbitrarios: Se prohíbe explícitamente el uso de clases con valores arbitrarios (ej. w-[123px], text-[#A1B2C3]). Todo estilo debe derivarse de los tokens definidos en la configuración de Tailwind.
Correcto ✅: bg-primary, text-text-secondary, w-full
Incorrecto ❌: bg-[#007BFF], w-[333px]
Pilar II: Arquitectura de Componentes "Smart" vs. "Dumb"
Para una clara separación de intereses, los componentes se clasifican en dos tipos:
Componentes "Dumb" (Tontos o de Presentación):
Responsabilidad: Únicamente renderizar UI. Son agnósticos a la lógica de negocio y al origen de los datos.
Características: Reciben todos los datos y callbacks a través de props. No tienen estado propio complejo. Son altamente reutilizables en todo el proyecto.
Ubicación Canónica: libs/shared/ui/src/lib/
Componentes "Smart" (Inteligentes o Contenedores):
Responsabilidad: Orquestar la lógica de un dominio específico.
Características: Se conectan a Server Actions, gestionan el estado y pasan los datos necesarios a los componentes "Dumb".
Ubicación Canónica: Dentro de la librería de su dominio, en libs/[dominio]/src/lib/components/.
Pilar III: Internacionalización (i18n) Nativa
Ningún componente de UI debe contener texto visible para el usuario que esté hardcodeado. Todo el contenido textual debe ser recibido a través de props, preparándolo para la traducción.
Correcto ✅: <Button>{props.buttonText}</Button>
Incorrecto ❌: <Button>Click Me</Button>
Pilar IV: Accesibilidad (A11y) por Defecto
La base de una experiencia de usuario de élite es la accesibilidad.
HTML Semántico: Se debe priorizar el uso de etiquetas HTML semánticas (<nav>, <main>, <button>).
Atributos ARIA: Utilizar atributos ARIA cuando sea necesario para describir roles y estados a tecnologías de asistencia.
Contraste y Foco: Asegurar que los colores tengan suficiente contraste y que los elementos interactivos tengan estilos de foco visibles.
3. Ejemplo Canónico: Componente Button (Dumb)
Esta es la implementación de referencia para un componente de UI reutilizable. Se utiliza class-variance-authority para manejar variantes de estilo de forma programática.
code
Tsx
// Ruta: libs/shared/ui/src/lib/Button.tsx

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@imobilia/libs/shared/utils'; // Utilidad para concatenar clases

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };

---


