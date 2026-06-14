# Guía de Desarrollo para "Todos por Angelito"

Este documento sirve como una guía central para el desarrollo de la plataforma de crowdfunding "Todos por Angelito". Está diseñado para ser utilizado tanto por desarrolladores humanos como por agentes de IA de Cursor, asegurando un desarrollo consistente y ordenado.

## 1. Visión General del Proyecto

El objetivo es crear una plataforma web para recaudar fondos para el tratamiento médico de Ángel Elías. La plataforma debe ser segura, transparente y fácil de usar, especialmente en dispositivos móviles.

## 2. Arquitectura y Stack Tecnológico

La arquitectura debe ser desacoplada para garantizar la escalabilidad y el mantenimiento.

*   **Frontend:** Se utilizará **React con Vite y TailwindCSS**. El enfoque será "Mobile-First", garantizando una experiencia de usuario óptima en dispositivos móviles.
*   **Backend:** Se utilizará **Node.js con Express**. Será una API orientada a eventos para manejar las notificaciones de la pasarela de pago.
*   **Base de Datos:** Se utilizará **PostgreSQL** para almacenar transacciones, donantes y logs de webhooks.
*   **Actualizaciones en Tiempo Real:** Se implementarán **WebSockets** para actualizar la barra de progreso y otros datos en la UI sin necesidad de recargar la página.
*   **Pasarela de Pago:** La integración principal será con **Recurrente.com**.

## 3. Flujo de Desarrollo

El desarrollo se dividirá en las siguientes fases, y cada una tendrá su propia especificación en el directorio `specs`:

1.  **`spec-001-setup-proyecto.md`**: Configuración inicial del entorno de desarrollo (Frontend y Backend).
2.  **`spec-002-ui-donaciones.md`**: Desarrollo de la interfaz de usuario principal para realizar donaciones.
3.  **`spec-003-pasarela-pago.md`**: Integración con la pasarela de pago Recurrente.com.
4.  **`spec-004-backend-webhooks.md`**: Implementación del backend para recibir y procesar los webhooks de pago.
5.  **`spec-005-websockets.md`**: Implementación de la comunicación en tiempo real con WebSockets.
6.  **`spec-006-seccion-transparencia.md`**: Creación de la página de transparencia.

## 4. Skills de Cursor

Se crearán "skills" específicas en el directorio `.cursor/skills/` para automatizar tareas repetitivas y guiar a los agentes de IA en tareas complejas:

*   **`crear-componente-react.md`**: Skill para generar nuevos componentes de React siguiendo las convenciones del proyecto.
*   **`crear-endpoint-express.md`**: Skill para generar nuevos endpoints en el backend de Express.
*   **`desplegar-actualizacion.md`**: Skill para guiar el proceso de despliegue de nuevas versiones.

## 5. Instrucciones para Agentes de IA

Cuando trabajes en este proyecto, por favor, sigue estas directrices:

1.  **Lee esta guía (`guide.md`)** antes de comenzar cualquier tarea.
2.  **Consulta la especificación relevante** en la carpeta `specs` para la tarea actual.
3.  **Utiliza las skills disponibles** en `.cursor/skills/` siempre que sea posible.
4.  **Escribe código limpio, comentado y mantenible**.
5.  **Crea pruebas unitarias y de integración** para cada nueva funcionalidad.
