// Ruta: .docs/supabase/001-schema-tablas-heimdall.md
/**
@file 001-schema-tablas-heimdall.md
@description Manifiesto de Schema para las tablas de observabilidad.
@version 1.0.0
@author Metashark Props Team
*/
Schema de Tablas: Observatorio Heimdall

1. Tabla task_health_summary (El Sismógrafo de Salud)

Almacena una fila por cada tarea de negocio ejecutada. Optimizada para lecturas rápidas y dashboards.


SQL
CREATE TABLE public.task_health_summary (
    task_id TEXT PRIMARY KEY,
    task_name TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('SUCCESS', 'FAILURE')),
    duration_ms INT,
    "timestamp" TIMESTAMPTZ NOT NULL,
    user_id UUID REFERENCES auth.users(id),
    context JSONB,
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);
ALTER TABLE public.task_health_summary ENABLE ROW LEVEL SECURITY;

2. Tabla heimdall_events (La Bóveda Forense)

Almacena cada evento individual (incluyendo los pasos de una tarea) para un análisis detallado.

SQL
CREATE TABLE public.heimdall_events (
    event_id TEXT PRIMARY KEY,
    trace_id TEXT NOT NULL,
    task_id TEXT,
    step_name TEXT,
    event_name TEXT NOT NULL,
    status TEXT NOT NULL,
    "timestamp" TIMESTAMPTZ NOT NULL,
    duration_ms INT,
    payload JSONB,
    context JSONB,
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);
ALTER TABLE public.heimdall_events ENABLE ROW LEVEL SECURITY;

---
