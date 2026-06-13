# todosporangelito
Este es un proyecto con un fin estrictamente humanitario y social. Si deseas colaborar en la optimización del código, mejora de infraestructura o reportar algún bug, eres más que bienvenido a abrir un Pull Request o un Issue.  "Tu apoyo hoy, es su mañana. ¡Gracias por ser un ángel en su vida!"

# Todos Por Angelito 👶❤️ (`todosporangelito.help`)

Plataforma web de crowdfunding y recaudación de fondos solidaria, desarrollada localmente para centralizar el apoyo económico urgente para **Ángel Elías**, un bebé de 3 meses diagnosticado con Craneosinostosis en Guatemala.

El objetivo principal de este proyecto es democratizar y facilitar el proceso de donación en la región, permitiendo a los usuarios aportar de forma segura mediante tarjetas de crédito/débito de manera integrada, eliminando las barreras de las transferencias bancarias tradicionales manuales.

---

## 🚀 Características Clave

* **Donaciones en Tiempo Real:** Interfaz de usuario dinámica que muestra la barra de progreso, fondos alcanzados y total de donantes actualizados al instante.
* **Integración con Pasarela Local:** Conexión nativa con el API y Webhooks de **Recurrente.com** para el procesamiento seguro de pagos con tarjeta en Quetzales (GTQ).
* **UI/UX Empática y Transparente:** Diseño optimizado para móviles (Mobile-First) enfocado en la confianza, accesibilidad y velocidad de carga para ser compartido masivamente por WhatsApp y redes sociales.
* **Sección de Transparencia:** Despliegue de datos bancarios directos de la familia para canales tradicionales y validación del consentimiento de la campaña.

---

## 🛠️ Arquitectura y Stack Tecnológico

El proyecto está diseñado bajo una arquitectura desacoplada y eficiente para garantizar alta disponibilidad ante picos de tráfico de redes sociales:

* **Frontend:** [Indicar stack, ej. React / Vue / HTML5 + TailwindCSS] - Interfaz limpia, responsiva y optimizada para la conversión.
* **Backend:** [Indicar stack, ej. Node.js (Express) / Java Spring Boot] - API orientada a eventos encargada de procesar las notificaciones de pago.
* **Base de Datos:** [Indicar BD, ej. PostgreSQL / MongoDB] - Almacenamiento seguro de transacciones, logs de webhooks y estados de la campaña.
* **Actualizaciones en Vivo:** [Indicar tecnología, ej. WebSockets / Polling optimizado] - Sincronización de la barra de progreso en la UI sin necesidad de recargar la página.

---

## 💳 Flujo de Integración (Recurrente.com)

1. El donante selecciona o ingresa un monto en la interfaz de `todosporangelito.help`.
2. La plataforma redirige al checkout seguro de **Recurrente**.
3. Una vez procesado el pago con éxito, Recurrente dispara un **Webhook (POST)** hacia nuestro backend.
4. El backend valida el *payload*, actualiza los totales en la base de datos y notifica al frontend para renderizar el nuevo progreso en tiempo real.

---

## 🔧 Configuración del Entorno

Para levantar el proyecto localmente, duplica el archivo de variables de entorno y configura tus credenciales:

```bash
cp .env.example .env
