// Ruta: libs/shared/telemetry/src/lib/hooks/useHeimdall.ts
/**
@file useHeimdall.ts
@description Hook de efecto para inicializar el pipeline de telemetría de Heimdall.
@version 1.0.0
@author Metashark Props Team
*/
'use client';
import { useEffect } from 'react';
import { flushTelemetryQueue } from '../telemetry';
const BATCH_INTERVAL_MS = 15000;
export function useHeimdall(): void {
useEffect(() => {
const intervalId = setInterval(() => {
flushTelemetryQueue(false);
}, BATCH_INTERVAL_MS);
code

const handleBeforeUnload = () => {
  flushTelemetryQueue(true);
};

window.addEventListener('beforeunload', handleBeforeUnload);

return () => {
  handleBeforeUnload(); // Asegura un último flush al desmontar
  window.removeEventListener('beforeunload', handleBeforeUnload);
  clearInterval(intervalId);
};
}, []);
}
