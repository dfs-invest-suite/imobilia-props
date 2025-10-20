// Ruta: libs/shared/ui/src/lib/HeimdallInitializer.tsx
/**
@file HeimdallInitializer.tsx
@description Componente "headless" para activar la telemetría de Heimdall en el cliente.
@version 1.0.0
@author Metashark Props Team
*/
'use client';
import { useHeimdall } from '@imobilia/libs/shared/telemetry/hooks'; // Asumiendo la ruta del hook
export function HeimdallInitializer(): null {
useHeimdall();
return null;
}
