// Ruta: .docs/005-manifiesto-observabilidad-heimdall.md
/**
@file 005-manifiesto-observabilidad-heimdall.md
@description Manifiesto Soberano para el "Observatorio Heimdall" en imobilia-props.
@version 1.0.0
@author Metashark Props Team
*/
Manifiesto Soberano: El Observatorio Heimdall v1.0
1. Visión Holística: De la Telemetría a la Sabiduría Accionable
El Observatorio Heimdall es el sistema nervioso central de imobilia-props. Su propósito es capturar, persistir y analizar la telemetría de cada rincón de la aplicación para transformar datos crudos en inteligencia de negocio y diagnóstico.
Nuestra filosofía se basa en dos pilares:
Salud del Ecosistema: Monitorizar el rendimiento, la robustez y la integridad de cada componente, Server Action y librería.
Inteligencia de Usuario: Entender el comportamiento y los puntos de fricción de los usuarios para optimizar la experiencia y la conversión.
2. Arquitectura del Flujo de Telemetría
El sistema se basa en un logger isomórfico (cliente y servidor) que agrupa eventos en "Trazas" y los envía en lotes a un endpoint de ingesta dedicado.
code
Mermaid
graph TD
    subgraph "Capa de Emisión (Cliente/Servidor)"
        A[logger.startTask(...)] --> B[Ensambla Eventos en Memoria];
        B -- logger.taskStep() --> B;
        B -- logger.endTask() --> C{Despacha Lote de Eventos};
    end

    subgraph "Capa de Ingesta (Backend)"
        C -- POST --> D[/api/telemetry/ingest];
        D --> E[Valida y Persiste en Supabase];
    end

    subgraph "Capa de Persistencia (Supabase)"
        E -- Resumen de Tarea --> F(Tabla: task_health_summary);
        E -- Eventos Detallados --> G(Tabla: heimdall_events);
    end
3. Protocolo de Instrumentación (El Contrato de Código)
Toda la lógica de negocio y las interacciones de UI significativas DEBEN ser instrumentadas siguiendo este protocolo:
logger.startTask({domain, entity, action}, title): Inicia una tarea de negocio y devuelve un taskId único.
logger.taskStep(taskId, stepName, status, payload?): Registra un hito o paso intermedio dentro de una tarea.
logger.endTask(taskId, finalStatus): Marca la finalización de una tarea, calculando su duración total. DEBE ser llamado (idealmente en un bloque finally) para evitar tareas huérfanas.
Este manifiesto es la ley inmutable que rige toda la observabilidad del proyecto.

---

