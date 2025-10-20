// Ruta: libs/shared/telemetry/src/lib/telemetry.ts
/**
@file telemetry.ts
@description SSoT para el Logger Soberano del Protocolo Heimdall.
@version 1.0.0
@author Metashark Props Team
*/
import { createId } from '@paralleldrive/cuid2';
// --- Tipos y Contratos ---
type EventStatus = "SUCCESS" | "FAILURE" | "IN_PROGRESS";
interface EventIdentifier {
domain: string;
entity: string;
action: string;
}
interface HeimdallEvent {
eventId: string;
traceId: string;
taskId?: string;
event: EventIdentifier;
title: string;
status: EventStatus;
stepName?: string;
timestamp: string;
duration?: number;
payload?: Record<string, unknown>;
context: {
runtime: "browser" | "server";
path?: string;
};
}
// --- Lógica del Emitter ---
const isBrowser = typeof window !== 'undefined';
const TELEMETRY_QUEUE_KEY = 'heimdall_queue_v1';
const MAX_BATCH_SIZE = 50;
const tasks = new Map<string, { name: string; startTime: number; event: EventIdentifier }>();
function _createAndQueueEvent(event: Omit<HeimdallEvent, 'eventId' | 'timestamp' | 'context'>): void {
const fullEvent: HeimdallEvent = {
...event,
eventId: createId(),
timestamp: new Date().toISOString(),
context: {
runtime: isBrowser ? 'browser' : 'server',
path: isBrowser ? window.location.pathname : undefined,
},
};
if (isBrowser) {
try {
const queue: HeimdallEvent[] = JSON.parse(localStorage.getItem(TELEMETRY_QUEUE_KEY) || '[]');
queue.push(fullEvent);
localStorage.setItem(TELEMETRY_QUEUE_KEY, JSON.stringify(queue));
if (queue.length >= MAX_BATCH_SIZE) {
flushTelemetryQueue(false);
}
} catch (error) {
console.warn('[Heimdall] Fallo al escribir en la cola de localStorage.', { error });
}
} else {
// En el servidor, podríamos tener otra lógica (ej. enviar a un servicio de log)
// Por ahora, solo lo mostramos en consola.
console.log(JSON.stringify(fullEvent, null, 2));
}
}
export async function flushTelemetryQueue(isUnloading = false): Promise<void> {
if (!isBrowser) return;
const queueJson = localStorage.getItem(TELEMETRY_QUEUE_KEY);
if (!queueJson) return;
const eventsToFlush: HeimdallEvent[] = JSON.parse(queueJson);
if (eventsToFlush.length === 0) return;
localStorage.setItem(TELEMETRY_QUEUE_KEY, JSON.stringify([]));
const payload = { events: eventsToFlush };
const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
try {
const endpoint = '/api/telemetry/ingest';
if (isUnloading && navigator.sendBeacon) {
if (!navigator.sendBeacon(endpoint, blob)) throw new Error('sendBeacon falló.');
} else {
const response = await fetch(endpoint, {
method: 'POST',
body: blob,
keepalive: true,
});
if (!response.ok) throw new Error(El servidor respondió con ${response.status});
}
} catch (error) {
console.warn('[Heimdall] Fallo al enviar lote. Re-encolando eventos.', { error });
const currentQueue: HeimdallEvent[] = JSON.parse(localStorage.getItem(TELEMETRY_QUEUE_KEY) || '[]');
const newQueue = [...eventsToFlush, ...currentQueue];
localStorage.setItem(TELEMETRY_QUEUE_KEY, JSON.stringify(newQueue));
}
}
// --- Interfaz Pública del Logger ---
export const logger = {
startTask: (event: EventIdentifier, title: string, context?: Record<string, unknown>): string => {
const taskId = task-${createId()};
tasks.set(taskId, { name: title, startTime: performance.now(), event });
const taskEvent = {
event,
title,
traceId: taskId,
taskId,
status: 'IN_PROGRESS' as EventStatus,
context,
};
_createAndQueueEvent(taskEvent as any); // Cast temporal mientras adaptamos la interfaz
return taskId;
},
taskStep: (taskId: string, stepName: string, status: EventStatus, payload?: Record<string, unknown> | null): void => {
const task = tasks.get(taskId);
if (!task) return;
const stepEvent = {
event: { ...task.event, action: STEP:${stepName} },
title: stepName,
traceId: taskId,
taskId,
stepName,
status,
payload,
};
_createAndQueueEvent(stepEvent as any);
},
endTask: (taskId: string, finalStatus: 'SUCCESS' | 'FAILURE'): void => {
const task = tasks.get(taskId);
if (!task) return;
const duration = performance.now() - task.startTime;
const endEvent = {
event: task.event,
title: task.name,
traceId: taskId,
taskId,
status: finalStatus,
duration,
};
_createAndQueueEvent(endEvent as any);
tasks.delete(taskId);
},
};
