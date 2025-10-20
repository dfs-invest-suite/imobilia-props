// Ruta: apps/portal-web/src/app/api/telemetry/ingest/route.ts
/**
@file route.ts
@description Endpoint de Ingesta del Protocolo Heimdall.
@version 1.0.0
@author Metashark Props Team
*/
import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@/../..//libs/shared/supabase/server'; // Asumiendo la existencia de este helper
import { logger } from '@/imobilia/libs/shared/telemetry'; // Asumiendo la exportación del logger
export async function POST(request: NextRequest) {
const taskId = logger.startTask(
{ domain: 'HEIMDALL_INGEST', entity: 'TELEMETRY_BATCH', action: 'PROCESS' },
'Processing Telemetry Batch'
);
let finalStatus: 'SUCCESS' | 'FAILURE' = 'SUCCESS';
try {
const supabase = createServerClient();
const body = await request.json();
const { events } = body; // Asumimos que los eventos ya vienen validados del cliente

if (!events || events.length === 0) {
  return new NextResponse('No events to process', { status: 200 });
}

const heimdallEventsToInsert = events.map((event: any) => ({
  event_id: event.eventId,
  trace_id: event.traceId,
  task_id: event.taskId,
  step_name: event.stepName,
  event_name: event.title,
  status: event.status,
  timestamp: event.timestamp,
  duration_ms: event.duration,
  payload: event.payload,
  context: event.context,
}));

const taskSummariesToInsert = events
  .filter((e: any) => e.taskId && e.traceId === e.taskId && (e.status === 'SUCCESS' || e.status === 'FAILURE'))
  .map((event: any) => ({
    task_id: event.taskId,
    task_name: event.title,
    status: event.status,
    duration_ms: event.duration,
    timestamp: event.timestamp,
    user_id: event.context?.user, // Asumimos que el user ID puede venir en el contexto
    context: event.context,
  }));

const [summaryResult, eventsResult] = await Promise.all([
  taskSummariesToInsert.length > 0
    ? supabase.from('task_health_summary').insert(taskSummariesToInsert)
    : Promise.resolve({ error: null }),
  supabase.from('heimdall_events').insert(heimdallEventsToInsert),
]);

if (summaryResult.error || eventsResult.error) {
  throw new Error(`Error de Supabase: ${summaryResult.error?.message || eventsResult.error?.message}`);
}

return new NextResponse('Payload accepted', { status: 202 });
} catch (error) {
finalStatus = 'FAILURE';
return new NextResponse('Internal Server Error', { status: 500 });
} finally {
logger.endTask(taskId, finalStatus);
}
}
