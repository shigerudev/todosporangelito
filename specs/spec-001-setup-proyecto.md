# Spec-001: Configuración del Proyecto

## Objetivo

Establecer la estructura inicial y las dependencias para los proyectos de Frontend y Backend, permitiendo un entorno de desarrollo local funcional.

## Tareas

### 1. Frontend (React + Vite + TailwindCSS)

1.1. Crear un nuevo proyecto de React utilizando Vite en un directorio llamado `frontend`.
    - Comando: `npm create vite@latest frontend -- --template react`

1.2. Instalar y configurar TailwindCSS en el proyecto de Vite.
    - Seguir la guía oficial: [Install Tailwind CSS with Vite](https://tailwindcss.com/docs/guides/vite)

1.3. Crear la siguiente estructura de directorios dentro de `frontend/src`:
    - `components/`
    - `pages/`
    - `assets/`
    - `services/`

1.4. Limpiar los archivos de ejemplo de Vite y crear un componente `App.jsx` base que sirva como punto de entrada.

### 2. Backend (Node.js + Express)

2.1. Crear un directorio `backend` en la raíz del proyecto.

2.2. Inicializar un nuevo proyecto de Node.js dentro de `backend`.
    - Comando: `npm init -y`

2.3. Instalar las dependencias iniciales:
    - `express`: Para el servidor web.
    - `cors`: Para habilitar CORS.
    - `dotenv`: Para manejar variables de entorno.
    - `nodemon`: Para reiniciar el servidor automáticamente durante el desarrollo (como dependencia de desarrollo).

2.4. Crear un archivo `index.js` como punto de entrada del servidor.

2.5. Configurar un script `dev` en `package.json` para iniciar el servidor con `nodemon`.
    - `"dev": "nodemon index.js"`

2.6. Crear la siguiente estructura de directorios dentro de `backend`:
    - `routes/`
    - `controllers/`
    - `services/`
    - `config/`

### 3. Archivos de Entorno

3.1. Crear un archivo `.env.example` en la raíz de los directorios `frontend` y `backend` con las variables de entorno necesarias para la configuración inicial.
