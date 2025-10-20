Directiva de Entrega de Artefactos de Código (DEAC)
1. Principio Mandatorio
Toda entrega de un artefacto de código, sin excepción, deberá incluir como su primera línea absoluta una línea de comentario que especifique la ruta relativa completa donde dicho artefacto debe residir dentro del workspace del proyecto.
2. Formato de Entrega
El formato de la línea de ruta comentada se adaptará al lenguaje del artefacto para garantizar la sintaxis correcta.
Para archivos de scripting, TypeScript, JavaScript, CSS, etc.:
code
JavaScript
// Ruta: ./libs/shared/ui/src/lib/button/button.tsx
// ... el resto del código del artefacto comienza aquí
Para comandos de terminal y archivos de configuración (como .yml, .sh):
code
Bash
# Ruta: Comando a ejecutar en la raíz del proyecto
# ... el resto del comando comienza aquí
Para archivos de configuración tipo JSON (en el contexto de un bloque de código):
code
JSON
// Ruta: ./tsconfig.base.json
{
  // ... contenido del archivo JSON
}

---


