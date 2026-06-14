# Skill: Crear Componente de React

## Objetivo

Crear un nuevo componente de React funcional dentro del directorio `frontend/src/components`, siguiendo las convenciones del proyecto.

## Pasos

1.  **Nombre del Componente**: El nombre del componente debe ser en formato `PascalCase` (ej. `DonationButton`).

2.  **Creación del Archivo**: Crea un nuevo archivo `.jsx` con el nombre del componente dentro de `frontend/src/components/`.
    -   Ejemplo: `frontend/src/components/DonationButton.jsx`

3.  **Contenido del Componente**:
    
    Utiliza el siguiente template como base. Asegúrate de que el componente exporte por defecto y use `rafce` (React Arrow Function Component Export) como estructura.

    ```javascript
    import React from 'react';

    const NombreDelComponente = () => {
      return (
        <div>
          {/* Contenido del componente */}
          <h2>NombreDelComponente</h2>
        </div>
      );
    };

    export default NombreDelComponente;
    ```

4.  **Estilos (TailwindCSS)**: Aplica clases de TailwindCSS directamente en el JSX para estilizar el componente. No crees archivos CSS separados a menos que sea estrictamente necesario por complejidad.

5.  **Importación y Uso**: Importa el nuevo componente en la página o componente padre donde será utilizado.

    ```javascript
    import NombreDelComponente from '../components/NombreDelComponente';

    // ... dentro del componente padre
    <NombreDelComponente />
    ```

## Ejemplo de Invocación (para un agente de IA)

**Usuario:** "Crea un componente de React llamado `ProgressBar`."

**Agente:**

1.  Lee y sigue esta skill.
2.  Crea el archivo `frontend/src/components/ProgressBar.jsx`.
3.  Añade el contenido del template, reemplazando `NombreDelComponente` con `ProgressBar`.
