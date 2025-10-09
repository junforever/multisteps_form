# Formulario Multi-Pasos con Animaciones

Este proyecto es una implementación de un formulario web avanzado de varios pasos, diseñado para ofrecer una experiencia de usuario fluida y dinámica. La aplicación está construida con tecnologías modernas de frontend y demuestra cómo integrar validación de datos, animaciones y protección anti-bots en un solo flujo.

## Características Principales

- **Formulario Multi-Pasos**: Guía al usuario a través de diferentes secciones del formulario de manera secuencial.
- **Animaciones Fluidas**: Utiliza `GSAP` y `Framer Motion` para crear transiciones suaves y atractivas entre los pasos del formulario.
- **Validación de Esquemas**: Emplea `Zod` para definir esquemas de validación robustos y `react-hook-form` para gestionar el estado del formulario en tiempo real.
- **Gestión de Estado Centralizada**: La lógica del formulario es manejada por `@formity/react`, simplificando la orquestación de los pasos y los datos.
- **Protección Anti-Bots**: Integra Cloudflare Turnstile para asegurar que los envíos provienen de usuarios humanos.
- **Diseño Moderno**: La interfaz está estilizada con `Tailwind CSS` para un diseño limpio y responsivo.

## Tecnologías Utilizadas

- **Framework**: [React](https://react.dev/) 19
- **Bundler**: [Vite](https://vitejs.dev/)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
- **Formularios**:
  - [@formity/react](https://formity.dev/)
  - [React Hook Form](https://react-hook-form.com/)
  - [Zod](https://zod.dev/)
- **Animación**:
  - [GSAP](https://gsap.com/)
  - [Framer Motion](https://www.framer.com/motion/)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Protección**: [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/)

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
    Crea un archivo `.env` en la raíz del proyecto, basándote en el archivo `.env.sample`.

    La variable `VITE_ENV` se utiliza para diferenciar entre entornos de desarrollo y producción. Si se establece en `dev`, la aplicación usará una clave de Turnstile específica para localhost. De lo contrario, utilizará la clave de producción.

    Asegúrate de configurar las siguientes variables:

    ```bash
    # Define el entorno ('dev' para desarrollo)
    VITE_ENV=dev

    # URL del endpoint para enviar el formulario
    VITE_SUBMIT_API_URL=TU_API_ENDPOINT

    # URL del script de turnstile para el captcha
    VITE_TURNSTILE_SCRIPT=https://challenges.cloudflare.com/turnstile/v0/api.js

    # Clave de Turnstile para tu sitio en producción
    VITE_TURNSTILE_SITE_KEY=TU_SITE_KEY_DE_PRODUCCION

    # Clave de Turnstile para localhost (ya preconfigurada para pruebas)
    VITE_TURNSTILE_LOCALHOST_KEY=1x00000000000000000000BB

    # Puerto en el cual se ejecutará la aplicación
    VITE_PORT=300
    ```

4.  **Ejecutar el servidor de desarrollo:**
    ```bash
    pnpm dev
    ```
    La aplicación estará disponible en `http://localhost:5173`.
