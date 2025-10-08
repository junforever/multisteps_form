# Formulario Multi-Pasos con Animaciones

Este proyecto es una implementación de un formulario web avanzado de varios pasos, diseñado para ofrecer una experiencia de usuario fluida y dinámica. La aplicación está construida con tecnologías modernas de frontend y demuestra cómo integrar validación de datos, animaciones y protección anti-bots en un solo flujo.

## Características Principales

-   **Formulario Multi-Pasos**: Guía al usuario a través de diferentes secciones del formulario de manera secuencial.
-   **Animaciones Fluidas**: Utiliza `GSAP` y `Framer Motion` para crear transiciones suaves y atractivas entre los pasos del formulario.
-   **Validación de Esquemas**: Emplea `Zod` para definir esquemas de validación robustos y `react-hook-form` para gestionar el estado del formulario en tiempo real.
-   **Gestión de Estado Centralizada**: La lógica del formulario es manejada por `@formity/react`, simplificando la orquestación de los pasos y los datos.
-   **Protección Anti-Bots**: Integra Cloudflare Turnstile para asegurar que los envíos provienen de usuarios humanos.
-   **Diseño Moderno**: La interfaz está estilizada con `Tailwind CSS` para un diseño limpio y responsivo.

## Tecnologías Utilizadas

-   **Framework**: [React](https://react.dev/) 19
-   **Bundler**: [Vite](https://vitejs.dev/)
-   **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
-   **Formularios**:
    -   [@formity/react](https://formity.dev/)
    -   [React Hook Form](https://react-hook-form.com/)
    -   [Zod](https://zod.dev/)
-   **Animación**:
    -   [GSAP](https://gsap.com/)
    -   [Framer Motion](https://www.framer.com/motion/)
-   **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
-   **Protección**: [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/)

## Instalación y Uso

Para ejecutar este proyecto localmente, sigue estos pasos:

1.  **Clonar el repositorio:**
    ```bash
    git clone <URL-DEL-REPOSITORIO>
    cd <NOMBRE-DEL-DIRECTORIO>
    ```

2.  **Instalar dependencias:**
    Se recomienda usar `pnpm` como gestor de paquetes.
    ```bash
    pnpm install
    ```

3.  **Configurar variables de entorno:**
    Crea un archivo `.env` en la raíz del proyecto, basándote en el archivo `.env.sample`, y añade las claves necesarias (como la URL de la API y la clave del sitio de Turnstile).
    ```
    VITE_SUBMIT_API_URL=TU_API_ENDPOINT
    VITE_TURNSTILE_SITE_KEY=TU_SITE_KEY_DE_TURNSTILE
    ```

4.  **Ejecutar el servidor de desarrollo:**
    ```bash
    pnpm dev
    ```
    La aplicación estará disponible en `http://localhost:5173`.
